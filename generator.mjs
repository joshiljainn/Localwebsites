#!/usr/bin/env node

/**
 * Sheet-to-Site Generator
 * Converts CSV/Google Sheets data into personalized landing pages
 *
 * Usage:
 *   node generator.mjs                    # Generate all from prospects.csv
 *   node generator.mjs --prospect=acme    # Generate specific prospect only
 *   node generator.mjs --clean            # Clean websites/ folder first
 *   node generator.mjs --template=solar-bloom   # Use specific template
 *
 * Available templates:
 *   solar-pro-elite  - Dark navy corporate (default)
 *   solar-bloom      - Organic/natural light theme
 *   solar-edge       - Retro-futuristic cyberpunk
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

// Available templates
// Available templates
const TEMPLATES = {
    'solar-pro-elite': { name: 'Solar Pro Elite', description: 'Dark navy corporate' },
    'solar-bloom': { name: 'Solar Bloom', description: 'Organic/natural light theme' },
    'solar-edge': { name: 'Solar Edge', description: 'Retro-futuristic cyberpunk' },
    'solar-boost': { name: 'Solar Boost', description: 'Clean editorial with teal accents' },
    'solar-corporate': { name: 'Solar Corporate', description: 'Navy/gold professional' }
};
const DEFAULT_TEMPLATE = 'solar-pro-elite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Default template variables
const DEFAULTS = {
    business_name: 'SunPower Solar',
    city: 'Phoenix',
    state: 'AZ',
    primary_color: '#F59E0B',
    secondary_color: '#1E293B',
    phone: '(555) 123-4567',
    year_established: '2015',
    reviews_count: '500+',
    avg_savings: '1,847',
    year: new Date().getFullYear().toString()
};

// Parse CSV line (simple parser)
export function parseCSVLine(line) {
    const result = {};
    const regex = /(?:,|\n|^)("(?:[^"]+|"")*"|[^",\n]*)/g;
    const matches = [...line.matchAll(regex)].map(m => m[1]);

    // Expected headers (must match CSV)
    const headers = ['slug', 'business_name', 'city', 'state', 'primary_color',
                     'secondary_color', 'phone', 'year_established', 'reviews_count',
                     'avg_savings', 'notes'];

    headers.forEach((header, i) => {
        if (matches[i]) {
            result[header] = matches[i].replace(/^"|"$/g, '').replace(/""/g, '"').trim();
        }
    });

    // Calculate years_in_business
    const yearEstablished = parseInt(result.year_established) || parseInt(DEFAULTS.year_established);
    const currentYear = new Date().getFullYear();
    result.years_in_business = (currentYear - yearEstablished).toString();

    return result;
}

// Read CSV file
export async function readCSV(filePath) {
    const content = await fs.readFile(filePath, 'utf-8');
    const lines = content.split('\n').filter(l => l.trim());

    // Skip header line
    const dataLines = lines.slice(1);

    return dataLines.map(line => {
        const parsed = parseCSVLine(line);
        const yearEstablished = parseInt(parsed.year_established) || parseInt(DEFAULTS.year_established);
        const currentYear = new Date().getFullYear();
        return {
            slug: parsed.slug || '',
            business_name: parsed.business_name || DEFAULTS.business_name,
            city: parsed.city || DEFAULTS.city,
            state: parsed.state || DEFAULTS.state,
            primary_color: parsed.primary_color || DEFAULTS.primary_color,
            secondary_color: parsed.secondary_color || DEFAULTS.secondary_color,
            phone: parsed.phone || DEFAULTS.phone,
            year_established: parsed.year_established || DEFAULTS.year_established,
            years_in_business: (currentYear - yearEstablished).toString(),
            reviews_count: parsed.reviews_count || DEFAULTS.reviews_count,
            avg_savings: Math.round(parseInt(parsed.avg_savings || DEFAULTS.avg_savings) / 12).toString(),
            year: DEFAULTS.year,
            notes: parsed.notes || ''
        };
    }).filter(p => p.slug); // Filter out entries without slugs
}

// Copy folder recursively
async function copyFolder(src, dest) {
    await fs.mkdir(dest, { recursive: true });
    const entries = await fs.readdir(src, { withFileTypes: true });
    
    for (const entry of entries) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);
        
        if (entry.isDirectory()) {
            await copyFolder(srcPath, destPath);
        } else {
            await fs.copyFile(srcPath, destPath);
        }
    }
}

// Generate site from template
export async function generateSite(prospect, templateName) {
    const templatePath = path.join(__dirname, 'templates', templateName, 'index.html');
    const template = await fs.readFile(templatePath, 'utf-8');

    // Replace all {{variable}} placeholders
    let html = template;
    for (const [key, value] of Object.entries(prospect)) {
        const regex = new RegExp(`{{${key}}}`, 'g');
        html = html.replace(regex, value);
    }

    // Write to websites folder (for Vercel)
    const outputDir = path.join(__dirname, 'websites', prospect.slug);
    await fs.mkdir(outputDir, { recursive: true });

    const outputPath = path.join(outputDir, 'index.html');
    await fs.writeFile(outputPath, html, 'utf-8');

    // Copy assets folder if it exists
    const templateAssetsDir = path.join(__dirname, 'templates', templateName, 'assets');
    const outputAssetsDir = path.join(outputDir, 'assets');
    
    try {
        await fs.access(templateAssetsDir);
        await copyFolder(templateAssetsDir, outputAssetsDir);
        console.log(`  → Copied assets folder`);
    } catch (e) {
        // Assets folder doesn't exist, skip
    }

    console.log(`✓ Generated: ${prospect.slug}/index.html (${TEMPLATES[templateName].name})`);
    console.log(`  → ${prospect.business_name} in ${prospect.city}, ${prospect.state}`);

    return outputPath;
}

// Generate static site list for easy navigation
async function generateIndexPage(prospects, templateName) {
    const template = TEMPLATES[templateName];
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generated Sites | Solar Lead Gen</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-slate-900 text-white min-h-screen">
    <div class="max-w-4xl mx-auto px-4 py-12">
        <h1 class="text-3xl font-bold mb-2">Generated Solar Sites</h1>
        <p class="text-slate-400 mb-2">${prospects.length} prospects ready for outreach</p>
        <p class="text-cyan-400 text-sm mb-8">Template: ${template.name}</p>

        <div class="grid gap-4">
            ${prospects.map(p => `
                <a href="./${p.slug}/index.html"
                   class="block p-6 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors border border-slate-700">
                    <div class="flex items-center justify-between">
                        <div>
                            <h2 class="text-xl font-semibold text-orange-400">${p.business_name}</h2>
                            <p class="text-slate-400">${p.city}, ${p.state}</p>
                        </div>
                        <div class="text-right">
                            <span class="text-sm text-slate-500">${p.phone}</span>
                            ${p.notes ? `<p class="text-xs text-slate-500 mt-1">${p.notes}</p>` : ''}
                        </div>
                    </div>
                </a>
            `).join('')}
        </div>
    </div>
</body>
</html>`;

    const outputPath = path.join(__dirname, 'websites', 'index.html');
    await fs.writeFile(outputPath, html, 'utf-8');
    console.log(`✓ Generated: index.html (navigation page)`);
}

// Clean websites folder
async function cleanWebsites() {
    const websitesPath = path.join(__dirname, 'websites');
    try {
        await fs.rm(websitesPath, { recursive: true });
        console.log('✓ Cleaned websites/ folder');
    } catch (e) {
        // Folder might not exist
    }
    await fs.mkdir(websitesPath, { recursive: true });
}

// Main execution
async function main() {
    const args = process.argv.slice(2);
    const clean = args.includes('--clean');
    const specificProspect = args.find(a => a.startsWith('--prospect='))?.split('=')[1];
    const templateArg = args.find(a => a.startsWith('--template='))?.split('=')[1];
    const templateName = templateArg && TEMPLATES[templateArg] ? templateArg : DEFAULT_TEMPLATE;

    console.log('🚀 Sheet-to-Site Generator\n');
    console.log(`📋 Template: ${TEMPLATES[templateName].name} - ${TEMPLATES[templateName].description}\n`);

    if (clean) {
        await cleanWebsites();
    }

    // Ensure websites exists
    const websitesPath = path.join(__dirname, 'websites');
    await fs.mkdir(websitesPath, { recursive: true });

    // Read prospects
    const csvPath = path.join(__dirname, 'prospects.csv');
    let prospects = [];

    try {
        prospects = await readCSV(csvPath);
        console.log(`📄 Loaded ${prospects.length} prospects from prospects.csv\n`);
    } catch (e) {
        console.log('⚠️  No prospects.csv found. Using sample data.\n');
        // Create sample prospect
        prospects = [{
            slug: 'sample-solar-co',
            ...DEFAULTS,
            notes: 'Sample prospect'
        }];
    }

    // Filter to specific prospect if requested
    if (specificProspect) {
        prospects = prospects.filter(p => p.slug === specificProspect);
        if (prospects.length === 0) {
            console.error(`❌ Prospect "${specificProspect}" not found`);
            process.exit(1);
        }
    }

    // Generate sites
    console.log('Generating sites...\n');
    for (const prospect of prospects) {
        await generateSite(prospect, templateName);
    }

    // Generate index page
    await generateIndexPage(prospects, templateName);

    console.log('\n✅ Done! Sites available in websites/ folder');
    console.log('\nNext steps:');
    console.log('  1. Serve locally: node serve.mjs');
    console.log('  2. Deploy to Vercel: ./deploy-vercel.sh');
    console.log('  3. Or: vercel --prod\n');
}

main().catch(console.error);
