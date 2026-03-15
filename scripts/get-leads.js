#!/usr/bin/env node
/**
 * Google Maps Solar Installer Lead Scraper
 * Uses Playwright for reliable extraction
 * Filters: no website, >10 reviews
 * Outputs to data/no-website-leads.csv
 */

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const CITIES = [
  { name: 'Dallas', state: 'TX' },
  { name: 'Houston', state: 'TX' },
  { name: 'Orlando', state: 'FL' }
];

const OUTPUT_FILE = path.join(__dirname, '..', 'data', 'no-website-leads.csv');

const delay = (ms) => new Promise(r => setTimeout(r, ms));
const randomDelay = (min = 2000, max = 4000) => delay(Math.floor(Math.random() * (max - min) + min));

function extractInstagramHandle(url) {
  if (!url) return null;
  const match = url.match(/instagram\.com\/([^\/?]+)/i);
  return match ? match[1].replace(/^@/, '') : null;
}

async function scrapeCity(browser, city, state) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const results = [];

  try {
    const searchTerm = `Solar Installers ${city}, ${state}`;
    console.log(`\n🔍 ${searchTerm}`);

    // Navigate to Google Maps
    await page.goto('https://maps.google.com', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await delay(3000);

    // Search
    const searchBox = await page.locator('input[name="q"], input#searchboxinput').first();
    await searchBox.fill(searchTerm);
    await searchBox.press('Enter');
    await delay(5000);

    // Wait for results sidebar
    await page.waitForSelector('[role="feed"], [data-result-index], .section-result', { timeout: 30000 });
    await delay(3000);

    // Scroll to load more
    for (let i = 0; i < 10; i++) {
      await page.evaluate(() => {
        const feed = document.querySelector('[role="feed"]');
        if (feed) feed.scrollTo(0, feed.scrollHeight);
      });
      await delay(2000);
    }

    // Get all business links
    const links = await page.evaluate(() => {
      const items = [];
      const seen = new Set();

      document.querySelectorAll('a[href*="/maps/place"]').forEach(a => {
        const href = a.getAttribute('href');
        const heading = a.querySelector('[role="heading"]') || a.closest('div')?.querySelector('[role="heading"]');
        const name = heading?.textContent?.trim();

        if (href && name && !seen.has(name)) {
          seen.add(name);
          items.push({ name, href });
        }
      });

      return items.slice(0, 25);
    });

    console.log(`  Found ${links.length} businesses`);

    // Process each
    for (const biz of links) {
      try {
        const detail = await getDetails(browser, biz.href, biz.name, city);

        if (detail && detail.reviews > 10 && !detail.website) {
          console.log(`  ✅ ${detail.name} | ${detail.reviews} reviews | No website`);

          if (!detail.instagram) {
            detail.instagram = await findInstagram(browser, detail.name);
          }

          results.push({
            name: detail.name,
            phone: detail.phone,
            instagram: detail.instagram,
            city: `${city}, ${state}`,
            reviews: detail.reviews
          });
        } else if (detail) {
          const reason = detail.website ? 'has website' : `${detail.reviews} reviews`;
          console.log(`    Skip: ${detail.name} | ${reason}`);
        }

        await randomDelay();
      } catch (e) {
        console.log(`    ⚠️  ${biz.name}: ${e.message}`);
      }
    }

  } catch (err) {
    console.error(`  ❌ Error: ${err.message}`);
  } finally {
    await context.close();
  }

  return results;
}

async function getDetails(browser, url, name, city) {
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await delay(4000);

    const data = await page.evaluate(() => {
      const text = document.body.innerText;

      // Reviews - try multiple patterns
      let reviews = 0;
      const patterns = [
        /(\d{1,3}(?:,\d{3})*)\s+reviews/i,
        /\((\d{1,3}(?:,\d{3})*)\s*reviews?\)/i,
        /·\s*(\d+)\s*reviews?/i
      ];

      for (const p of patterns) {
        const m = text.match(p);
        if (m) {
          reviews = parseInt(m[1].replace(/,/g, ''), 10);
          break;
        }
      }

      // Check aria labels
      if (!reviews) {
        document.querySelectorAll('[aria-label*="review"]').forEach(el => {
          const match = el.getAttribute('aria-label').match(/(\d+)/);
          if (match) reviews = parseInt(match[1], 10);
        });
      }

      // Website
      let website = null;
      document.querySelectorAll('a').forEach(a => {
        const label = (a.getAttribute('aria-label') || '').toLowerCase();
        const href = a.getAttribute('href') || '';
        if ((label.includes('website') || a.textContent.trim().toLowerCase() === 'website') && href) {
          if (!href.includes('google.com') && !href.includes('maps.app.goo.gl')) {
            website = href;
          }
        }
      });

      // Phone
      let phone = null;
      const pm = text.match(/\(\d{3}\)\s*\d{3}-\d{4}/);
      if (pm) phone = pm[0];

      // Instagram
      let instagram = null;
      document.querySelectorAll('a[href*="instagram.com"]').forEach(a => {
        const href = a.getAttribute('href');
        if (href && !href.includes('google.com')) instagram = href;
      });

      return { reviews, website, phone, instagram };
    });

    return {
      name,
      city,
      reviews: data.reviews,
      website: data.website,
      phone: data.phone,
      instagram: data.instagram ? extractInstagramHandle(data.instagram) : null
    };

  } finally {
    await context.close();
  }
}

async function findInstagram(browser, businessName) {
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    const clean = businessName.replace(/\s+(LLC|Inc|Corp|Co)\.?$/i, '').trim();
    await page.goto(`https://www.google.com/search?q=${encodeURIComponent(clean + ' solar instagram')}`, {
      waitUntil: 'domcontentloaded'
    });
    await delay(3000);

    const url = await page.evaluate(() => {
      const links = document.querySelectorAll('a[href*="instagram.com"]');
      for (const a of links) {
        let href = a.getAttribute('href') || '';
        if (href.includes('/url?')) {
          const m = href.match(/url=([^&]+)/);
          if (m) href = decodeURIComponent(m[1]);
        }
        if (href.includes('instagram.com') && !href.includes('google.com')) {
          return href;
        }
      }
      return null;
    });

    if (url) {
      const handle = extractInstagramHandle(url);
      if (handle && !['p', 'accounts', 'explore', 'reels'].includes(handle)) {
        console.log(`      📱 @${handle}`);
        return handle;
      }
    }
    return null;
  } catch {
    return null;
  } finally {
    await context.close();
  }
}

async function main() {
  console.log('🚀 Solar Installer Lead Scraper');
  console.log('='.repeat(50));

  const dataDir = path.dirname(OUTPUT_FILE);
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const allLeads = [];

  try {
    for (const { name, state } of CITIES) {
      const leads = await scrapeCity(browser, name, state);
      allLeads.push(...leads);
      await delay(5000);
    }

    // Save CSV
    const header = 'Business Name,Phone Number,Instagram Handle,City,Reviews\n';
    const rows = allLeads.map(l =>
      `"${l.name.replace(/"/g, '""')}",${l.phone || ''},${l.instagram ? '@' + l.instagram : ''},${l.city},${l.reviews}`
    ).join('\n');

    fs.writeFileSync(OUTPUT_FILE, header + rows);

    console.log('\n' + '='.repeat(50));
    console.log(`✅ Found ${allLeads.length} leads`);
    console.log(`📁 ${OUTPUT_FILE}`);

    const byCity = {};
    allLeads.forEach(l => { byCity[l.city] = (byCity[l.city] || 0) + 1; });
    Object.entries(byCity).forEach(([c, n]) => console.log(`   ${c}: ${n}`));

    if (allLeads.length > 0) {
      console.log('\n📋 Leads:');
      allLeads.forEach(l => console.log(`   - ${l.name} (${l.city})`));
    }

  } finally {
    await browser.close();
  }
}

main().catch(console.error);
