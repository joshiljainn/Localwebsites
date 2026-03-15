# 🎯 200 Leads Mass Outreach Workflow

## Overview
Complete system to find 200 solar businesses, generate websites, and mass outreach on Instagram.

**Domain:** https://local-websites-h6mcs44k4-joshil-jains-projects.vercel.app (Vercel)

---

## Phase 1: Find 200 Leads (FREE Method)

### Step 1: Scrape Google Maps (Automated)
```bash
# Scrape 50 leads from Phoenix
node google-maps-scraper.mjs --city=Phoenix --state=AZ --limit=50

# Scrape 50 from another city
node google-maps-scraper.mjs --city=Tucson --state=AZ --limit=50

# Scrape 50 from Miami
node google-maps-scraper.mjs --city=Miami --state=FL --limit=50

# Scrape 50 from Houston
node google-maps-scraper.mjs --city=Houston --state=TX --limit=50
```

**Total: 200 leads across 4 cities**

### Step 2: Manual Instagram Search (Bulk Method)

Since we need to move fast, use this Google search technique:

1. **Open Google**
2. **Search:** `[business name] solar instagram`
3. **If found:** Copy Instagram handle (@username)
4. **If not found:** Skip and move to next

**Time per lead:** 30 seconds
**200 leads:** ~1.5 hours of work

### Step 3: Add Instagram to leads.json

Edit `leads.json` and add Instagram handles:

```json
{
  "slug": "sun-solar",
  "business_name": "Sun Solar",
  "instagram": "@sunsolarphoenix",
  ...
}
```

---

## Phase 2: Generate 200 Websites

### Step 1: Generate All Sites
```bash
node mass-outreach.mjs --action=generate
```

This creates 200 HTML files in `dist/[slug]/index.html`

### Step 2: Deploy to Subdomain
```bash
node mass-outreach.mjs --action=deploy
```

**Result:** https://local-websites-h6mcs44k4-joshil-jains-projects.vercel.app/sun-solar/

---

## Phase 3: Export Outreach List

```bash
node mass-outreach.mjs --action=export
```

Creates:
- `outreach-list.csv` - Import to Google Sheets
- `instagram-dms.json` - Copy-paste messages

---

## Phase 4: Mass Instagram Outreach

### The Workflow (200 DMs in 1 day)

**Hour 1-2: Morning Batch (50 DMs)**
1. Open Instagram on desktop
2. Search for @handle from outreach-list.csv
3. Follow the account
4. Like 2 recent posts
5. Send DM (copy from instagram-dms.json)
6. Mark as "contacted" in tracker
7. Move to next

**Hour 3-4: Afternoon Batch (50 DMs)**
- Repeat same process

**Hour 5-6: Evening Batch (50 DMs)**
- Repeat same process

**Hour 7-8: Night Batch (50 DMs)**
- Repeat same process

### DM Template (Copy-Paste Ready)

```
Hey! I found [Business Name] on Google and built you a demo website:

https://local-websites-h6mcs44k4-joshil-jains-projects.vercel.app/[slug]/

Most solar companies in [City] have outdated sites - this is what a modern one looks like.

No charge, just thought you'd find it useful! What do you think? 🤔
```

---

## Phase 5: Track & Follow Up

### Update Status in leads.json

When someone replies:
```bash
# Mark as replied
node mass-outreach.mjs --update=sun-solar --status=replied
```

### Follow Up Sequence

**Day 1:** Initial DM
**Day 3:** Follow up if no reply
**Day 7:** Final breakup message

### Sample Follow Up

```
Hey! Just following up on the demo site I built:

https://local-websites-h6mcs44k4-joshil-jains-projects.vercel.app/[slug]/

I have 2 slots open this week if you're interested in going live.

No pressure either way!
```

---

## Expected Results

**200 DMs → 20-40 replies (10-20% response rate)**
**40 replies → 4-8 interested (10-20% conversion)**
**8 interested → 2-4 closed (25-50% close rate)**

**Revenue at $997/pro:**
- 2 sales = $1,994
- 4 sales = $3,988

---

## Daily Targets

| Day | Action | Target |
|-----|--------|--------|
| 1 | Scrape leads | 200 leads |
| 2 | Find Instagrams | 200 handles |
| 3 | Generate sites | 200 sites |
| 4 | Deploy | Live subdomain |
| 5 | Send DMs | 200 DMs |
| 6-10 | Follow ups | All replies |
| 11-14 | Close deals | 2-4 sales |

---

## Quick Commands Reference

```bash
# Check stats
node mass-outreach.mjs --action=stats

# Generate sites
node mass-outreach.mjs --action=generate

# Deploy
node mass-outreach.mjs --action=deploy

# Export outreach list
node mass-outreach.mjs --action=export

# Scrape leads (free)
node google-maps-scraper.mjs --city=Phoenix --state=AZ --limit=50
```

---

## Files You'll Use

| File | Purpose |
|------|---------|
| `leads.json` | All lead data + Instagram handles |
| `prospects.csv` | CSV for generator |
| `outreach-list.csv` | Bulk outreach tracking |
| `instagram-dms.json` | Copy-paste DM messages |
| `dist/` | Generated websites |

---

## Success Metrics

Track these daily:
- [ ] Leads scraped
- [ ] Instagrams found
- [ ] DMs sent
- [ ] Replies received
- [ ] Calls booked
- [ ] Deals closed
- [ ] Revenue

**Goal: 200 DMs → 4 sales → $3,988 revenue**
