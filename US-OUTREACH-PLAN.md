# US Outreach System - 15 Day Sprint

## Goal: $3,600 (₹3 Lakhs) in 15 Days

### Pricing (USD)
```
Starter:   $1,497  - Single high-converting landing page
Pro:       $3,497  - 3-5 pages + domain + forms + hosting  ← TARGET
Premium:   $6,997  - Full site + SEO + Google Ads setup
```

### Math to $3,600:
- 1 Pro client = $3,497 ✅ (easiest)
- 2 Starter + 1 Pro = $6,491
- 1 Premium = $6,997

### Daily Targets:
- **200 prospects researched**
- **200 personalized sites generated**
- **200 emails sent**
- **Expected: 1-2 sales per day**

---

## Step 1: Prospect Research (30 min/day)

### Target: Solar Companies in US Cities
Focus on: Phoenix, Las Vegas, San Diego, Denver, Austin, Miami

**Google Search Operators:**
```
" solar companies" Phoenix AZ site:yellowpages.com
" solar installation" Las Vegas NV
" solar panels" San Diego CA
```

**What to collect:**
- Business name
- City, State
- Phone number
- Email (if available)
- Current website (if any - many won't have one)

**Use:** Google Maps, YellowPages, Yelp, Angi

---

## Step 2: Generate Sites (30 min/day)

```bash
# Create prospects CSV
cat > today-prospects.csv <<EOF
slug,business_name,city,state,phone
phoenix-solar-pros,Phoenix Solar Pros,Phoenix,AZ,(602) 555-0101
vegas-sun-power,Vegas Sun Power,Las Vegas,NV,(702) 555-0102
EOF

# Batch generate
while IFS=, read -r slug business city state phone; do
    ./add-website.sh "$slug" templates/solfinity/index.html
done < today-prospects.csv
```

---

## Step 3: Record Generic Video (Once, 20 min)

**Loom Script:**

"Hey [Business Name],

I'm [Your name], and I build high-converting websites for solar companies.

I noticed [Business Name] doesn't have a strong online presence, so I went ahead and built you a demo site.

[Show the site - scroll through]

This is mobile-optimized, includes:
- Clear value proposition above the fold
- Trust indicators (reviews, certifications)
- Lead capture form
- Call-to-action on every section
- Fast loading (critical for Google rankings)

I've built 200+ sites like this for solar companies across the US.

If you like what you see, I can:
1. Publish this live with your actual content
2. Set up your domain
3. Add forms that connect to your CRM
4. Optimize for Google rankings

Total cost: $3,497 one-time, or $1,497 for just this landing page.

Interested? Reply to the email and let's chat.

Thanks!"

**Use this SAME video for ALL prospects** - just mention their business name at the start.

---

## Step 4: Email Templates

### Initial Email (Send at 9 AM their time)

```
Subject: I built you a website - [Business Name]

Hi [First Name],

I'm a web developer specializing in solar company websites. 

Was researching solar companies in [City] and came across [Business Name]. 
Noticed you don't have a strong online presence, so I went ahead and built 
you a demo site:

👉 [CUSTOM_DOMAIN]/[slug]

The site includes:
✓ Mobile-optimized design (60% of traffic is mobile)
✓ Lead capture forms
✓ Trust indicators section
✓ Fast loading (Google ranking factor)
✓ Modern, professional design

I also recorded a quick video walking through it:
📹 [LOOM_VIDEO_LINK]

I'm offering to publish this live for $3,497 (includes domain, hosting setup, 
and 3 months support). 

Worth a 10-minute chat this week?

Best,
[Your Name]
[Your Phone]
[Your Timezone - e.g., "Based in India, available 9 PM - 2 AM EST"]

P.S. - No pressure at all. Even if you don't hire me, the demo site is yours 
to keep as a reference for when you do upgrade your web presence.
```

### Follow-up #1 (Day 2, 2 PM)

```
Subject: Re: I built you a website

Hi [First Name],

Just checking if you had a chance to see the demo site I made?

Here it is again: [LINK]

The video walkthrough is here: [LOOM_LINK]

I have 2 more slots open this week for new clients. If you're interested in 
getting this live, happy to hop on a quick call.

No pressure either way.

Best,
[Your Name]
```

### Follow-up #2 (Day 4, 11 AM)

```
Subject: Should I take this down?

Hi [First Name],

I'm cleaning up my demo projects and wanted to check - are you interested in 
the website I made for [Business Name]?

If not, I'll archive it in the next few days to make room for new projects.

Link: [LINK]

Let me know either way!

Best,
[Your Name]
```

---

## Step 5: Call Script (When They Say Yes)

**10-Minute Sales Call:**

1. **Intro (2 min)**
   - "Thanks for taking the time..."
   - "Tell me about your current web situation..."

2. **Present (3 min)**
   - Share screen, show their site
   - "Here's what I built..."
   - Highlight: mobile, speed, lead capture

3. **Price (2 min)**
   - "Total investment is $3,497"
   - "Includes: domain, hosting setup, forms, 3 months support"
   - "Can have this live in 48 hours"

4. **Close (3 min)**
   - "Does this work for you?"
   - [Silence - let them respond]
   - If yes: "Great! I'll send over the invoice. 50% upfront, 50% on delivery."
   - If hesitant: "What's holding you back?" (address objection)

**Payment:** Use Wise, PayPal, or Stripe Invoice

---

## Daily Schedule (IST - India Time)

| Time (IST) | Task |
|------------|------|
| 9 AM - 12 PM | Prospect research (find 200 businesses) |
| 12 PM - 1 PM | Generate 200 sites |
| 1 PM - 2 PM | Lunch break |
| 2 PM - 4 PM | Record video (once) + prepare emails |
| 4 PM - 8 PM | Send emails (9 AM - 1 PM EST) |
| 8 PM - 10 PM | Follow-ups from previous days |
| 10 PM - 12 AM | Calls with prospects (if scheduled) |

---

## Tools You Need

| Tool | Cost | Purpose |
|------|------|---------|
| Vercel Pro | $20/mo | More projects, custom domains |
| Loom (Free) | $0 | Video recording |
| Google Sheets | $0 | Prospect tracking |
| Gmail | $0 | Email sending |
| Wise/PayPal | ~3% | Payment processing |
| **Total** | **~$20/mo** | |

---

## Objection Handling

**"It's too expensive"**
- "I understand. What's your budget?"
- "We can start with just the landing page for $1,497"
- "Or I can do a payment plan: $1,200 x 3 months"

**"We already have a website"**
- "Great! Can I see it?"
- [Audit it gently] "I notice a few opportunities for improvement..."
- "I can redesign just your homepage for $1,497 as a test"

**"We need to think about it"**
- "Of course! What specifically do you need to think about?"
- "Is it the price, timing, or something else?"
- "How about this: I'll hold the demo site for 48 hours. If you decide yes, great. If not, no hard feelings."

**"Can you show me other sites you've built?"**
- Show your portfolio: [VERCEL_URL]/
- "I've built 200+ sites like this. Happy to share references."

---

## Tracking Sheet

Create a Google Sheet:

| Business | City | Email | Phone | Site URL | Video Sent | Follow-up 1 | Follow-up 2 | Status |
|----------|------|-------|-------|----------|------------|-------------|-------------|--------|
| Solfinity | Phoenix | ... | ... | ... | ✅ | | | Interested |

---

## 15-Day Target

| Day | Sites Built | Emails Sent | Responses | Calls | Sales | Revenue |
|-----|-------------|-------------|-----------|-------|-------|---------|
| 1 | 200 | 200 | 10 | 2 | 0 | $0 |
| 2 | 200 | 200 | 15 | 3 | 1 | $3,497 |
| 3 | 200 | 200 | 12 | 2 | 0 | $0 |
| ... | ... | ... | ... | ... | ... | ... |
| 15 | 200 | 200 | 15 | 4 | 1 | $3,497 |

**Total: ~$35,000+ potential (if you close 10 clients)**
**Conservative: $3,600 (1-2 clients)**

---

## Start NOW

1. **Right now:** Fix logo ✅ (done)
2. **Next 1 hour:** Buy domain, set up custom URLs
3. **Next 2 hours:** Find 50 prospects, generate sites
4. **Tonight (US morning):** Send first 50 emails
5. **Tomorrow:** Follow up, book calls, close

**You got this! 🚀**
