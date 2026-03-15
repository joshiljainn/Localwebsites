#!/bin/bash

# Quick deploy to Vercel (non-interactive)
# Usage: ./vercel-deploy.sh [project-name]

set -e

PROJECT_NAME=${1:-"solfinity"}

echo "🚀 Deploying $PROJECT_NAME to Vercel..."
echo ""

# Ensure dist exists
if [ ! -d "dist" ]; then
    echo "Generating sites..."
    node generator.mjs
fi

# Deploy with --yes to skip prompts
# Note: First deploy may require manual confirmation in Vercel dashboard
vercel deploy --prod --yes --name="$PROJECT_NAME" 2>&1 || {
    echo ""
    echo "⚠️  Automatic deployment needs initial setup"
    echo ""
    echo "Manual steps:"
    echo "  1. Go to vercel.com/new"
    echo "  2. Import this folder: /Users/joshiljain/Codex Projects/LocalWebsites"
    echo "  3. Project name: $PROJECT_NAME"
    echo "  4. Framework Preset: Other"
    echo "  5. Deploy"
    echo ""
    echo "After initial setup, run this script again for deploys."
}
