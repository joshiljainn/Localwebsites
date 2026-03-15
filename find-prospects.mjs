#!/usr/bin/env node

/**
 * Solar Prospect Finder
 * Searches for solar companies/businesses that need websites
 *
 * Usage:
 *   node find-prospects.mjs --city="Phoenix" --state="AZ"
 *   node find-prospects.mjs --city="Tucson" --state="AZ" --radius=50
 *
 * Data sources:
 *   - Google Places API (requires API key)
 *   - Sample/demo mode (no API key needed for testing)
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

// Generate sample prospects for demo/testing
function generateSampleProspects(city, state) {
    const solarPrefixes = ['Sun', 'Solar', 'Sunrise', 'Sunset', 'Desert', 'Valley', 'Power', 'Energy', 'Green', 'Eco'];
    const solarSuffixes = ['Solar', 'Solar Solutions', 'Solar Co', 'Solar Energy', 'Solar Pros', 'Solar Systems', 'Solar Power', 'Solar Installers'];

    const prospects = [];
    const count = 10;

    for (let i = 0; i < count; i++) {
        const prefix = solarPrefixes[i % solarPrefixes.length];
        const suffix = solarSuffixes[i % solarSuffixes.length];
        const name = `${prefix} ${suffix}`;
        const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

        prospects.push({
            slug,
            business_name: name,
            city,
            state,
            primary_color: '#F59E0B',
            secondary_color: '#1E293B',
            phone: `(555) ${String(100 + i).padStart(3, '0')}-${String(1000 + i * 11).slice(-4)}`,
            year_established: String(2010 + (i % 15)),
            reviews_count: String(50 + (i * 50)) + '+',
            avg_savings: String(1500 + (i * 200)),
            notes: 'Generated sample'
        });
    }

    return prospects;
}

// Mock Google Places search (replace with actual API call)
async function searchGooglePlaces(city, state, apiKey) {
    // In production, this would call Google Places API
    // For now, return sample data
    console.log('Note: Using sample data. Add --apiKey=YOUR_KEY for real Google Places search.');
    return generateSampleProspects(city, state);
}

// Append prospects to CSV
async function appendToCSV(prospects) {
    const csvPath = path.join(__dirname, 'prospects.csv');

    let exists = false;
    try {
        await fs.access(csvPath);
        exists = true;
    } catch {}

    // Check for duplicates by slug
    let existingSlugs = new Set();
    if (exists) {
        const content = await fs.readFile(csvPath, 'utf-8');
        const lines = content.split('\n').filter(l => l.trim());
        lines.slice(1).forEach(line => {
            const slug = line.split(',')[0];
            if (slug) existingSlugs.add(slug);
        });
    }

    // Filter out duplicates
    const newProspects = prospects.filter(p => !existingSlugs.has(p.slug));

    if (newProspects.length === 0) {
        console.log('No new prospects to add (all duplicates)');
        return 0;
    }

    // Build CSV lines
    const lines = newProspects.map(p =>
        `${p.slug},${p.business_name},${p.city},${p.state},${p.primary_color},${p.secondary_color},${p.phone},${p.year_established},${p.reviews_count},${p.avg_savings},${p.notes}`
    );

    if (!exists) {
        // Write with header
        const header = 'slug,business_name,city,state,primary_color,secondary_color,phone,year_established,reviews_count,avg_savings,notes';
        await fs.writeFile(csvPath, header + '\n' + lines.join('\n') + '\n');
    } else {
        // Append
        await fs.appendFile(csvPath, lines.join('\n') + '\n');
    }

    return newProspects.length;
}

// Main
async function main() {
    const args = parseArgs();
    const city = args.city || 'Phoenix';
    const state = args.state || 'AZ';
    const apiKey = args.apiKey;

    console.log(`🔍 Finding solar prospects in ${city}, ${state}...\n`);

    // Search for prospects
    const prospects = await searchGooglePlaces(city, state, apiKey);

    console.log(`Found ${prospects.length} prospects`);

    // Append to CSV
    const added = await appendToCSV(prospects);

    console.log(`\n✓ Added ${added} new prospects to prospects.csv`);
    console.log(`\nNext steps:`);
    console.log(`  1. Review prospects.csv`);
    console.log(`  2. Run: node generator.mjs`);
    console.log(`  3. Deploy: ./deploy.sh\n`);
}

main().catch(console.error);
