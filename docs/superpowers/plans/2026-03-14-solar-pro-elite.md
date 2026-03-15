# Solar Pro Elite Template Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a high-converting solar lead generation template with dark navy aesthetic, spring animations, and an interactive energy savings calculator popup.

**Architecture:** Single-file HTML template with embedded CSS/JS, using Tailwind CDN. Modular JS for calculator logic and scroll animations. Personalization via template variables.

**Tech Stack:** HTML5, Tailwind CSS (CDN), Vanilla JS (ES6), Google Fonts (Space Grotesk, Inter), Lucide Icons (CDN)

---

## Chunk 1: Project Structure & Base Template

### Task 1.1: Create template directory

**Files:**
- Create: `templates/solar-pro-elite/index.html`

**Command:**
```bash
mkdir -p templates/solar-pro-elite
```

- [ ] **Step 1: Create directory**
- [ ] **Step 2: Verify directory exists**

---

### Task 1.2: Update generator.mjs for new template path

**Files:**
- Modify: `generator.mjs:82`

- [ ] **Step 1: Change template path**

From:
```javascript
const templatePath = path.join(__dirname, 'templates', 'solar', 'index.html');
```

To:
```javascript
const templatePath = path.join(__dirname, 'templates', 'solar-pro-elite', 'index.html');
```

- [ ] **Step 2: Commit**

```bash
git add generator.mjs
git commit -m "chore: update generator to use solar-pro-elite template"
```

**Files:**
- Create: `templates/solar-pro-elite/index.html`

- [ ] **Step 1: Write base template with CDNs**

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Solar Panels in {{city}} | {{business_name}}</title>
    <meta name="description" content="Save up to 70% on your electric bill with solar panels in {{city}}. Free consultation. {{reviews_count}} happy homeowners.">

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">

    <!-- Tailwind -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        'solar': {
                            900: '#0B1221',
                            800: '#152142',
                            700: '#1E293B',
                            accent: '#F59E0B',
                            'accent-hover': '#F97316',
                        }
                    },
                    fontFamily: {
                        display: ['Space Grotesk', 'sans-serif'],
                        body: ['Inter', 'sans-serif'],
                    }
                }
            }
        }
    </script>

    <!-- Lucide Icons -->
    <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>

    <style>
        /* Custom CSS will be added here */
    </style>
</head>
<body class="font-body bg-solar-900 text-white antialiased">
    <!-- Content will be added in subsequent tasks -->

    <script>
        // Initialize Lucide icons
        lucide.createIcons();
    </script>
</body>
</html>
```

- [ ] **Step 2: Verify template loads without errors**
- [ ] **Step 3: Commit**

```bash
git add templates/solar-pro-elite/index.html
git commit -m "feat: create Solar Pro Elite base template with CDNs"
```

---

## Chunk 2: Trust Bar & Hero Section

### Task 2.1: Build sticky trust bar

**Files:**
- Modify: `templates/solar-pro-elite/index.html` (inside body)

- [ ] **Step 1: Add trust bar HTML**

```html
<!-- Trust Bar -->
<div class="fixed top-0 left-0 right-0 z-50 bg-solar-900/95 backdrop-blur-md border-b border-white/10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div class="flex items-center justify-center gap-8 text-sm">
            <div class="flex items-center gap-2 text-slate-300">
                <i data-lucide="star" class="w-4 h-4 text-amber-400 fill-amber-400"></i>
                <span class="font-medium text-white">{{reviews_count}}</span>
                <span>Happy Homeowners</span>
            </div>
            <div class="flex items-center gap-2 text-slate-300">
                <i data-lucide="map-pin" class="w-4 h-4 text-amber-400"></i>
                <span>Serving {{city}} since {{year_established}}</span>
            </div>
            <div class="flex items-center gap-2 text-slate-300">
                <i data-lucide="trending-down" class="w-4 h-4 text-green-400"></i>
                <span>Avg. savings <span class="font-medium text-white">${{avg_savings}}</span>/year</span>
            </div>
        </div>
    </div>
</div>
```

- [ ] **Step 2: Verify trust bar renders correctly**
- [ ] **Step 3: Commit**

---

### Task 2.2: Build hero section

**Files:**
- Modify: `templates/solar-pro-elite/index.html`

- [ ] **Step 1: Add hero section HTML**

```html
<!-- Hero Section -->
<section class="relative min-h-screen pt-20 flex items-center">
    <!-- Background gradient mesh -->
    <div class="absolute inset-0 overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-solar-900 via-solar-800 to-solar-900"></div>
        <div class="absolute top-0 right-0 w-1/2 h-full bg-gradient-radial from-amber-500/10 via-transparent to-transparent"></div>
        <div class="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-radial from-orange-500/5 via-transparent to-transparent"></div>
    </div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
            <!-- Left Content -->
            <div class="space-y-8">
                <!-- Badge -->
                <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium animate-fade-in">
                    <span class="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                    Limited: 30% Federal Tax Credit
                </div>

                <!-- Headline -->
                <h1 class="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-none tracking-tight">
                    <span class="hero-word inline-block opacity-0 translate-y-8">Slash</span>
                    <span class="hero-word inline-block opacity-0 translate-y-8">Your</span><br>
                    <span class="hero-word inline-block opacity-0 translate-y-8 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Electric</span>
                    <span class="hero-word inline-block opacity-0 translate-y-8 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Bill</span><br>
                    <span class="hero-word inline-block opacity-0 translate-y-8">by</span>
                    <span class="hero-word inline-block opacity-0 translate-y-8 text-amber-400">70%</span>
                </h1>

                <!-- Subheadline -->
                <p class="text-xl text-slate-400 max-w-lg leading-relaxed opacity-0 translate-y-4 animate-subheadline">
                    {{city}} homeowners are eliminating their electric bills with solar. See exactly how much you'll save in 30 seconds.
                </p>

                <!-- CTAs -->
                <div class="flex flex-col sm:flex-row gap-4">
                    <button onclick="openCalculator()"
                            class="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-lg font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 transition-all duration-300 shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98]">
                        <i data-lucide="calculator" class="w-5 h-5"></i>
                        Calculate Your Savings
                        <i data-lucide="arrow-right" class="w-5 h-5 group-hover:translate-x-1 transition-transform"></i>
                    </button>
                    <a href="tel:{{phone}}"
                       class="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-lg font-semibold text-white border-2 border-white/20 hover:border-amber-500/50 hover:bg-amber-500/5 transition-all duration-300">
                        <i data-lucide="phone" class="w-5 h-5"></i>
                        {{phone}}
                    </a>
                </div>

                <!-- Trust badges -->
                <div class="flex flex-wrap gap-4 pt-4">
                    <div class="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                        <div class="flex text-amber-400">★★★★★</div>
                        <span class="text-sm text-slate-300">Google Reviews</span>
                    </div>
                    <div class="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                        <i data-lucide="shield-check" class="w-5 h-5 text-amber-400"></i>
                        <span class="text-sm text-slate-300">Licensed & Insured</span>
                    </div>
                </div>
            </div>

            <!-- Right Content - Hero Image -->
            <div class="relative lg:h-[600px]">
                <div class="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-3xl blur-3xl"></div>
                <div class="relative rounded-3xl overflow-hidden shadow-2xl shadow-amber-500/10">
                    <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop"
                         alt="Solar panels on modern home"
                         class="w-full h-full object-cover">
                    <!-- Floating stats card -->
                    <div class="absolute bottom-6 left-6 right-6 p-6 rounded-xl bg-solar-900/90 backdrop-blur-sm border border-white/10">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-sm text-slate-400">Typical {{city}} Home</p>
                                <p class="text-2xl font-bold text-white">$0 Electric Bill</p>
                            </div>
                            <div class="text-right">
                                <p class="text-sm text-green-400">Monthly Savings</p>
                                <p class="text-2xl font-bold text-green-400">${{avg_savings}}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
```

- [ ] **Step 2: Add hero CSS animations**

```css
/* Add to <style> section */
.hero-word {
    animation: heroWordReveal 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.hero-word:nth-child(1) { animation-delay: 0.1s; }
.hero-word:nth-child(2) { animation-delay: 0.2s; }
.hero-word:nth-child(3) { animation-delay: 0.3s; }
.hero-word:nth-child(4) { animation-delay: 0.4s; }
.hero-word:nth-child(5) { animation-delay: 0.5s; }
.hero-word:nth-child(6) { animation-delay: 0.6s; }

@keyframes heroWordReveal {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-subheadline {
    animation: fadeSlideUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.7s forwards;
}

@keyframes fadeSlideUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-fade-in {
    animation: fadeIn 0.5s ease-out forwards;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}
```

- [ ] **Step 3: Verify hero renders with animations**
- [ ] **Step 4: Commit**

---

## Chunk 3: Problem/Solution & Process Sections

### Task 3.1: Build problem/solution cards

**Files:**
- Modify: `templates/solar-pro-elite/index.html`

- [ ] **Step 1: Add problem/solution section**

```html
<!-- Problem/Solution Section -->
<section class="py-24 bg-solar-900 relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16">
            <h2 class="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
                Utility Rates Keep <span class="text-amber-400">Climbing</span>
            </h2>
            <p class="text-xl text-slate-400">
                {{city}} homeowners have seen electricity rates increase 47% in the last 5 years. Meanwhile, solar costs have dropped 70%.
            </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
            <!-- Card 1 -->
            <div class="group p-8 rounded-2xl bg-solar-800 border border-white/10 hover:border-amber-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-amber-500/10">
                <div class="w-14 h-14 rounded-xl bg-red-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <i data-lucide="trending-up" class="w-7 h-7 text-red-400"></i>
                </div>
                <h3 class="font-display text-2xl font-bold text-white mb-3">Rates Up 47%</h3>
                <p class="text-slate-400">{{city}} utility rates have increased every year for the past decade with no end in sight.</p>
            </div>

            <!-- Card 2 -->
            <div class="group p-8 rounded-2xl bg-solar-800 border border-white/10 hover:border-amber-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-amber-500/10">
                <div class="w-14 h-14 rounded-xl bg-orange-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <i data-lucide="dollar-sign" class="w-7 h-7 text-orange-400"></i>
                </div>
                <h3 class="font-display text-2xl font-bold text-white mb-3">$200+ Monthly</h3>
                <p class="text-slate-400">Average {{city}} homeowners now pay over $200/month. That's $2,400+ every year.</p>
            </div>

            <!-- Card 3 -->
            <div class="group p-8 rounded-2xl bg-solar-800 border border-white/10 hover:border-amber-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-amber-500/10">
                <div class="w-14 h-14 rounded-xl bg-green-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <i data-lucide="check-circle" class="w-7 h-7 text-green-400"></i>
                </div>
                <h3 class="font-display text-2xl font-bold text-white mb-3">The Solution</h3>
                <p class="text-slate-400">Solar locks in your rate. No more surprise bills. No more rate hikes. Ever.</p>
            </div>
        </div>
    </div>
</section>
```

- [ ] **Step 2: Verify cards render with hover effects**
- [ ] **Step 3: Commit**

---

### Task 3.2: Build process steps with animated timeline

**Files:**
- Modify: `templates/solar-pro-elite/index.html`

- [ ] **Step 1: Add process section**

```html
<!-- Process Section -->
<section class="py-24 bg-solar-800 relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
            <h2 class="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
                Going Solar is <span class="text-amber-400">Simple</span>
            </h2>
            <p class="text-xl text-slate-400">Three steps to energy independence</p>
        </div>

        <div class="relative">
            <!-- Connecting line -->
            <div class="hidden lg:block absolute top-24 left-[16%] right-[16%] h-0.5 bg-white/10">
                <div class="h-full bg-gradient-to-r from-transparent via-amber-500 to-transparent animate-pulse"></div>
            </div>

            <div class="grid md:grid-cols-3 gap-12">
                <!-- Step 1 -->
                <div class="relative text-center">
                    <div class="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mx-auto mb-6 text-3xl font-bold text-white relative z-10 shadow-lg shadow-amber-500/30 animate-bounce-subtle">
                        1
                    </div>
                    <h3 class="font-display text-2xl font-bold text-white mb-3">Free Consultation</h3>
                    <p class="text-slate-400">We analyze your roof, sun exposure, and current bill to design your custom system.</p>
                </div>

                <!-- Step 2 -->
                <div class="relative text-center">
                    <div class="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mx-auto mb-6 text-3xl font-bold text-white relative z-10 shadow-lg shadow-amber-500/30 animate-bounce-subtle" style="animation-delay: 0.2s;">
                        2
                    </div>
                    <h3 class="font-display text-2xl font-bold text-white mb-3">Expert Install</h3>
                    <p class="text-slate-400">Our certified team installs your panels in 1-2 days. We handle all permits and paperwork.</p>
                </div>

                <!-- Step 3 -->
                <div class="relative text-center">
                    <div class="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mx-auto mb-6 text-3xl font-bold text-white relative z-10 shadow-lg shadow-amber-500/30 animate-bounce-subtle" style="animation-delay: 0.4s;">
                        3
                    </div>
                    <h3 class="font-display text-2xl font-bold text-white mb-3">Start Saving</h3>
                    <p class="text-slate-400">Your system goes live. You start saving immediately. We monitor everything 24/7.</p>
                </div>
            </div>
        </div>
    </div>
</section>
```

- [ ] **Step 2: Add bounce animation CSS**

```css
.animate-bounce-subtle {
    animation: bounceSubtle 2s ease-in-out infinite;
}

@keyframes bounceSubtle {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
}
```

- [ ] **Step 3: Verify process section renders**
- [ ] **Step 4: Commit**

---

## Chunk 4: Testimonials & FAQ Sections

### Task 4.1: Build testimonials section

**Files:**
- Modify: `templates/solar-pro-elite/index.html`

- [ ] **Step 1: Add testimonials section**

```html
<!-- Testimonials Section -->
<section class="py-24 bg-solar-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
            <h2 class="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
                {{city}} Homeowners Love Us
            </h2>
            <div class="flex items-center justify-center gap-2 text-amber-400 text-2xl">
                ★★★★★
                <span class="text-white text-lg ml-2 font-medium">{{reviews_count}} 5-Star Reviews</span>
            </div>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
            <!-- Testimonial 1 -->
            <div class="group relative p-8 rounded-2xl bg-solar-800 border border-white/10 hover:border-amber-500/30 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div class="relative">
                    <div class="flex text-amber-400 mb-4 text-lg">★★★★★</div>
                    <p class="text-slate-300 mb-6 text-lg leading-relaxed">"Our electric bill went from $287 to $12. Best investment we've ever made. The team was professional and fast."</p>
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white font-bold text-lg">MJ</div>
                        <div>
                            <p class="text-white font-semibold">Michael J.</p>
                            <p class="text-slate-500 text-sm">{{city}}, {{state}}</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Testimonial 2 -->
            <div class="group relative p-8 rounded-2xl bg-solar-800 border border-white/10 hover:border-amber-500/30 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div class="relative">
                    <div class="flex text-amber-400 mb-4 text-lg">★★★★★</div>
                    <p class="text-slate-300 mb-6 text-lg leading-relaxed">"I was skeptical but the numbers don't lie. 18 months in and we've saved over $4,000. Wish we did it sooner."</p>
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white font-bold text-lg">SR</div>
                        <div>
                            <p class="text-white font-semibold">Sarah R.</p>
                            <p class="text-slate-500 text-sm">{{city}}, {{state}}</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Testimonial 3 -->
            <div class="group relative p-8 rounded-2xl bg-solar-800 border border-white/10 hover:border-amber-500/30 transition-all duration-500 hover:-translate-y-2 overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div class="relative">
                    <div class="flex text-amber-400 mb-4 text-lg">★★★★★</div>
                    <p class="text-slate-300 mb-6 text-lg leading-relaxed">"{{business_name}} made the whole process easy. They explained everything, no pressure, and the install was done in one day."</p>
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white font-bold text-lg">DK</div>
                        <div>
                            <p class="text-white font-semibold">David K.</p>
                            <p class="text-slate-500 text-sm">{{city}}, {{state}}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
```

- [ ] **Step 2: Verify testimonials render with hover effects**
- [ ] **Step 3: Commit**

---

### Task 4.2: Build FAQ accordion

**Files:**
- Modify: `templates/solar-pro-elite/index.html`

- [ ] **Step 1: Add FAQ section with JavaScript**

```html
<!-- FAQ Section -->
<section class="py-24 bg-solar-800">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
            <h2 class="font-display text-4xl sm:text-5xl font-bold text-white mb-4">Common Questions</h2>
            <p class="text-xl text-slate-400">Everything you need to know about going solar</p>
        </div>

        <div class="space-y-4" id="faq-container">
            <!-- FAQ Item 1 -->
            <div class="faq-item rounded-xl bg-solar-900 border border-white/10 overflow-hidden">
                <button class="faq-toggle w-full px-6 py-5 flex items-center justify-between text-left" onclick="toggleFaq(this)">
                    <span class="font-semibold text-white text-lg">How much can I actually save with solar panels?</span>
                    <i data-lucide="plus" class="w-5 h-5 text-amber-400 faq-icon transition-transform duration-300"></i>
                </button>
                <div class="faq-content hidden px-6 pb-5">
                    <p class="text-slate-400">Most {{city}} homeowners save between $1,500 and $2,500 per year on their electric bills. Over 25 years, that adds up to $40,000-$60,000 in savings. Your exact savings depend on your roof size, sun exposure, and current energy usage.</p>
                </div>
            </div>

            <!-- FAQ Item 2 -->
            <div class="faq-item rounded-xl bg-solar-900 border border-white/10 overflow-hidden">
                <button class="faq-toggle w-full px-6 py-5 flex items-center justify-between text-left" onclick="toggleFaq(this)">
                    <span class="font-semibold text-white text-lg">How long does installation take?</span>
                    <i data-lucide="plus" class="w-5 h-5 text-amber-400 faq-icon transition-transform duration-300"></i>
                </button>
                <div class="faq-content hidden px-6 pb-5">
                    <p class="text-slate-400">The actual installation takes 1-2 days. However, the full process from signing to activation typically takes 4-8 weeks due to permits, inspections, and utility approval. We handle all the paperwork and keep you updated every step of the way.</p>
                </div>
            </div>

            <!-- FAQ Item 3 -->
            <div class="faq-item rounded-xl bg-solar-900 border border-white/10 overflow-hidden">
                <button class="faq-toggle w-full px-6 py-5 flex items-center justify-between text-left" onclick="toggleFaq(this)">
                    <span class="font-semibold text-white text-lg">What about the 30% federal tax credit?</span>
                    <i data-lucide="plus" class="w-5 h-5 text-amber-400 faq-icon transition-transform duration-300"></i>
                </button>
                <div class="faq-content hidden px-6 pb-5">
                    <p class="text-slate-400">The federal government offers a 30% tax credit on the total cost of your solar system. For a $20,000 system, that's $6,000 back on your taxes. This credit is set to decrease in coming years, so now is the best time to go solar.</p>
                </div>
            </div>

            <!-- FAQ Item 4 -->
            <div class="faq-item rounded-xl bg-solar-900 border border-white/10 overflow-hidden">
                <button class="faq-toggle w-full px-6 py-5 flex items-center justify-between text-left" onclick="toggleFaq(this)">
                    <span class="font-semibold text-white text-lg">Will solar panels damage my roof?</span>
                    <i data-lucide="plus" class="w-5 h-5 text-amber-400 faq-icon transition-transform duration-300"></i>
                </button>
                <div class="faq-content hidden px-6 pb-5">
                    <p class="text-slate-400">No. When installed by professionals (like us), solar panels actually protect the portion of roof they cover. We use industry-leading mounting systems and waterproof sealing. Your roof warranty remains intact, and we provide a 10-year workmanship warranty.</p>
                </div>
            </div>

            <!-- FAQ Item 5 -->
            <div class="faq-item rounded-xl bg-solar-900 border border-white/10 overflow-hidden">
                <button class="faq-toggle w-full px-6 py-5 flex items-center justify-between text-left" onclick="toggleFaq(this)">
                    <span class="font-semibold text-white text-lg">What happens if I sell my home?</span>
                    <i data-lucide="plus" class="w-5 h-5 text-amber-400 faq-icon transition-transform duration-300"></i>
                </button>
                <div class="faq-content hidden px-6 pb-5">
                    <p class="text-slate-400">Solar panels increase your home's value by an average of 4.1%. Most buyers see solar as a major selling point since they'll inherit lower electric bills. The system is fully transferable, and we can help explain the benefits to potential buyers.</p>
                </div>
            </div>
        </div>
    </div>
</section>

<script>
// FAQ Accordion
function toggleFaq(button) {
    const item = button.closest('.faq-item');
    const content = item.querySelector('.faq-content');
    const icon = item.querySelector('.faq-icon');
    const isOpen = !content.classList.contains('hidden');

    // Close all other FAQs
    document.querySelectorAll('.faq-content').forEach(c => {
        if (c !== content) {
            c.classList.add('hidden');
            c.style.maxHeight = null;
        }
    });
    document.querySelectorAll('.faq-icon').forEach(i => {
        if (i !== icon) {
            i.style.transform = 'rotate(0deg)';
        }
    });

    // Toggle current
    if (isOpen) {
        content.classList.add('hidden');
        icon.style.transform = 'rotate(0deg)';
    } else {
        content.classList.remove('hidden');
        icon.style.transform = 'rotate(45deg)';
    }
}
</script>
```

- [ ] **Step 2: Verify FAQ accordion works**
- [ ] **Step 3: Commit**

---

## Chunk 5: Energy Calculator Popup

### Task 5.1: Build calculator modal structure

**Files:**
- Modify: `templates/solar-pro-elite/index.html`

- [ ] **Step 1: Add calculator modal HTML**

```html
<!-- Calculator Modal -->
<div id="calculator-modal" class="fixed inset-0 z-50 hidden">
    <!-- Backdrop -->
    <div class="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300" onclick="closeCalculator()"></div>

    <!-- Modal Content -->
    <div class="absolute inset-y-0 right-0 w-full max-w-2xl bg-solar-900 shadow-2xl transform translate-x-full transition-transform duration-500 ease-out" id="calculator-panel">
        <div class="h-full overflow-y-auto">
            <!-- Header -->
            <div class="sticky top-0 z-10 bg-solar-900 border-b border-white/10 px-8 py-6 flex items-center justify-between">
                <div>
                    <h2 class="font-display text-2xl font-bold text-white">Solar Savings Calculator</h2>
                    <p class="text-slate-400">See how much you could save</p>
                </div>
                <button onclick="closeCalculator()" class="p-2 rounded-lg hover:bg-white/10 transition-colors">
                    <i data-lucide="x" class="w-6 h-6 text-slate-400"></i>
                </button>
            </div>

            <!-- Form -->
            <div class="p-8 space-y-8">
                <!-- Monthly Bill Slider -->
                <div>
                    <label class="block text-sm font-medium text-slate-300 mb-3">
                        Monthly Electric Bill: <span class="text-amber-400 font-bold text-lg" id="bill-display">$200</span>
                    </label>
                    <input type="range" min="50" max="500" value="200" step="10"
                           class="w-full h-2 bg-solar-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                           id="bill-slider" oninput="updateCalculator()">
                    <div class="flex justify-between text-xs text-slate-500 mt-2">
                        <span>$50</span>
                        <span>$500+</span>
                    </div>
                </div>

                <!-- Home Size -->
                <div>
                    <label class="block text-sm font-medium text-slate-300 mb-3">Home Size (sq ft)</label>
                    <select id="home-size" onchange="updateCalculator()"
                            class="w-full px-4 py-3 rounded-xl bg-solar-800 border border-white/10 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all">
                        <option value="1500">Under 1,500 sq ft</option>
                        <option value="2000" selected>1,500 - 2,500 sq ft</option>
                        <option value="3000">2,500 - 3,500 sq ft</option>
                        <option value="4000">Over 3,500 sq ft</option>
                    </select>
                </div>

                <!-- Roof Type -->
                <div>
                    <label class="block text-sm font-medium text-slate-300 mb-3">Roof Type</label>
                    <div class="grid grid-cols-2 gap-3">
                        <label class="cursor-pointer">
                            <input type="radio" name="roof-type" value="shingle" checked
                                   class="hidden peer" onchange="updateCalculator()">
                            <div class="px-4 py-3 rounded-xl bg-solar-800 border border-white/10 text-center peer-checked:border-amber-500 peer-checked:bg-amber-500/10 transition-all">
                                <i data-lucide="home" class="w-5 h-5 mx-auto mb-1 text-slate-400 peer-checked:text-amber-400"></i>
                                <span class="text-sm text-slate-300 peer-checked:text-white">Shingle</span>
                            </div>
                        </label>
                        <label class="cursor-pointer">
                            <input type="radio" name="roof-type" value="tile"
                                   class="hidden peer" onchange="updateCalculator()">
                            <div class="px-4 py-3 rounded-xl bg-solar-800 border border-white/10 text-center peer-checked:border-amber-500 peer-checked:bg-amber-500/10 transition-all">
                                <i data-lucide="layers" class="w-5 h-5 mx-auto mb-1 text-slate-400 peer-checked:text-amber-400"></i>
                                <span class="text-sm text-slate-300 peer-checked:text-white">Tile</span>
                            </div>
                        </label>
                        <label class="cursor-pointer">
                            <input type="radio" name="roof-type" value="metal"
                                   class="hidden peer" onchange="updateCalculator()">
                            <div class="px-4 py-3 rounded-xl bg-solar-800 border border-white/10 text-center peer-checked:border-amber-500 peer-checked:bg-amber-500/10 transition-all">
                                <i data-lucide="shield" class="w-5 h-5 mx-auto mb-1 text-slate-400 peer-checked:text-amber-400"></i>
                                <span class="text-sm text-slate-300 peer-checked:text-white">Metal</span>
                            </div>
                        </label>
                        <label class="cursor-pointer">
                            <input type="radio" name="roof-type" value="flat"
                                   class="hidden peer" onchange="updateCalculator()">
                            <div class="px-4 py-3 rounded-xl bg-solar-800 border border-white/10 text-center peer-checked:border-amber-500 peer-checked:bg-amber-500/10 transition-all">
                                <i data-lucide="square" class="w-5 h-5 mx-auto mb-1 text-slate-400 peer-checked:text-amber-400"></i>
                                <span class="text-sm text-slate-300 peer-checked:text-white">Flat</span>
                            </div>
                        </label>
                    </div>
                </div>

                <!-- Results Panel -->
                <div class="p-6 rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20">
                    <h3 class="font-display text-xl font-bold text-white mb-4">Your Estimated Savings</h3>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <p class="text-sm text-slate-400">Monthly Savings</p>
                            <p class="text-3xl font-bold text-green-400" id="monthly-savings">$140</p>
                        </div>
                        <div>
                            <p class="text-sm text-slate-400">Annual Savings</p>
                            <p class="text-3xl font-bold text-green-400" id="annual-savings">$1,680</p>
                        </div>
                        <div>
                            <p class="text-sm text-slate-400">25-Year Savings</p>
                            <p class="text-3xl font-bold text-green-400" id="lifetime-savings">$42,000</p>
                        </div>
                        <div>
                            <p class="text-sm text-slate-400">System Size</p>
                            <p class="text-3xl font-bold text-white" id="system-size">6.5 kW</p>
                        </div>
                    </div>
                    <div class="mt-4 pt-4 border-t border-white/10">
                        <div class="flex items-center justify-between">
                            <span class="text-slate-400">Payback Period</span>
                            <span class="text-xl font-bold text-amber-400" id="payback-period">6.2 years</span>
                        </div>
                    </div>
                </div>

                <!-- Lead Form -->
                <div class="space-y-4">
                    <h3 class="font-display text-xl font-bold text-white">Get Your Free Quote</h3>
                    <div class="grid grid-cols-2 gap-4">
                        <input type="text" placeholder="First Name" required
                               class="w-full px-4 py-3 rounded-xl bg-solar-800 border border-white/10 text-white placeholder-slate-500 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all">
                        <input type="text" placeholder="Last Name" required
                               class="w-full px-4 py-3 rounded-xl bg-solar-800 border border-white/10 text-white placeholder-slate-500 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all">
                    </div>
                    <input type="email" placeholder="Email Address" required
                           class="w-full px-4 py-3 rounded-xl bg-solar-800 border border-white/10 text-white placeholder-slate-500 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all">
                    <input type="tel" placeholder="Phone Number" required
                           class="w-full px-4 py-3 rounded-xl bg-solar-800 border border-white/10 text-white placeholder-slate-500 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all">
                    <input type="text" placeholder="Street Address" required
                           class="w-full px-4 py-3 rounded-xl bg-solar-800 border border-white/10 text-white placeholder-slate-500 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all">

                    <button type="submit"
                            class="w-full py-4 rounded-xl text-lg font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 transition-all duration-300 shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2">
                        <i data-lucide="send" class="w-5 h-5"></i>
                        Get My Free Quote
                    </button>

                    <p class="text-center text-sm text-slate-500">
                        By submitting, you agree to be contacted about solar solutions.
                    </p>
                </div>
            </div>
        </div>
    </div>
</div>

<script>
// Calculator Functions
function openCalculator() {
    const modal = document.getElementById('calculator-modal');
    const panel = document.getElementById('calculator-panel');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    // Animate in
    setTimeout(() => {
        panel.classList.remove('translate-x-full');
    }, 10);
}

function closeCalculator() {
    const modal = document.getElementById('calculator-modal');
    const panel = document.getElementById('calculator-panel');

    panel.classList.add('translate-x-full');

    setTimeout(() => {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

function updateCalculator() {
    const bill = parseInt(document.getElementById('bill-slider').value);
    const homeSize = parseInt(document.getElementById('home-size').value);
    const roofType = document.querySelector('input[name="roof-type"]:checked').value;

    // Calculate savings (simplified formula)
    const monthlySavings = Math.round(bill * 0.7);
    const annualSavings = monthlySavings * 12;
    const lifetimeSavings = annualSavings * 25;
    const systemSize = Math.round((homeSize / 400) * 10) / 10;
    const paybackPeriod = Math.round((systemSize * 1000) / annualSavings * 10) / 10;

    // Update display
    document.getElementById('bill-display').textContent = '$' + bill;
    document.getElementById('monthly-savings').textContent = '$' + monthlySavings;
    document.getElementById('annual-savings').textContent = '$' + annualSavings.toLocaleString();
    document.getElementById('lifetime-savings').textContent = '$' + lifetimeSavings.toLocaleString();
    document.getElementById('system-size').textContent = systemSize + ' kW';
    document.getElementById('payback-period').textContent = paybackPeriod + ' years';
}

// Initialize
updateCalculator();
</script>
```

- [ ] **Step 2: Add custom range slider CSS**

```css
/* Add to <style> section */
input[type="range"]::-webkit-slider-thumb {
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: linear-gradient(135deg, #F59E0B, #F97316);
    cursor: pointer;
    box-shadow: 0 2px 10px rgba(249, 115, 22, 0.4);
}

input[type="range"]::-moz-range-thumb {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: linear-gradient(135deg, #F59E0B, #F97316);
    cursor: pointer;
    border: none;
    box-shadow: 0 2px 10px rgba(249, 115, 22, 0.4);
}
```

- [ ] **Step 3: Test calculator opens and calculates correctly**
- [ ] **Step 4: Commit**

---

## Chunk 6: Footer & Sticky CTA

### Task 6.1: Build footer section

**Files:**
- Modify: `templates/solar-pro-elite/index.html`

- [ ] **Step 1: Add footer HTML**

```html
<!-- Footer -->
<footer class="bg-solar-900 border-t border-white/10 py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-4 gap-12 mb-12">
            <!-- Company Info -->
            <div class="md:col-span-2">
                <h3 class="font-display text-2xl font-bold text-white mb-4">{{business_name}}</h3>
                <p class="text-slate-400 mb-6 max-w-md">Helping {{city}} homeowners save money and go green since {{year_established}}. Licensed, insured, and trusted by {{reviews_count}} happy customers.</p>
                <div class="flex items-center gap-4">
                    <a href="#" class="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                        <i data-lucide="facebook" class="w-5 h-5 text-slate-400"></i>
                    </a>
                    <a href="#" class="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                        <i data-lucide="instagram" class="w-5 h-5 text-slate-400"></i>
                    </a>
                    <a href="#" class="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                        <i data-lucide="linkedin" class="w-5 h-5 text-slate-400"></i>
                    </a>
                </div>
            </div>

            <!-- Contact -->
            <div>
                <h4 class="text-white font-semibold mb-4">Contact</h4>
                <ul class="space-y-3 text-slate-400">
                    <li class="flex items-center gap-2">
                        <i data-lucide="phone" class="w-4 h-4 text-amber-400"></i>
                        {{phone}}
                    </li>
                    <li class="flex items-center gap-2">
                        <i data-lucide="map-pin" class="w-4 h-4 text-amber-400"></i>
                        {{city}}, {{state}}
                    </li>
                    <li class="flex items-center gap-2">
                        <i data-lucide="clock" class="w-4 h-4 text-amber-400"></i>
                        Mon-Fri: 8am - 6pm
                    </li>
                </ul>
            </div>

            <!-- Services -->
            <div>
                <h4 class="text-white font-semibold mb-4">Services</h4>
                <ul class="space-y-3 text-slate-400">
                    <li>Residential Solar</li>
                    <li>Commercial Solar</li>
                    <li>Battery Storage</li>
                    <li>Solar Maintenance</li>
                </ul>
            </div>
        </div>

        <div class="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p class="text-slate-500 text-sm">&copy; {{year}} {{business_name}}. All rights reserved.</p>
            <div class="flex items-center gap-6 text-sm text-slate-500">
                <a href="#" class="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" class="hover:text-white transition-colors">Terms of Service</a>
            </div>
        </div>
    </div>
</footer>
```

- [ ] **Step 2: Verify footer renders**
- [ ] **Step 3: Commit**

---

### Task 6.2: Build sticky CTA bar

**Files:**
- Modify: `templates/solar-pro-elite/index.html`

- [ ] **Step 1: Add sticky CTA bar HTML and JavaScript**

```html
<!-- Sticky CTA Bar -->
<div id="sticky-cta" class="fixed bottom-0 left-0 right-0 z-40 bg-solar-900/95 backdrop-blur-md border-t border-white/10 transform translate-y-full transition-transform duration-500">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center justify-between gap-4">
            <div class="hidden sm:block">
                <p class="text-white font-semibold">Ready to start saving?</p>
                <p class="text-sm text-slate-400">Join {{reviews_count}} homeowners who've made the switch</p>
            </div>
            <div class="flex items-center gap-4 flex-1 sm:flex-none">
                <span class="text-slate-400 text-sm hidden md:block">Free consultation</span>
                <button onclick="openCalculator()"
                        class="flex-1 sm:flex-none px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 transition-all shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2">
                    Get Free Quote
                    <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </button>
            </div>
        </div>
    </div>
</div>

<script>
// Sticky CTA visibility on scroll
let lastScrollY = window.scrollY;
let ticking = false;

function updateStickyCTA() {
    const cta = document.getElementById('sticky-cta');
    const currentScrollY = window.scrollY;

    // Show when scrolling up after scrolling down past hero
    if (currentScrollY > window.innerHeight * 0.5 && currentScrollY < lastScrollY) {
        cta.classList.remove('translate-y-full');
    } else {
        cta.classList.add('translate-y-full');
    }

    lastScrollY = currentScrollY;
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateStickyCTA);
        ticking = true;
    }
});
</script>
```

- [ ] **Step 2: Test sticky CTA appears on scroll**
- [ ] **Step 3: Final commit**

---

## Chunk 7: Scroll Animations & Polish

### Task 7.1: Add scroll-triggered animations

**Files:**
- Modify: `templates/solar-pro-elite/index.html`

- [ ] **Step 1: Add Intersection Observer for scroll animations**

```html
<script>
// Scroll-triggered animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements with scroll-animate class
document.querySelectorAll('.scroll-animate').forEach(el => {
    observer.observe(el);
});

// Add scroll-animate class to sections
const sections = document.querySelectorAll('section');
sections.forEach((section, index) => {
    section.classList.add('scroll-animate');
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = `opacity 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.05}s, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.05}s`;
});

// Trigger animation
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);
</script>
```

- [ ] **Step 2: Test scroll animations work**
- [ ] **Step 3: Commit**

---

### Task 7.2: Final testing and integration

**Files:**
- Modify: `generator.mjs` (add new template path)

- [ ] **Step 1: Update generator.mjs to support new template**

Modify the template path in generator.mjs:
```javascript
const templatePath = path.join(__dirname, 'templates', 'solar-pro-elite', 'index.html');
```

- [ ] **Step 2: Run generator to test full pipeline**

```bash
node generator.mjs --clean
```

- [ ] **Step 3: Test in browser**

```bash
node serve.mjs
```

Navigate to http://localhost:3000 and verify:
- [ ] Trust bar renders with personalization
- [ ] Hero animations work
- [ ] Calculator opens and calculates
- [ ] FAQ accordion works
- [ ] Scroll animations trigger
- [ ] Sticky CTA appears
- [ ] Mobile responsive

- [ ] **Step 4: Final commit**

```bash
git add .
git commit -m "feat: Solar Pro Elite template v2 with calculator and animations"
```

---

## Post-Implementation Notes

### Testing Checklist
- [ ] All sections render correctly
- [ ] Calculator popup works
- [ ] Animations trigger on scroll
- [ ] FAQ accordion opens/closes
- [ ] Sticky CTA appears on scroll
- [ ] Mobile responsive (test 320px, 768px, 1024px, 1440px)
- [ ] Form validation works
- [ ] Personalization variables replaced correctly

### Future Enhancements
- [ ] Google Maps scraper for real reviews
- [ ] Website importer for existing sites
- [ ] A/B testing framework
- [ ] Analytics integration
- [ ] Multi-language support

### Performance Targets
- [ ] First Contentful Paint < 1.5s
- [ ] Largest Contentful Paint < 2.5s
- [ ] Cumulative Layout Shift < 0.1
