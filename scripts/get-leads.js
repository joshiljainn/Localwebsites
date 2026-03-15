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

    // Extract all business cards from the results panel
    const businessCards = await page.evaluate(() => {
      const cards = [];
      const feedItems = document.querySelectorAll('div[role="feed"] > div');

      feedItems.forEach(item => {
        // Try to find clickable link to business
        const linkEl = item.querySelector('a[href*="/maps/place"]');
        if (linkEl) {
          const href = linkEl.getAttribute('href');
          // Extract place ID from href
          const nameEl = item.querySelector('div[role="heading"], h3, .fontHeadlineSmall');
          const name = nameEl ? nameEl.textContent.trim() : null;

          if (name && href) {
            cards.push({ name, href });
          }
        }
      });

      return cards.slice(0, 25);
    });

    console.log(`  Found ${businessCards.length} business cards`);

    // Visit each business page to extract details
    for (const card of businessCards) {
      try {
        const businessData = await extractBusinessData(browser, card.href, card.name, city);
        if (businessData) {
          results.push(businessData);
        }
        await randomDelay(2000, 4000);
      } catch (err) {
        console.log(`  ⚠️  Error extracting business: ${err.message}`);
      }
    }

  } catch (err) {
    console.error(`  ❌ Error searching ${city}: ${err.message}`);
  } finally {
    await page.close();
  }

  return results;
}

// Extract business data from a Google Maps detail page
async function extractBusinessData(browser, url, businessName, city) {
  const page = await browser.newPage();

  try {
    // Navigate to the business page
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
    await randomDelay(3000, 5000);

    // Wait for page to load
    await page.waitForSelector('h1', { timeout: 30000 });
    await randomDelay(1000, 2000);

    // Extract business details
    const data = await page.evaluate(() => {
      // Get business name from h1
      const nameEl = document.querySelector('h1');
      const name = nameEl ? nameEl.textContent.trim() : null;

      // Get full page HTML for analysis
      const pageHTML = document.body.innerHTML;
      const pageText = document.body.innerText;

      // Extract review count - Google Maps uses various formats
      let reviewCount = 0;

      // Try to find in the rating section - common pattern is span with text like "123 reviews"
      // Look for elements containing "review" text
      const allElements = document.querySelectorAll('*');
      for (const el of allElements) {
        const text = el.textContent || '';
        // Match patterns like "123 reviews" or "1,234 reviews" or "(123)"
        const match = text.match(/(\d{1,3}(?:,\d{3})*)\s*reviews?/i) ||
                     text.match(/\((\d{1,3}(?:,\d{3})*)\)\s*$/);
        if (match) {
          const count = parseInt(match[1].replace(/,/g, ''), 10);
          if (count > reviewCount) {
            reviewCount = count;
          }
        }
      }

      // Also check button aria-labels which often have review counts
      const buttons = document.querySelectorAll('button[aria-label]');
      for (const btn of buttons) {
        const label = btn.getAttribute('aria-label');
        const match = label.match(/(\d{1,3}(?:,\d{3})*)\s*reviews?/i);
        if (match) {
          const count = parseInt(match[1].replace(/,/g, ''), 10);
          if (count > reviewCount) {
            reviewCount = count;
          }
        }
      }

      // Try rating summary spans
      const ratingSpans = document.querySelectorAll('span');
      for (const span of ratingSpans) {
        const text = span.textContent;
        if (text.includes('(') && text.includes(')')) {
          const match = text.match(/\((\d{1,3}(?:,\d{3})*)\)/);
          if (match) {
            const count = parseInt(match[1].replace(/,/g, ''), 10);
            if (count > 10 && count > reviewCount) {
              reviewCount = count;
            }
          }
        }
      }

      // Extract phone number
      let phone = null;
      const phonePatterns = [
        /\(\d{3}\)\s*\d{3}-\d{4}/,
        /\d{3}-\d{3}-\d{4}/,
        /\+?1?\s*\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/
      ];
      for (const pattern of phonePatterns) {
        const match = pageText.match(pattern);
        if (match) {
          phone = match[0];
          break;
        }
      }

      // Check for website - comprehensive check
      let website = null;

      // Look for "Website" text in links
      const allLinks = document.querySelectorAll('a');
      for (const link of allLinks) {
        const text = (link.textContent || '').toLowerCase().trim();
        const ariaLabel = (link.getAttribute('aria-label') || '').toLowerCase();
        const href = link.getAttribute('href') || '';

        // Direct website button/link
        if (text === 'website' || ariaLabel.includes('website')) {
          if (href &&
              !href.includes('google.com') &&
              !href.includes('maps.app.goo.gl') &&
              !href.includes('instagram.com') &&
              !href.includes('facebook.com') &&
              !href.includes('youtube.com')) {
            website = href;
            break;
          }
        }
      }

      // Instagram from social profiles
      let instagramUrl = null;
      const instagramLinks = document.querySelectorAll('a[href*="instagram.com"]');
      for (const link of instagramLinks) {
        const href = link.getAttribute('href');
        if (href && !href.includes('google.com')) {
          instagramUrl = href;
          break;
        }
      }

      return {
        name,
        phone,
        reviewCount,
        website,
        instagramUrl
      };
    });

    // Log what we found for debugging
    const websiteStatus = data.website ? 'yes' : 'no';
    const reviewsStatus = data.reviewCount > 0 ? data.reviewCount : 'unknown';

    // Filter: no website AND >10 reviews
    if (!data.website && data.reviewCount > 10) {
      console.log(`  ✅ TARGET: ${data.name} | ${data.reviewCount} reviews | no website`);

      // If Instagram not found on Maps, search Google
      let instagramHandle = data.instagramUrl ? extractInstagramHandle(data.instagramUrl) : null;

      if (!instagramHandle && data.name) {
        instagramHandle = await findInstagramHandle(browser, data.name);
      }

      return {
        name: data.name,
        phone: data.phone,
        instagramHandle,
        city
      };
    } else {
      console.log(`    Skipped: ${data.name || businessName} | Reviews: ${reviewsStatus} | Website: ${websiteStatus}`);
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
    // Clean business name for search
    const cleanName = businessName.replace(/\s+(LLC|Inc|Corp|Company|Co)\.?$/i, '').trim();

    // Try multiple search patterns
    const searchQueries = [
      `"${cleanName}" solar instagram`,
      `"${cleanName}" instagram`,
      `site:instagram.com "${cleanName}" solar`
    ];

    for (const query of searchQueries) {
      const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
      await searchPage.goto(searchUrl, { waitUntil: 'networkidle2', timeout: 30000 });
      await randomDelay(2000, 3000);

      // Look for Instagram links in results
      const instagramResult = await searchPage.evaluate(() => {
        const results = document.querySelectorAll('a[href*="instagram.com"]');
        for (const link of results) {
          const href = link.getAttribute('href');
          // Skip ads and irrelevant
          if (href &&
              !href.includes('google.com') &&
              !href.includes('accounts.google') &&
              !href.includes('policies.google')) {
            // Get the actual URL from Google redirect
            const match = href.match(/url=([^&]+)/);
            if (match) {
              return decodeURIComponent(match[1]);
            }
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
    }

    console.log(`      ❌ No Instagram found for: ${businessName}`);
    return null;

  } catch (err) {
    console.log(`      ⚠️  Error searching Instagram: ${err.message}`);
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

    // Show sample
    if (allLeads.length > 0) {
      console.log('\n📋 Sample leads:');
      allLeads.slice(0, 3).forEach(lead => {
        console.log(`   - ${lead.name} (${lead.city})`);
      });
    }

  } catch (err) {
    console.error('❌ Fatal error:', err);
  } finally {
    await browser.close();
  }
}

main().catch(console.error);
