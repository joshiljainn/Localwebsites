#!/bin/bash

# Batch Outreach Generator
# Generates sites from leads.csv and outputs all URLs
#
# Usage: ./batch-outreach.sh

set -e

echo "🚀 Batch Outreach Generator"
echo ""

# Check if leads file exists
if [ ! -f "leads.json" ] && [ ! -f "leads.csv" ]; then
    echo "❌ No leads.json or leads.csv found."
    echo "   Run: node generate-leads.js --niche=solar --city=Phoenix --state=AZ --limit=50"
    exit 1
fi

# Generate sites
echo "📦 Generating sites from leads..."
node generator.mjs --clean

echo ""
echo "📤 Deploying to Vercel..."
vercel deploy --prod --yes

echo ""
echo "✅ Done! Here are your outreach URLs:"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Read from leads.json and output URLs
if [ -f "leads.json" ]; then
    node -e "
    const leads = require('./leads.json');
    const baseUrl = 'https://local-websites-h6mcs44k4-joshil-jains-projects.vercel.app';
    leads.forEach((lead, i) => {
        console.log((i+1) + '. ' + lead.business_name);
        console.log('   ' + baseUrl + '/' + lead.slug);
        console.log('   Phone: ' + lead.phone);
        console.log('');
    });
    "
fi

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📧 Copy URLs and send outreach emails!"
echo ""
