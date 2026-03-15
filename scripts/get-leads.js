#!/usr/bin/env node
/**
 * Google Maps Solar Installer Lead Scraper
 * Searches for solar installers in Dallas, Houston, and Orlando
 * Filters: no website, >10 reviews
 * Finds Instagram handles via Google search
 * Outputs to data/no-website-leads.csv
 */

const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const CITIES = ['Dallas, TX', 'Houston, TX', 'Orlando, FL'];
const SEARCH_QUERY = 'Solar Installers';
const OUTPUT_FILE = path.join(__dirname, '..', 'data', 'no-website-leads.csv');

// Helper: delay between actions
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Helper: random delay to seem more human
const randomDelay = (min = 1000, max = 3000) => delay(Math.floor(Math.random() * (max - min + 1)) + min);

// Helper: extract Instagram handle from various URL formats
function extractInstagramHandle(url) {
  if (!url) return null;
  const match = url.match(/instagram\.com\/([^\/?]+)/i);
  return match ? match[1].replace(/^@/, '') : null;
}

// Search Google Maps for businesses in a city
async function searchCity(browser, city) {
  const page = await browser.newPage();
  const results = [];

  try {
    const searchUrl = `https://www.google.com/maps/search/${encodeURIComponent(SEARCH_QUERY + ' ' + city)}`;
    console.log(`\n🔍 Searching: ${SEARCH_QUERY} in ${city}`);
    await page.goto(searchUrl, { waitUntil: 'networkidle2', timeout: 60000 });
    await randomDelay(3000, 5000);

    // Wait for results to load
    await page.waitForSelector('div[role="feed"]', { timeout: 30000 });
    await randomDelay(2000, 3000);

    // Scroll to load more results
    let previousHeight = 0;
    let scrollAttempts = 0;
    const maxScrollAttempts = 15;

    while (scrollAttempts < maxScrollAttempts) {
      const currentHeight = await page.evaluate(() => {
        const feed = document.querySelector('div[role="feed"]');
        if (feed) {
          feed.scrollTo(0, feed.scrollHeight);
          return feed.scrollHeight;
        }
        return 0;
      });

      if (currentHeight === previousHeight) break;
      previousHeight = currentHeight;
      scrollAttempts++;
      await delay(2500);
    }

    console.log(`  Scrolled ${scrollAttempts} times to load results`);

    // Extract business data directly from search results
    // This is more reliable since the data is already loaded
    const businesses = await page.evaluate(() => {
      const items = [];

      // Get all the result cards
      const feed = document.querySelector('div[role="feed"]');
      if (!feed) return items;

      const allDivs = feed.querySelectorAll('div');

      allDivs.forEach(div => {
        // Look for elements with business names (usually in headings)
        const heading = div.querySelector('[role="heading"]');
        if (!heading) return;

        const name = heading.textContent.trim();
        if (!name || name.length < 2) return;

        // Get the parent container that has all the info
        const container = heading.closest('div[class*=""]') || div;
        const containerText = container.innerText || '';

        // Skip if already processed this business
        if (items.find(i => i.name === name)) return;

        // Find link to detail page
        const linkEl = container.querySelector('a[href*="/maps/place"]') ||
                       heading.closest('a[href*="/maps/place"]');
        const detailUrl = linkEl ? linkEl.getAttribute('href') : null;

        // Extract review count - look for patterns in the container text
        let reviewCount = 0;

        // Try to find review count patterns
        // Google Maps often shows: "4.5 (123)" or "123 reviews"
        const reviewPatterns = [
          /\((\d{1,3}(?:,\d{3})*)\)/,  // (123) or (1,234)
          /(\d{1,3}(?:,\d{3})*)\s*reviews?/i,  // 123 reviews
          /(\d+)\s*review/i,
          /·\s*(\d+)\s*reviews?/i  // Often formatted with a dot separator
        ];

        for (const pattern of reviewPatterns) {
          const match = containerText.match(pattern);
          if (match) {
            const count = parseInt(match[1].replace(/,/g, ''), 10);
            if (count > reviewCount && count < 100000) { // Sanity check
              reviewCount = count;
              break;
            }
          }
        }

        // Also check all spans in the container
        if (reviewCount === 0) {
          const spans = container.querySelectorAll('span');
          spans.forEach(span => {
            const text = span.textContent || '';
            for (const pattern of reviewPatterns) {
              const match = text.match(pattern);
              if (match) {
                const count = parseInt(match[1].replace(/,/g, ''), 10);
                if (count > reviewCount && count < 100000) {
                  reviewCount = count;
                }
              }
            }
          });
        }

        // Look for phone number
        let phone = null;
        const phoneMatch = containerText.match(/\(\d{3}\)\s*\d{3}-\d{4}/) ||
                          containerText.match(/\d{3}-\d{3}-\d{4}/);
        if (phoneMatch) {
          phone = phoneMatch[0];
        }

        // Check for website indicator
        let hasWebsite = false;
        const allLinks = container.querySelectorAll('a');
        allLinks.forEach(el => {
          const ariaLabel = (el.getAttribute('aria-label') || '').toLowerCase();
          const href = el.getAttribute('href') || '';
          if (ariaLabel.includes('website') ||
              (href.includes('http') && !href.includes('google.com') && !href.includes('maps.app.goo.gl'))) {
            hasWebsite = true;
          }
        });

        items.push({
          name,
          detailUrl,
          reviewCount,
          phone,
          hasWebsite
        });
      });

      return items;
    });

    // Filter to only those with >10 reviews
    const candidates = businesses.filter(b => b.reviewCount > 10);
    console.log(`  Found ${businesses.length} businesses, ${candidates.length} with >10 reviews`);

    // Visit detail pages for candidates to check for website
    for (const biz of candidates) {
      try {
        if (!biz.detailUrl) continue;

        const detailData = await getBusinessDetails(browser, biz.detailUrl, biz.name, city);
        if (detailData) {
          results.push(detailData);
        }
        await randomDelay(2000, 4000);
      } catch (err) {
        console.log(`  ⚠️  Error: ${err.message}`);
      }
    }

  } catch (err) {
    console.error(`  ❌ Error searching ${city}: ${err.message}`);
  } finally {
    await page.close();
  }

  return results;
}

// Get full business details from detail page
async function getBusinessDetails(browser, url, name, city) {
  const page = await browser.newPage();

  try {
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
    await randomDelay(3000, 4000);

    // Check for website and get other details
    const data = await page.evaluate(() => {
      const pageText = document.body.innerText;

      // Check for website button/link
      let website = null;
      const links = document.querySelectorAll('a');
      for (const link of links) {
        const text = (link.textContent || '').toLowerCase().trim();
        const ariaLabel = (link.getAttribute('aria-label') || '').toLowerCase();
        const href = link.getAttribute('href') || '';

        if ((text === 'website' || ariaLabel.includes('website')) && href) {
          if (!href.includes('google.com') &&
              !href.includes('maps.app.goo.gl') &&
              !href.includes('instagram.com') &&
              !href.includes('facebook.com')) {
            website = href;
            break;
          }
        }
      }

      // Get phone
      let phone = null;
      const phoneMatch = pageText.match(/\(\d{3}\)\s*\d{3}-\d{4}/) ||
                        pageText.match(/\d{3}-\d{3}-\d{4}/);
      if (phoneMatch) {
        phone = phoneMatch[0];
      }

      // Instagram
      let instagramUrl = null;
      const igLinks = document.querySelectorAll('a[href*="instagram.com"]');
      for (const link of igLinks) {
        const href = link.getAttribute('href');
        if (href && !href.includes('google.com')) {
          instagramUrl = href;
          break;
        }
      }

      return { website, phone, instagramUrl };
    });

    // Filter: no website
    if (!data.website) {
      console.log(`  ✅ TARGET: ${name} | No website | Phone: ${data.phone || 'none'}`);

      // Find Instagram if available
      let instagramHandle = data.instagramUrl ? extractInstagramHandle(data.instagramUrl) : null;

      if (!instagramHandle) {
        instagramHandle = await findInstagramHandle(browser, name);
      }

      return {
        name,
        phone: data.phone,
        instagramHandle,
        city
      };
    } else {
      console.log(`    Skipped: ${name} | Has website: ${data.website.substring(0, 50)}...`);
    }

    return null;

  } catch (err) {
    console.log(`    ⚠️  Error on page: ${err.message}`);
    return null;
  } finally {
    await page.close();
  }
}

// Search Google for Instagram handle
async function findInstagramHandle(browser, businessName) {
  const searchPage = await browser.newPage();

  try {
    const cleanName = businessName.replace(/\s+(LLC|Inc|Corp|Company|Co)\.?$/i, '').trim();
    const query = `"${cleanName}" solar instagram`;

    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    await searchPage.goto(searchUrl, { waitUntil: 'networkidle2', timeout: 30000 });
    await randomDelay(2000, 3000);

    // Look for Instagram in results
    const instagramResult = await searchPage.evaluate(() => {
      const results = document.querySelectorAll('a[href*="instagram.com"]');
      for (const link of results) {
        const href = link.getAttribute('href') || '';
        // Skip Google redirects and get actual URL
        if (href.includes('google.com')) {
          const match = href.match(/url=([^&]+)/);
          if (match) {
            return decodeURIComponent(match[1]);
          }
        }
        if (href.includes('instagram.com')) {
          return href;
        }
      }
      return null;
    });

    if (instagramResult) {
      const handle = extractInstagramHandle(instagramResult);
      if (handle && handle.length > 2 && !['p', 'accounts', 'explore'].includes(handle)) {
        console.log(`      📱 Found Instagram: @${handle}`);
        return handle;
      }
    }

    return null;

  } catch (err) {
    return null;
  } finally {
    await searchPage.close();
  }
}

// Main execution
async function main() {
  console.log('🚀 Starting Solar Installer Lead Scraper');
  console.log('='.repeat(50));

  // Ensure output directory exists
  const dataDir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  // Launch browser
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });

  const allLeads = [];

  try {
    for (const city of CITIES) {
      const cityLeads = await searchCity(browser, city);
      allLeads.push(...cityLeads);
      console.log(`  📊 ${city}: ${cityLeads.length} leads found`);
    }

    // Write CSV
    const csvHeader = 'Business Name,Phone Number,Instagram Handle,City\n';
    const csvRows = allLeads.map(lead => {
      const name = `"${(lead.name || '').replace(/"/g, '""')}"`;
      const phone = lead.phone || '';
      const ig = lead.instagramHandle ? `@${lead.instagramHandle}` : '';
      const city = lead.city || '';
      return `${name},${phone},${ig},${city}`;
    }).join('\n');

    fs.writeFileSync(OUTPUT_FILE, csvHeader + csvRows);

    console.log('\n' + '='.repeat(50));
    console.log(`✅ Complete! Found ${allLeads.length} leads.`);
    console.log(`📁 Saved to: ${OUTPUT_FILE}`);

    // Summary by city
    const byCity = {};
    allLeads.forEach(lead => {
      byCity[lead.city] = (byCity[lead.city] || 0) + 1;
    });
    console.log('\n📈 Summary:');
    Object.entries(byCity).forEach(([city, count]) => {
      console.log(`   ${city}: ${count} leads`);
    });

    if (allLeads.length > 0) {
      console.log('\n📋 Sample leads:');
      allLeads.slice(0, 5).forEach(lead => {
        console.log(`   - ${lead.name} (${lead.city})` + (lead.instagramHandle ? ` @${lead.instagramHandle}` : ''));
      });
    }

  } catch (err) {
    console.error('❌ Fatal error:', err);
  } finally {
    await browser.close();
  }
}

main().catch(console.error);
