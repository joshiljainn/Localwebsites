#!/bin/bash

# Deploy to Vercel
# Usage: ./deploy-vercel.sh [project-name]

PROJECT_NAME=${1:-"local-websites"}

echo "🚀 Deploying to Vercel..."
echo ""

# Check if dist folder exists
if [ ! -d "dist" ]; then
    echo "⚠️  dist/ folder not found. Generating sites..."
    node generator.mjs
fi

# Login to Vercel (if not already logged in)
echo "Checking Vercel login status..."
vercel whoami || vercel login

# Deploy
echo ""
echo "Deploying project: $PROJECT_NAME"
vercel deploy --prod --name="$PROJECT_NAME"

echo ""
echo "✅ Deployment complete!"
echo ""
echo "Next steps:"
echo "  1. Visit your deployed site"
echo "  2. API endpoints available at: /api/sites and /api/generate"
echo "  3. Generated sites at: /[slug]/"
