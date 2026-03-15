# LocalWebsites
"Foot in the door" system for selling high-converting solar landing pages.

## Tech Stack
- Node.js + ES Modules (.mjs)
- Playwright (screenshots)
- Puppeteer (scraping)
- Apify (lead generation)
- Tailwind CSS (styling)

## Commands
- `node serve.mjs` - Dev server at http://localhost:3000
- `node generator.mjs` - Generate sites from prospects.csv
- `node generator.mjs --prospect=slug` - Generate single site
- `node generator.mjs --template=solar-bloom` - Use specific template
- `node find-prospects.mjs --city=Phoenix --state=AZ` - Find leads
- `node screenshot.mjs http://localhost:3000 [label]` - Screenshot site
- `./deploy.sh [domain-prefix]` - Deploy to Surge.sh
- `./deploy-vercel.sh` - Deploy to Vercel

## Important Files
- `generator.mjs` - Site generator from CSV data
- `find-prospects.mjs` - Solar business prospect finder
- `serve.mjs` - Local dev server
- `screenshot.mjs` - Playwright screenshot tool
- `prospects.csv` - Lead data source
- `templates/` - HTML templates (solar-pro-elite, solar-bloom, solar-edge, solar-boost, solar-corporate)
- `batch-import.mjs` - Bulk import leads
- `batch-outreach.sh` - Automated outreach

## Rules
- **ALWAYS** serve on localhost — never screenshot file:// URLs
- **ALWAYS** invoke `frontend-design` skill before writing frontend code
- **NEVER** use default Tailwind colors (indigo-500, blue-600) — derive from brand color
- **NEVER** use `transition-all` — only animate transform and opacity
- **NEVER** use flat shadows — use layered, color-tinted shadows
- **ALWAYS** check `brand_assets/` before designing — use real assets when available
- **ALWAYS** match reference images exactly — do not "improve" designs
- **ALWAYS** screenshot from localhost and compare against reference (min 2 rounds)
- Use TanStack Form for forms (not native form/useState)
- Pair display/serif fonts with clean sans — never same font for headings and body
- Add gradient overlays (`bg-gradient-to-t from-black/60`) to images
- Every clickable element needs hover, focus-visible, and active states

## Templates
- `solar-pro-elite` - Dark navy corporate (default)
- `solar-bloom` - Organic/natural light theme
- `solar-edge` - Retro-futuristic cyberpunk
- `solar-boost` - Clean editorial with teal accents
- `solar-corporate` - Navy/gold professional
