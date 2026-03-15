# Deployment Guide - Local Websites

## Quick Deploy Options

### Option 1: Vercel (Recommended for MVP)

**Step 1: Initialize Git (required for Vercel)**
```bash
git init
git add .
git commit -m "Initial commit - solfinity deployment"
```

**Step 2: Deploy to Vercel**
```bash
# Install Vercel CLI if not installed
npm install -g vercel

# Login
vercel login

# Deploy
vercel deploy --prod
```

**First-time setup:**
1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Import Git Repository"
3. Select this project
4. Framework: **Other**
5. Root Directory: `./`
6. Build Command: `node generator.mjs`
7. Output Directory: `dist`
8. Click **Deploy**

**Your deployed URL will be:**
```
https://solfinity-<random>.vercel.app
```

To customize the domain:
```bash
vercel domains add solfinity.vercel.app
```

---

### Option 2: Netlify Drop (Easiest - No CLI)

1. Generate sites: `node generator.mjs`
2. Go to [drop.netlify.com](https://app.netlify.com/drop)
3. Drag the `dist` folder
4. Done! Get instant URL like: `https://random-name.netlify.app`

---

### Option 3: Surge.sh (Fastest for Demos)

```bash
# Install Surge
npm install -g surge

# Deploy
cd dist
surge

# Or with custom domain
surge dist/ solfinity.surge.sh
```

URL: `https://solfinity.surge.sh`

---

## API Endpoints (Vercel)

Once deployed on Vercel, you get these API routes:

### List all sites
```
GET https://your-domain.vercel.app/api/sites
```

Response:
```json
{
  "success": true,
  "count": 153,
  "sites": [
    {
      "slug": "phoenix-solar-pros",
      "business_name": "Phoenix Solar Pros",
      "city": "Phoenix",
      "state": "AZ",
      "url": "/phoenix-solar-pros/"
    }
  ]
}
```

### Get specific site
```
GET https://your-domain.vercel.app/api/sites?slug=phoenix-solar-pros
```

### Generate new site on-demand
```
POST https://your-domain.vercel.app/api/generate
Content-Type: application/json

{
  "slug": "new-solar-co",
  "business_name": "New Solar Co",
  "city": "Phoenix",
  "state": "AZ",
  "phone": "(602) 555-0101",
  "template": "solfinity"
}
```

---

## Automated Outreach Workflow

### Current System
```
prospects.csv → generator.mjs → dist/[slug]/index.html → Deploy → Share URL
```

### MVP Automation (Next Few Hours)

**Step 1: Prospecting Automation**
```bash
# Find solar companies without websites
node find-prospects.mjs --city="Phoenix" --state="AZ"
```

**Step 2: Auto-Generate Sites**
```bash
# Generate all from CSV
node generator.mjs --clean
```

**Step 3: Deploy**
```bash
# One command deploy
./vercel-deploy.sh solfinity
```

**Step 4: Export URLs for Outreach**
```bash
# Get all URLs
ls dist/ | grep -v index.html | sed 's/^/https:\/\/your-domain.vercel.app\//' > urls.txt
```

**Step 5: Send Outreach**

Email template:
```
Subject: I built you a free website - [Business Name]

Hi [Name],

I'm building solar company websites and created one for [Business Name]:

👉 https://your-domain.vercel.app/[slug]/

It's mobile-optimized, includes your phone number, and is designed for lead conversion.

Want me to publish this live for you with your actual content?

Reply "yes" and I'll send the details.

[Your name]

P.S. - No catch, just building my portfolio with quality solar companies.
```

---

## Scaling to 100+ Outreach/Day

### Tools You Need:
1. **Google Sheets** - Replace prospects.csv
2. **Make.com/Zapier** - Automate workflow
3. **Instantly.ai/Smartlead** - Email automation
4. **Vercel API** - On-demand site generation

### Automated Flow:
```
Google Maps Scraper → Google Sheets → Make.com webhook → Vercel API → Site URL → Email
```

### Make.com Scenario:
1. **Trigger**: New row in Google Sheets
2. **Action**: HTTP Request to `/api/generate`
3. **Action**: Add URL back to sheet
4. **Action**: Add to Instantly.ai campaign

---

## Revenue Model

**Pricing:**
- Basic: $497 one-time (static site, hosting included 1 year)
- Pro: $997 one-time (custom domain, forms, analytics)
- Premium: $197/month (ongoing optimization, content updates)

**Conversion Math:**
- 100 outreach/day × 22 days = 2,200/month
- 1% conversion = 22 clients
- Average $997 = $21,934/month

**Costs:**
- Vercel Pro: $20/month (unlimited sites)
- Instantly.ai: $97/month (2,000 emails/day)
- Make.com: $29/month (10,000 ops)
- **Total: ~$150/month**

**Profit: $21,784/month**

---

## Next Steps (Next 4 Hours)

1. ✅ Deploy to Vercel (30 min)
2. ✅ Test API endpoints (15 min)
3. ✅ Create outreach list (30 min)
4. ✅ Write email sequences (30 min)
5. ✅ Send first 50 emails (30 min)
6. ⏳ Follow up & iterate (ongoing)

---

## Troubleshooting

**Vercel build fails:**
- Check vercel.json configuration
- Ensure `dist` folder exists before deploy
- Run `node generator.mjs` first

**API returns 404:**
- API routes are at `/api/sites` and `/api/generate`
- Make sure `api/` folder is deployed

**Sites not showing:**
- Run `node generator.mjs` to regenerate
- Check `dist/` folder has content

---

Built for speed. Ship fast. Iterate faster.
