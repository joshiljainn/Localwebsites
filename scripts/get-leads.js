#!/usr/bin/env node
/**
 * Google Maps Solar Installer Lead Scraper
 * Manual workflow: Export Google Maps results and process with this script
 *
 * Usage:
 *   1. Go to Google Maps
 *   2. Search "Solar Installers in Dallas"
 *   3. Use a browser extension to export results (or manually copy)
 *   4. Save as data/maps-export-dallas.json
 *   5. Run: node scripts/get-leads.js
 *
 * Filters: no website, >10 reviews
 * Finds Instagram handles via Google search
 * Outputs to data/no-website-leads.csv
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const OUTPUT_FILE = path.join(__dirname, '..', 'data', 'no-website-leads.csv');
const DATA_DIR = path.join(__dirname, '..', 'data');

const CITIES = ['dallas', 'houston', 'orlando'];

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function extractInstagramHandle(url) {
  if (!url) return null;
  const match = url.match(/instagram\.com\/([^\/?]+)/i);
  return match ? match[1].replace(/^@/, '') : null;
}

// Search Google for Instagram handle
async function findInstagramGoogle(businessName, city) {
  return new Promise((resolve) => {
    const cleanName = businessName.replace(/\s+(LLC|Inc|Corp|Co)\.?$/i, '').trim();
    const query = encodeURIComponent(`${cleanName} solar ${city} instagram`);

    const options = {
      hostname: 'www.google.com',
      port: 443,
      path: `/search?q=${query}`,
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Accept-Encoding': 'gzip, deflate, br',
        'Connection': 'keep-alive',
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        // Look for instagram.com links
        const matches = [...data.matchAll(/instagram\.com\/([a-zA-Z0-9._]+)/g)];
        for (const match of matches) {
          const handle = match[1];
          // Filter out common non-handle paths
          if (handle &&
              handle.length > 2 &&
              !['p', 'accounts', 'explore', 'reels', 'direct', 'stories', 'em'].includes(handle) &&
              !handle.includes('/')) {
            resolve(handle);
            return;
          }
        }
        resolve(null);
      });
    });

    req.on('error', () => resolve(null));
    req.setTimeout(15000, () => { req.destroy(); resolve(null); });
    req.end();
  });
}

// Process exported data
async function processExport(filename, city) {
  console.log(`\n📄 Processing ${filename}...`);

  try {
    const content = fs.readFileSync(path.join(DATA_DIR, filename), 'utf-8');
    let data;

    try {
      data = JSON.parse(content);
    } catch {
      // Try CSV parsing
      const lines = content.split('\n').filter(l => l.trim());
      const headers = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/"/g, ''));
      data = lines.slice(1).map(line => {
        const values = line.split(',').map(v => v.trim().replace(/^"|"$/g, ''));
        const obj = {};
        headers.forEach((h, i) => {
          obj[h] = values[i] || '';
        });
        return obj;
      });
    }

    if (!Array.isArray(data)) {
      console.log(`  ⚠️ Expected array, got ${typeof data}`);
      return [];
    }

    console.log(`  Found ${data.length} entries`);

    const leads = [];

    for (const biz of data) {
      // Try to extract fields from various formats
      const name = biz.name || biz.title || biz.business_name || biz['business name'];
      const phone = biz.phone || biz.phoneNumber || biz['phone number'] || biz.phoneUnformatted;
      const website = biz.website || biz.url || biz.site || biz['website url'];
      let reviews = parseInt(biz.reviews || biz.reviewCount || biz['review count'] || biz.totalReviews || biz.totalScore?.reviewCount || 0, 10);

      // Skip if no name
      if (!name) continue;

      // Filter: no website AND >10 reviews
      if (!website && reviews > 10) {
        console.log(`  ✅ ${name} | ${reviews} reviews`);

        // Find Instagram
        let instagram = biz.instagram || biz.instagramUrl || biz['instagram url'];
        if (instagram) {
          instagram = extractInstagramHandle(instagram);
        } else {
          instagram = await findInstagramGoogle(name, city);
          if (instagram) {
            console.log(`     📱 @${instagram}`);
          }
          await delay(2000);
        }

        leads.push({
          name,
          phone: phone || '',
          instagram,
          city: city.charAt(0).toUpperCase() + city.slice(1),
          reviews
        });
      }
    }

    console.log(`  ${leads.length} leads match criteria`);
    return leads;

  } catch (err) {
    if (err.code === 'ENOENT') {
      console.log(`  ⚠️ File not found: ${filename}`);
      console.log(`     Skipping ${city} - add ${filename} to data/ directory to process`);
    } else {
      console.log(`  ❌ Error: ${err.message}`);
    }
    return [];
  }
}

async function main() {
  console.log('🚀 Solar Installer Lead Processor');
  console.log('='.repeat(60));
  console.log('');
  console.log('This script processes exported Google Maps data.');
  console.log('');
  console.log('To use:');
  console.log('  1. Export Google Maps search results as JSON or CSV');
  console.log('  2. Save to data/maps-export-{city}.{json,csv}');
  console.log('  3. Run this script');
  console.log('');
  console.log('Expected files:');
  CITIES.forEach(c => console.log(`    - data/maps-export-${c}.json (or .csv)`));
  console.log('');
  console.log('='.repeat(60));

  // Ensure data directory exists
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    console.log('\n📁 Created data/ directory');
  }

  const allLeads = [];

  for (const city of CITIES) {
    // Try JSON first, then CSV
    let leads = await processExport(`maps-export-${city}.json`, city);
    if (leads.length === 0) {
      leads = await processExport(`maps-export-${city}.csv`, city);
    }
    allLeads.push(...leads);
  }

  // Save results
  const header = 'Business Name,Phone Number,Instagram Handle,City,Reviews\n';
  const rows = allLeads.map(l =>
    `"${(l.name || '').replace(/"/g, '""')}",${l.phone || ''},${l.instagram ? '@' + l.instagram : ''},${l.city},${l.reviews || ''}`
  ).join('\n');

  fs.writeFileSync(OUTPUT_FILE, header + rows);

  console.log('\n' + '='.repeat(60));
  console.log(`✅ Complete! Found ${allLeads.length} leads`);
  console.log(`📁 ${OUTPUT_FILE}`);

  if (allLeads.length > 0) {
    console.log('\n📋 Leads:');
    allLeads.forEach(l => {
      const ig = l.instagram ? ` @${l.instagram}` : '';
      console.log(`   - ${l.name} (${l.city})${ig}`);
    });
  } else {
    console.log('\n💡 No leads found. To get leads:');
    console.log('   1. Install a Google Maps export extension (like "Instant Data Scraper")');
    console.log('   2. Go to maps.google.com and search "Solar Installers in Dallas"');
    console.log('   3. Export the results to data/maps-export-dallas.json');
    console.log('   4. Repeat for Houston and Orlando');
    console.log('   5. Run this script again');
  }
}

main().catch(console.error);
