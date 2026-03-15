# Solar Pro Elite Template Design

**Date:** 2026-03-14
**Template:** Solar Pro Elite v2
**Status:** Approved for Implementation

---

## Overview

A high-converting solar lead generation landing page combining the dark navy corporate aesthetic of GoldiSolar with spring-style animations inspired by Granville. Features an interactive energy savings calculator popup and modern motion design.

---

## Design System

### Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | `#0B1221` | Main background |
| `--bg-secondary` | `#1E293B` | Cards, elevated surfaces |
| `--accent-primary` | `#F59E0B` | Primary CTAs, highlights |
| `--accent-secondary` | `#F97316` | Hover states, gradients |
| `--text-primary` | `#FFFFFF` | Headlines, important text |
| `--text-secondary` | `#94A3B8` | Body text, descriptions |
| `--text-muted` | `#64748B` | Captions, labels |
| `--border` | `rgba(148, 163, 184, 0.1)` | Subtle borders |
| `--success` | `#22C55E` | Savings numbers, positive |
| `--shadow-glow` | `rgba(249, 115, 22, 0.3)` | Accent glows |

### Typography

- **Display/Headlines:** Space Grotesk, 700 weight, -0.03em letter-spacing
- **Body:** Inter, 400 weight, 1.6 line-height
- **Labels/Captions:** Inter, 500 weight, uppercase, 0.05em letter-spacing

### Spacing System

- Base unit: 4px
- Sections: 120px vertical padding
- Cards: 32px internal padding
- Grid gap: 24px

---

## Section Specifications

### 1. Trust Bar (Sticky)

**Layout:** Full-width, fixed top, height 48px
**Content:**
- Left: "847+ 5-star reviews" with star icons
- Center: "Serving {{city}} since {{year_established}}"
- Right: "Avg savings ${{avg_savings}}/year"

**Animation:** Fade in on page load, 300ms delay

### 2. Hero Section

**Layout:** Full viewport height (100vh), two-column grid on desktop
**Left Column:**
- Pre-headline badge: "Limited: 30% Federal Tax Credit"
- H1: "Slash Your Electric Bill by 70%"
  - "Slash Your" - white
  - "Electric Bill" - gradient (amber to orange)
  - "by 70%" - white
- Subheadline: "{{city}} homeowners are eliminating their electric bills with solar"
- CTA buttons:
  - Primary: "Calculate Your Savings" (opens calculator popup)
  - Secondary: "{{phone}}" (tel link)

**Right Column:**
- Hero image: Solar panels on modern home
- Floating stats card overlay:
  - "Typical {{city}} Home"
  - "$0 Electric Bill"
  - "Monthly Savings ${{avg_savings}}"

**Animations:**
- H1 words stagger in from bottom, 100ms delay each
- Subheadline fades in after H1
- Buttons slide up with spring easing
- Image scales from 1.05 to 1.0

### 3. Social Proof Ticker

**Layout:** Full-width, overflow hidden
**Content:** Auto-scrolling horizontal marquee of review cards

**Animation:** Continuous linear scroll, pauses on hover

### 4. Problem/Solution Cards

**Layout:** 3-column grid
**Cards:**
1. "Rates Up 47%" - Rising cost visualization
2. "$200+ Monthly" - Average bill shock
3. "The Solution" - Solar lock-in rate

**Animation:** Cards fade in with stagger on scroll

### 5. Energy Calculator Popup

**Trigger:** "Calculate Your Savings" button
**Layout:** Slide-in modal from right (desktop), full-screen (mobile)

**Form Fields:**
1. Monthly Electric Bill Slider ($50-$500)
   - Visual range selector with thumb
   - Live display of selected value
2. Home Size (sq ft dropdown)
   - Options: <1500, 1500-2500, 2500-3500, 3500+
3. Roof Type (radio buttons)
   - Shingle, Tile, Metal, Flat
4. Address (text input with autocomplete placeholder)
5. Full Name
6. Phone Number
7. Email

**Results Panel:**
- Estimated monthly savings: "$XXX"
- Annual savings: "$X,XXX"
- 25-year savings: "$XX,XXX"
- System size: "XX.X kW"
- Payback period: "X.X years"

**CTA:** "Get My Free Quote" (submits to CRM)

**Animation:**
- Modal slides in from right with spring easing
- Backdrop fades to rgba(0,0,0,0.8)
- Form fields stagger in
- Results update with number counting animation

### 6. Process Steps

**Layout:** Horizontal timeline with connecting line
**Steps:**
1. Free Consultation
2. Expert Install
3. Start Saving

**Animation:**
- Line draws itself on scroll (SVG stroke animation)
- Step numbers pop in with scale
- Descriptions fade in after

### 7. Testimonials

**Layout:** 3-column grid of large cards
**Card Structure:**
- Background image (blurred solar panels)
- Quote text
- Avatar + Name + Location
- Star rating

**Animation:** Cards lift on hover with shadow expansion

### 8. FAQ Accordion

**Layout:** Centered single column, max-width 800px
**Items:** 5-6 common solar questions

**Animation:**
- Smooth height transition (300ms)
- Plus icon rotates to X
- Content fades in

### 9. Sticky CTA Bar

**Trigger:** Appears when scrolling back up
**Layout:** Fixed bottom, full-width
**Content:** "Ready to start saving? Get your free quote" + CTA button

**Animation:** Slide up from bottom with spring easing

---

## Animation Specifications

### Easing Functions

| Name | Value | Usage |
|------|-------|-------|
| `spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Bouncy entrances |
| `smooth` | `cubic-bezier(0.4, 0, 0.2, 1)` | Standard transitions |
| `snappy` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Quick feedback |

### Standard Durations

- Micro interactions: 150ms
- Standard transitions: 300ms
- Page elements: 500ms
- Complex sequences: 800ms

### Scroll-Triggered Animations

Use Intersection Observer with threshold 0.2:
```javascript
{
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: spring }
}
```

---

## Personalization Variables

```
{{business_name}}       - Company name
{{city}}                - Service city
{{state}}               - State abbreviation
{{phone}}               - Contact phone
{{email}}               - Contact email
{{primary_color}}       - Brand accent color
{{secondary_color}}     - Brand secondary
{{year_established}}    - Years in business
{{reviews_count}}       - Review count display
{{avg_savings}}         - Average savings amount
{{business_hours}}      - Operating hours
{{google_reviews}}      - Real scraped reviews (future)
{{google_photos}}       - Real business photos (future)
```

---

## Technical Requirements

### Dependencies
- Tailwind CSS (via CDN)
- Google Fonts: Space Grotesk, Inter
- Lucide Icons (via CDN)
- GSAP (optional, for complex animations)

### Performance Targets
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1

### Accessibility
- WCAG 2.1 AA compliant
- Focus visible states on all interactive elements
- Reduced motion media query support
- Semantic HTML structure

---

## File Structure

```
templates/
└── solar-pro-elite/
    ├── index.html          # Main template
    ├── styles.css          # Custom animations & utilities
    ├── calculator.js       # Savings calculator logic
    └── animations.js       # Scroll-triggered animations
```

---

## Future Enhancements (Phase 2)

1. Google Maps scraper integration for real reviews/hours
2. Website importer for existing client content
3. SEO meta tag generation
4. Multi-language support
5. A/B testing framework

---

**Approved by:** User confirmation 2026-03-14
**Next Step:** Implementation via writing-plans skill
