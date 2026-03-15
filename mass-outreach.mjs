#!/usr/bin/env node

/**
 * Mass Outreach System - 200 Leads Workflow
 * Manages bulk Instagram outreach with tracking
 * 
 * Usage:
 *   node mass-outreach.mjs --action=generate    # Generate all sites
 *   node mass-outreach.mjs --action=deploy      # Deploy to subdomain
 *   node mass-outreach.mjs --action=export      # Export for outreach
 */

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Vercel domain - update this after first deploy
const VERCEL_DOMAIN = process.env.VERCEL_URL || 'local-websites-h6mcs44k4-joshil-jains-projects.vercel.app';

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

// Read leads
async function getLeads() {
    const jsonPath = path.join(__dirname, 'leads.json');
    try {
        const content = await fs.readFile(jsonPath, 'utf-8');
        return JSON.parse(content);
    } catch {
        return [];
    }
}

// Generate all sites
async function generateSites() {
    console.log('🚀 Generating sites for all leads...\n');
    
    try {
        execSync('node generator.mjs', { stdio: 'inherit', cwd: __dirname });
        console.log('\n✅ All sites generated!');
    } catch (error) {
        console.error('❌ Generation failed:', error.message);
    }
}

// Deploy to Vercel
async function deployVercel() {
    console.log('🚀 Deploying to Vercel...\n');
    
    try {
        execSync('vercel --prod', { stdio: 'inherit', cwd: __dirname });
        console.log('\n✅ Deployed to Vercel!');
        console.log(`🌐 Sites will be at: https://${VERCEL_DOMAIN}/[slug]/`);
    } catch (error) {
        console.error('❌ Deploy failed:', error.message);
    }
}

// Export outreach list
async function exportOutreach() {
    const leads = await getLeads();
    const pending = leads.filter(l => l.outreach_status === 'pending' && l.instagram);
    
    if (pending.length === 0) {
        console.log('⚠️  No leads with Instagram handles ready for outreach');
        console.log('   Add Instagram handles to leads.json first');
        return;
    }
    
    console.log(`📤 Exporting ${pending.length} leads for outreach...\n`);
    
    // Create outreach CSV
    const csvLines = pending.map(l => {
        const url = `https://${VERCEL_DOMAIN}/${l.slug}/`;
        return `${l.business_name},${l.city},${l.state},${l.instagram},${url},${l.phone}`;
    });
    
    const csvContent = 'business_name,city,state,instagram,website_url,phone\n' + csvLines.join('\n');
    await fs.writeFile(path.join(__dirname, 'outreach-list.csv'), csvContent);
    
    // Create Instagram DM templates
    const templates = pending.map(l => {
        const url = `https://${VERCEL_DOMAIN}/${l.slug}/`;
        return {
            business: l.business_name,
            instagram: l.instagram,
            dm: `Hey! I found ${l.business_name} on Google and built you a demo website:

${url}

Most solar companies in ${l.city} have outdated sites - this is what a modern one looks like.

No charge, just thought you'd find it useful! What do you think? 🤔`,
            url
        };
    });
    
    await fs.writeFile(
        path.join(__dirname, 'instagram-dms.json'), 
        JSON.stringify(templates, null, 2)
    );
    
    console.log('✅ Export complete!\n');
    console.log('📁 Files created:');
    console.log('   - outreach-list.csv (for bulk import)');
    console.log('   - instagram-dms.json (copy-paste messages)');
    console.log('\n🎯 Sample DM:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(templates[0]?.dm || 'No templates');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

// Update lead status
async function updateStatus(slug, status, notes = '') {
    const leads = await getLeads();
    const lead = leads.find(l => l.slug === slug);
    
    if (lead) {
        lead.outreach_status = status;
        lead.notes = notes;
        lead.last_contact = new Date().toISOString();
        
        await fs.writeFile(
            path.join(__dirname, 'leads.json'),
            JSON.stringify(leads, null, 2)
        );
        
        console.log(`✓ Updated ${slug}: ${status}`);
    }
}

// Show stats
async function showStats() {
    const leads = await getLeads();
    
    const stats = {
        total: leads.length,
        pending: leads.filter(l => l.outreach_status === 'pending').length,
        contacted: leads.filter(l => l.outreach_status === 'contacted').length,
        replied: leads.filter(l => l.outreach_status === 'replied').length,
        interested: leads.filter(l => l.outreach_status === 'interested').length,
        closed: leads.filter(l => l.outreach_status === 'closed').length,
        withInstagram: leads.filter(l => l.instagram && l.instagram !== '').length,
        withoutInstagram: leads.filter(l => !l.instagram || l.instagram === '').length
    };
    
    console.log('\n📊 LEAD STATS');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`Total Leads:        ${stats.total}`);
    console.log(`With Instagram:     ${stats.withInstagram}`);
    console.log(`Without Instagram:  ${stats.withoutInstagram}`);
    console.log('');
    console.log(`Pending:            ${stats.pending}`);
    console.log(`Contacted:          ${stats.contacted}`);
    console.log(`Replied:            ${stats.replied}`);
    console.log(`Interested:         ${stats.interested}`);
    console.log(`Closed:             ${stats.closed}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

// Main
async function main() {
    const args = parseArgs();
    const action = args.action || 'stats';
    
    console.log('🌞 Mass Outreach System\n');
    
    switch (action) {
        case 'generate':
            await generateSites();
            break;
        case 'deploy':
            await deployVercel();
            break;
        case 'export':
            await exportOutreach();
            break;
        case 'stats':
            await showStats();
            break;
        default:
            console.log('Usage:');
            console.log('  node mass-outreach.mjs --action=generate');
            console.log('  node mass-outreach.mjs --action=deploy');
            console.log('  node mass-outreach.mjs --action=export');
            console.log('  node mass-outreach.mjs --action=stats');
    }
}

main().catch(console.error);
