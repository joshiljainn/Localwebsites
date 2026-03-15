#!/bin/bash

# Deploy to solar.offpatternlabs.com subdomain
# Usage: ./deploy-subdomain.sh

set -e

echo "🚀 Deploying to solar.offpatternlabs.com"
echo ""

# Check if dist exists
if [ ! -d "dist" ]; then
    echo "❌ dist/ folder not found. Run: node generator.mjs"
    exit 1
fi

# Deploy to Surge with custom subdomain
echo "📤 Deploying to Surge.sh..."
cd dist

# Use surge with the subdomain
surge --domain "solar.offpatternlabs.com" --project .

echo ""
echo "✅ Deployed!"
echo "🌐 URL: https://solar.offpatternlabs.com"
echo ""
echo "📁 Individual sites:"
echo "   https://solar.offpatternlabs.com/[business-slug]/"
echo ""
