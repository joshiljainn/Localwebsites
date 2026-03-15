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

# Copy HTML to websites folder
cp "$HTML_FILE" "websites/${BUSINESS_NAME}.html"

# Update index.html to include new site
echo "✓ Added: $BUSINESS_NAME"
echo "  URL: /${BUSINESS_NAME}"

# Deploy
vercel deploy --prod --yes

echo ""
echo "✅ Deployed!"
echo "   https://local-websites-e9jaym4ou-joshil-jains-projects.vercel.app/${BUSINESS_NAME}"
