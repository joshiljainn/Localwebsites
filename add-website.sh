#!/bin/bash

# Add a new website page
# Usage: ./add-website.sh [business-name] [html-file]

BUSINESS_NAME=$1
HTML_FILE=$2

if [ -z "$BUSINESS_NAME" ] || [ -z "$HTML_FILE" ]; then
    echo "Usage: ./add-website.sh [business-name] [html-file]"
    echo "Example: ./add-website.sh solfinitypower templates/solfinity/index.html"
    exit 1
fi

# Create folder and copy HTML + assets
mkdir -p "websites/${BUSINESS_NAME}/assets"
cp "$HTML_FILE" "websites/${BUSINESS_NAME}/index.html"

# Copy assets if they exist (for solfinity template)
if [ -d "templates/solfinity/assets" ]; then
    cp templates/solfinity/assets/* "websites/${BUSINESS_NAME}/assets/" 2>/dev/null || true
fi

echo "✓ Added: $BUSINESS_NAME"
echo "  URL: /${BUSINESS_NAME}"

# Deploy
vercel deploy --prod --yes

echo ""
echo "✅ Deployed!"
echo "   https://local-websites-9lj3iuwzw-joshil-jains-projects.vercel.app/${BUSINESS_NAME}"
