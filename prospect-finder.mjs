#!/usr/bin/env node

/**
 * Real Solar Business Prospector
 * Finds actual solar installers from Google Maps + searches for Instagram
 * 
 * Usage:
 *   node prospect-finder.mjs --city=Phoenix --state=AZ --limit=50
 *   node prospect-finder.mjs --city=Miami --state=FL --limit=200
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Parse args
function parseArgs() {
    const args = {};
    process.argv.slice(2).forEach(arg => {
        const match = arg.match(/^--(\w+)=?(.*)$/);
        if (match) {
            args[match[1]] = match[2] || true;
        }
    });
    return args;
}

// Generate search queries for Google Maps scraping
function generateSearchQueries(city, state) {
    const queries = [
        `solar installation ${city} ${state}`,
        `solar panel installers ${city} ${state}`,
        `solar company ${city} ${state}`,
        `residential solar ${city} ${state}`,
        `solar energy contractors ${city} ${state}`,
        `PV solar installation ${city} ${state}`,
        `solar roof installation ${city} ${state}`,
    ];
    return queries;
}

// Check if business likely has no website (based on data)
function hasNoWebsite(place) {
    // If website field is empty or missing
    if (!place.website || place.website === '') return true;
    
    // If website is just a Facebook page (not a real website)
    if (place.website && place.website.includes('facebook.com')) return true;
    
    // If website is just a Google Business site
    if (place.website && place.website.includes('business.site')) return true;
    
    return false;
}

// Generate Instagram search URL (for manual verification)
function getInstagramSearchUrl(businessName) {
    const cleanName = businessName.toLowerCase()
        .replace(/[^a-z0-9]/g, '')
        .replace(/solar|energy|power|solutions|systems/g, '');
    return `https://www.google.com/search?q=${cleanName}+solar+instagram`;
}

// Generate possible Instagram handles
function generateInstagramHandles(businessName, city) {
    const clean = businessName.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '');
    const cityClean = city.toLowerCase().replace(/\s+/g, '');
    
    return [
        `@${clean}`,
        `@${clean}solar`,
        `@${clean}_${cityClean}`,
        `@${clean}official`,
    ];
}

// Mock Google Places API call (replace with real API)
async function searchGooglePlaces(query, apiKey) {
    // TODO: Replace with actual Google Places API call
    // For now, return empty - user needs to implement or use Apify
    console.log(`   Search: "${query}"`);
    return [];
}

// Main prospecting function
async function findProspects(city, state, limit = 50) {
    const queries = generateSearchQueries(city, state);
    const prospects = [];
    
    console.log(`🔍 Searching for solar businesses in ${city}, ${state}...\n`);
    
    for (const query of queries) {
        if (prospects.length >= limit) break;
        
        // TODO: Implement actual Google Places API or Apify scraper here
        // For now, this is a placeholder structure
        console.log(`   Query: ${query}`);
    }
    
    return prospects;
}

// Save prospects to CSV
async function saveToCSV(prospects) {
    const csvPath = path.join(__dirname, 'prospects.csv');
    
    // Check if file exists
    let exists = false;
    try {
        await fs.access(csvPath);
        exists = true;
    } catch {}
    
    // Check for duplicates
    let existingSlugs = new Set();
    if (exists) {
        const content = await fs.readFile(csvPath, 'utf-8');
        const lines = content.split('\n').filter(l => l.trim());
        lines.slice(1).forEach(line => {
            const slug = line.split(',')[0];
            if (slug) existingSlugs.add(slug);
        });
    }
    
    // Filter duplicates
    const newProspects = prospects.filter(p => !existingSlugs.has(p.slug));
    
    if (newProspects.length === 0) {
        console.log('No new prospects to add (all duplicates)');
        return 0;
    }
    
    // Build CSV
    const lines = newProspects.map(p => 
        `${p.slug},${p.business_name},${p.city},${p.state},${p.primary_color},${p.secondary_color},${p.phone},${p.year_established},${p.reviews_count},${p.avg_savings},${p.notes}`
    );
    
    if (!exists) {
        const header = 'slug,business_name,city,state,primary_color,secondary_color,phone,year_established,reviews_count,avg_savings,notes';
        await fs.writeFile(csvPath, header + '\n' + lines.join('\n') + '\n');
    } else {
        await fs.appendFile(csvPath, lines.join('\n') + '\n');
    }
    
    // Also save to leads.json for tracking
    const jsonPath = path.join(__dirname, 'leads.json');
    let existingLeads = [];
    try {
        const content = await fs.readFile(jsonPath, 'utf-8');
        existingLeads = JSON.parse(content);
    } catch {}
    
    const leadsWithMeta = newProspects.map(p => ({
        ...p,
        niche: 'solar',
        website: '',
        email: '',
        instagram: '',
        facebook: '',
        outreach_status: 'pending',
        generated_site_url: '',
        instagram_search_url: getInstagramSearchUrl(p.business_name),
        possible_instagram_handles: generateInstagramHandles(p.business_name, p.city)
    }));
    
    await fs.writeFile(jsonPath, JSON.stringify([...existingLeads, ...leadsWithMeta], null, 2));
    
    return newProspects.length;
}

// Manual entry helper (for when you find businesses manually)
async function addManualProspect(data) {
    const prospect = {
        slug: data.business_name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-'),
        business_name: data.business_name,
        city: data.city,
        state: data.state,
        primary_color: data.primary_color || '#F59E0B',
        secondary_color: data.secondary_color || '#1E293B',
        phone: data.phone || '',
        year_established: data.year_established || '2015',
        reviews_count: data.reviews_count || '50+',
        avg_savings: data.avg_savings || '2000',
        notes: data.notes || 'Manual entry'
    };
    
    await saveToCSV([prospect]);
    console.log(`✓ Added: ${prospect.business_name}`);
}

// Main
async function main() {
    const args = parseArgs();
    const city = args.city || 'Phoenix';
    const state = args.state || 'AZ';
    const limit = parseInt(args.limit) || 50;
    
    console.log(`🌞 Solar Prospector`);
    console.log(`   Location: ${city}, ${state}`);
    console.log(`   Target: ${limit} leads\n`);
    
    // TODO: Implement actual scraping here
    // For now, provide manual workflow
    console.log('⚠️  IMPORTANT: You need to implement Google Places API or Apify scraper');
    console.log('   See instructions below.\n');
    
    console.log('📋 MANUAL WORKFLOW (for now):');
    console.log('   1. Go to Google Maps');
    console.log(`   2. Search: "solar installation ${city} ${state}"`);
    console.log('   3. Look for businesses WITHOUT website links');
    console.log('   4. Click each business, collect:');
    console.log('      - Business name');
    console.log('      - Phone number');
    console.log('      - Year established (if shown)');
    console.log('      - Review count');
    console.log('   5. Search Instagram: "[business name] solar instagram"');
    console.log('   6. If found, add to prospects.csv\n');
    
    console.log('🚀 To add a prospect manually:');
    console.log('   node prospect-finder.mjs --manual\n');
}

main().catch(console.error);
