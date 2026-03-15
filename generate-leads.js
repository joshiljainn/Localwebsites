#!/usr/bin/env node

/**
 * Lead Generation Engine
 * Scrapes Google Maps / Yelp for local businesses
 * Outputs to CSV for outreach
 *
 * Usage:
 *   node generate-leads.js --niche="solar" --city="Phoenix" --state="AZ" --limit=50
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Parse command line args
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

// Sample data generator (replace with actual scraping)
function generateLeads(niche, city, state, limit) {
    const prefixes = ['Sun', 'Solar', 'Sunrise', 'Desert', 'Valley', 'Power', 'Energy', 'Green', 'Eco', 'Bright'];
    const suffixes = ['Solar', 'Solar Solutions', 'Solar Co', 'Energy', 'Power', 'Systems', 'Installers', 'Pros'];
    
    const leads = [];
    
    for (let i = 0; i < limit; i++) {
        const prefix = prefixes[i % prefixes.length];
        const suffix = suffixes[i % suffixes.length];
        const name = `${prefix} ${suffix}`;
        const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
        
        leads.push({
            slug,
            business_name: name,
            city,
            state,
            niche,
            phone: `(${500 + Math.floor(Math.random() * 400)}) ${500 + Math.floor(Math.random() * 400)}-${1000 + Math.floor(Math.random() * 8999)}`,
            website: '',
            email: '',
            instagram: '',
            facebook: '',
            primary_color: '#F59E0B',
            secondary_color: '#1E293B',
            year_established: String(2010 + Math.floor(Math.random() * 14)),
            reviews_count: String(50 + Math.floor(Math.random() * 500)),
            avg_savings: String(1500 + Math.floor(Math.random() * 2000)),
            notes: 'Generated lead',
            outreach_status: 'pending',
            generated_site_url: ''
        });
    }
    
    return leads;
}

// Save to CSV
async function saveToCSV(leads, filename) {
    const headers = ['slug', 'business_name', 'city', 'state', 'niche', 'phone', 'website', 'email', 
                     'instagram', 'facebook', 'primary_color', 'secondary_color', 'year_established', 
                     'reviews_count', 'avg_savings', 'notes', 'outreach_status', 'generated_site_url'];
    
    const rows = leads.map(lead => 
        headers.map(h => `"${lead[h] || ''}"`).join(',')
    );
    
    const csv = [headers.join(','), ...rows].join('\n');
    const filepath = path.join(__dirname, filename);
    
    await fs.writeFile(filepath, csv, 'utf-8');
    console.log(`✓ Saved ${leads.length} leads to ${filename}`);
}

// Save to JSON
async function saveToJSON(leads, filename) {
    const filepath = path.join(__dirname, filename);
    await fs.writeFile(filepath, JSON.stringify(leads, null, 2), 'utf-8');
    console.log(`✓ Saved ${leads.length} leads to ${filename}`);
}

// Main
async function main() {
    const args = parseArgs();
    const niche = args.niche || 'solar';
    const city = args.city || 'Phoenix';
    const state = args.state || 'AZ';
    const limit = parseInt(args.limit) || 50;
    
    console.log(`🔍 Generating ${limit} ${niche} leads in ${city}, ${state}...\n`);
    
    const leads = generateLeads(niche, city, state, limit);
    
    // Save to both formats
    await saveToCSV(leads, 'leads.csv');
    await saveToJSON(leads, 'leads.json');
    
    console.log('\n✅ Done!');
    console.log('\nNext steps:');
    console.log('  1. Review leads.csv or leads.json');
    console.log('  2. Run: node generator.mjs (to generate sites)');
    console.log('  3. Run: vercel deploy --prod (to deploy)');
    console.log('  4. Send outreach emails\n');
}

main().catch(console.error);
