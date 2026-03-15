# Solar Lead Gen Engine

**"Foot in the door" system for selling high-converting solar landing pages.**

Generate personalized solar lead-gen sites for prospects at scale. 150 demos/day target.

---

## Quick Start

```bash
# 1. Generate sites from prospects.csv
node generator.mjs

# 2. Serve locally
node serve.mjs

# 3. Test at http://localhost:3000
```

---

## Workflow

### 1. Find Prospects

```bash
# Add sample prospects for a city
node find-prospects.mjs --city="Phoenix" --state="AZ"

# Or manually edit prospects.csv
```

CSV format:
```csv
slug,business_name,city,state,primary_color,secondary_color,phone,year_established,reviews_count,avg_savings,notes
phoenix-solar,Phoenix Solar,Phoenix,AZ,#F59E0B,#0F172A,(602) 555-0101,2018,847,2150,target
```

### 2. Generate Sites

```bash
node generator.mjs          # Generate all
node generator.mjs --clean  # Clean + regenerate all
node generator.mjs --prospect=phoenix-solar  # Generate one
```

Output: `dist/` folder with personalized HTML sites.

### 3. Deploy

```bash
# Deploy to Surge.sh (free, instant)
./deploy.sh my-solar-sites

# Or manually drag dist/ folder to Netlify Drop
```

### 4. Send to Prospects

Email template:
```
Subject: I built you something - Phoenix Solar Pros demo

Hi [Name],

I put together a demo of what a high-converting solar site could look like for Phoenix Solar Pros:

https://solar-leads-xxx.surge.sh/phoenix-solar-pros/

The site is mobile-optimized, includes a savings calculator form, and is built for lead conversion.

Worth a 5-minute chat?

[Your name]

P.S. - Here's a quick video walking through it: [LOOM_LINK]
```

---

## Architecture

```
prospects.csv → generator.mjs → dist/[slug]/index.html → Surge.sh/Netlify
     ↑                                                    ↓
find-prospects.mjs                              prospect email/CRM
```

### File Structure

```
├── templates/
│   └── solar/
│       └── index.html          # Base template with {{variables}}
├── dist/                       # Generated sites (gitignored)
├── prospects.csv               # Your prospect list
├── generator.mjs               # CSV → HTML converter
├── find-prospects.mjs          # Prospect finder
├── serve.mjs                   # Local dev server
├── deploy.sh                   # Deploy script
└── temporary screenshots/      # Screenshot outputs
```

---

## Template Variables

The solar template supports these personalization hooks:

| Variable | Example |
|----------|---------|
| `{{business_name}}` | Phoenix Solar Pros |
| `{{city}}` | Phoenix |
| `{{state}}` | AZ |
| `{{phone}}` | (602) 555-0101 |
| `{{primary_color}}` | #F59E0B (amber) |
| `{{secondary_color}}` | #0F172A (slate) |
| `{{year_established}}` | 2018 |
| `{{reviews_count}}` | 847 |
| `{{avg_savings}}` | 2150 |

---

## Scaling to 150/Day

### Batch Workflow

```bash
# Morning: Find prospects
node find-prospects.mjs --city="Phoenix" --state="AZ"
node find-prospects.mjs --city="Tucson" --state="AZ"

# Generate all
node generator.mjs --clean

# Deploy batch
./deploy.sh solar-batch-$(date +%Y%m%d)

# Export URLs for your email tool
ls dist/ | grep -v index.html > todays-prospects.txt
```

### Automation Ideas

1. **Google Sheets Integration**: Replace CSV with Sheets API
2. **Email Automation**: Connect to Instantly/Smartlead via webhook
3. **Screenshot Automation**: Auto-generate preview images for emails
4. **Form Handling**: Connect forms to Zapier/Make → your CRM

---

## Design Notes

The solar template follows CLAUDE.md rules:

- **Dark theme** with amber/orange accents (not default Tailwind)
- **Bebas Neue** display font for headlines
- **Inter** for body text
- **Gradient mesh** background with grain texture
- **Layered shadows** with color tinting
- **Mobile-first** responsive design
- **High-converting** lead gen structure:
  1. Trust bar
  2. Hero with clear value prop
  3. Problem agitation (rising rates)
  4. Solution (3-step process)
  5. Social proof
  6. Urgency (tax credit countdown)
  7. CTA form

---

## Next Steps

- [ ] Add more templates (HVAC, Immigration, Roofing, etc.)
- [ ] Build email sequence templates
- [ ] Add A/B testing framework
- [ ] Connect to real CRM (HubSpot, GoHighLevel)
- [ ] Add analytics/tracking

---

Built for the 18-day revenue sprint.
