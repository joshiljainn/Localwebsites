#!/bin/bash

# Deploy script for Solar Lead Gen sites
# Usage: ./deploy.sh [domain-prefix]

echo "🚀 Deploying Solar Lead Gen Sites"
echo ""

# Check if dist folder exists
if [ ! -d "dist" ]; then
    echo "❌ dist/ folder not found. Run: node generator.mjs"
    exit 1
fi

# Get domain prefix
DOMAIN_PREFIX=${1:-"solar-leads-$(date +%s)"}
DOMAIN="$DOMAIN_PREFIX.surge.sh"

echo "Deploying to: https://$DOMAIN"
echo ""

# Check if surge is installed
if ! command -v surge &> /dev/null; then
    echo "Installing Surge..."
    npm install -g surge
fi

# Deploy
cd dist
surge --domain "$DOMAIN"

echo ""
echo "✅ Deployed!"
echo "🔗 https://$DOMAIN"
echo ""
echo "Individual prospect sites:"
for dir in */; do
    if [ "$dir" != "index.html" ]; then
        echo "  https://$DOMAIN/$dir"
    fi
done
