# TVT Architecture — The $10B Human Capital Protocol

A production-grade Next.js 14 web application for the **TimeVault Token (TVT) Architecture Blueprint** — a comprehensive system design for a $10B AI-powered human capital economy.

---

## 🚀 Live Demo

> After deploying, your URL will appear here:
> `https://tvt-architecture.vercel.app`

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Local Development](#local-development)
5. [Deploy to Vercel](#deploy-to-vercel)
6. [Environment Variables](#environment-variables)
7. [Customization Guide](#customization-guide)
8. [Performance & SEO](#performance--seo)
9. [Troubleshooting](#troubleshooting)

---

## Project Overview

This application presents the complete TVT Architecture across 8 detailed sections:

| Section | Content |
|---------|---------|
| **01 — Thesis** | The $10B category thesis, Bitcoin/Ethereum/TVT comparison, valuation bridge |
| **02 — Architecture** | Interactive 5-layer system stack with expandable technical components |
| **03 — AI Engines** | Tabbed explorer for all 7 proprietary AI engines with full technical specs |
| **04 — Data Flywheel** | Step-by-step flywheel visualization with live scale metrics |
| **05 — Tokenomics** | Token distribution, supply mechanics, and economic formulas |
| **06 — Revenue** | 8 revenue streams with market sizes, take rates, and ARR projections |
| **07 — Roadmap** | 4-phase execution roadmap (2025–2030+) |
| **08 — Compliance** | Global regulatory framework across 6 jurisdictions |

**Key features:**
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Scroll-triggered animations
- ✅ Interactive architecture explorer (click-to-expand layers)
- ✅ Tabbed AI engine deep-dive
- ✅ Sticky navigation with active section tracking
- ✅ TVT symbol SVG with gold gradient + glow effects
- ✅ Dark luxury aesthetic with gold accent system
- ✅ Optimized for Vercel deployment (edge network, CDN)
- ✅ Full TypeScript, ESLint-clean

---

## Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Next.js** | 14.2.5 | React framework (App Router) |
| **React** | 18.3 | UI library |
| **TypeScript** | 5.5 | Type safety |
| **CSS Modules** | Built-in | Scoped component styles |
| **Google Fonts** | — | Syne, Space Mono, DM Sans |
| **Vercel** | — | Deployment platform |

No external UI libraries. No heavy dependencies. Zero runtime JavaScript dependencies beyond React/Next.js.

---

## Project Structure

```
tvt-architecture/
├── app/
│   ├── globals.css          # Design tokens, base styles, animations
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page (assembles all sections)
│
├── components/
│   ├── ui/
│   │   └── TVTSymbol.tsx    # Reusable TVT logo SVG component
│   ├── sections/
│   │   ├── SectionHeader.tsx / .module.css
│   │   ├── SectionThesis.tsx / .module.css
│   │   ├── SectionArchitecture.tsx / .module.css
│   │   ├── SectionAI.tsx / .module.css
│   │   ├── SectionFlywheel.tsx / .module.css
│   │   ├── SectionTokenomics.tsx / .module.css
│   │   ├── SectionRevenue.tsx / .module.css
│   │   └── SectionRoadmap.tsx / .module.css
│   ├── Hero.tsx / .module.css
│   ├── Nav.tsx / .module.css
│   └── Footer.tsx / .module.css
│
├── lib/
│   ├── data.ts              # All content data (edit here to update copy)
│   └── useInView.ts         # Intersection Observer hook for animations
│
├── public/                  # Static assets (favicon, OG image)
├── vercel.json              # Vercel deployment config + security headers
├── next.config.ts           # Next.js config
├── tsconfig.json            # TypeScript config
├── package.json
└── README.md
```

---

## Local Development

### Prerequisites

- **Node.js** ≥ 18.17.0 ([Download](https://nodejs.org))
- **npm** ≥ 9.0 (comes with Node.js)
- **Git** ([Download](https://git-scm.com))

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/tvt-architecture.git
cd tvt-architecture

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# → http://localhost:3000
```

The dev server supports:
- ⚡ Hot module replacement (HMR)
- 🔍 TypeScript error overlay
- 📱 Responsive DevTools

### Other commands

```bash
npm run build    # Production build (checks for errors)
npm run start    # Start production server locally
npm run lint     # Run ESLint
```

---

## Deploy to Vercel

Vercel is the recommended platform — it's built by the Next.js team and offers zero-configuration deployment with global CDN, edge functions, and automatic HTTPS.

---

### Method A — Vercel Dashboard (Recommended for first deploy)

#### Step 1 — Push to GitHub

```bash
# Initialize git repository
cd tvt-architecture
git init
git add .
git commit -m "feat: initial TVT architecture app"

# Create a new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/tvt-architecture.git
git branch -M main
git push -u origin main
```

#### Step 2 — Connect to Vercel

1. Go to **[vercel.com](https://vercel.com)** and sign in (or create a free account)
2. Click **"Add New Project"**
3. Click **"Import Git Repository"**
4. Select your `tvt-architecture` repository
5. Vercel auto-detects Next.js — **no configuration needed**
6. Click **"Deploy"**

#### Step 3 — Wait ~60 seconds

Vercel will:
- Install dependencies
- Run `next build`
- Deploy to global edge network
- Provide your live URL: `https://tvt-architecture-[hash].vercel.app`

#### Step 4 — Custom domain (optional)

1. In Vercel dashboard → your project → **"Settings"** → **"Domains"**
2. Add your domain (e.g., `tvt.tilaverse.com`)
3. Follow DNS configuration instructions
4. HTTPS is automatic

---

### Method B — Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy from project directory
cd tvt-architecture
vercel

# Follow the prompts:
# ? Set up and deploy? → Y
# ? Which scope? → your account
# ? Link to existing project? → N
# ? Project name → tvt-architecture
# ? In which directory is your code? → ./
# ? Want to override settings? → N

# Your deployment URL will appear when done

# Deploy to production
vercel --prod
```

---

### Method C — GitHub Auto-Deploy

Once connected to Vercel:
- Every push to `main` → automatic production deployment
- Every pull request → preview deployment with unique URL
- Zero manual steps needed after initial setup

---

## Environment Variables

This project requires **no environment variables** for the base deployment.

If you add server-side features (API routes, CMS, analytics), create a `.env.local` file:

```bash
# .env.local (never commit this file)
NEXT_PUBLIC_SITE_URL=https://tvt-architecture.vercel.app

# Example future additions:
# DATABASE_URL=postgresql://...
# ANALYTICS_ID=UA-XXXXXXXX
```

Add environment variables to Vercel:
1. Vercel Dashboard → Project → **Settings** → **Environment Variables**
2. Add key/value pairs
3. Redeploy

---

## Customization Guide

### Updating Content

All content lives in **`lib/data.ts`** — no code changes needed:

```typescript
// Update hero stats
export const HERO = {
  stats: [
    { value: '$10B+', label: 'Target Valuation' },
    // Add/modify stats here
  ]
}

// Update AI engines
export const AI_ENGINES = [
  {
    num: 'ENGINE — 01',
    title: 'Your Engine Name',
    accent: '#D4A843',       // Color accent
    desc: 'Full description...',
    tags: ['Tag 1', 'Tag 2'],
  }
]
```

### Updating Design Tokens

Edit CSS variables in **`app/globals.css`**:

```css
:root {
  --gold: #D4A843;          /* Primary accent color */
  --gold-light: #F5C96A;    /* Lighter gold for headings */
  --bg: #060809;            /* Main background */
  --bg2: #0B0E14;           /* Alternate section background */
  --font-display: 'Syne', sans-serif;   /* Heading font */
  --font-body: 'DM Sans', sans-serif;   /* Body font */
  --font-mono: 'Space Mono', monospace; /* Code/label font */
}
```

### Adding a New Section

1. Create `components/sections/SectionNew.tsx`
2. Create `components/sections/SectionNew.module.css`
3. Add content to `lib/data.ts`
4. Import and add to `app/page.tsx`

### Updating the TVT Symbol

The SVG logo is in `components/ui/TVTSymbol.tsx`. Modify the `<path>` and `<rect>` elements to match your official logo geometry. The gradient IDs are generated dynamically to avoid conflicts.

---

## Performance & SEO

### Lighthouse scores (target)
- **Performance**: 95+
- **Accessibility**: 90+
- **Best Practices**: 100
- **SEO**: 100

### Built-in optimizations
- **Next.js Image Optimization** — automatic WebP conversion
- **Font subsetting** — Google Fonts loaded with `display=swap`
- **CSS Modules** — zero-runtime CSS, no style recalculation
- **Static generation** — entire site pre-rendered at build time
- **Compression** — Brotli/gzip via Vercel CDN
- **Security headers** — configured in `vercel.json`

### SEO metadata

Update `app/layout.tsx` to customize:

```typescript
export const metadata: Metadata = {
  title: 'TVT Architecture — The $10B Human Capital Protocol',
  description: 'Your custom description...',
  openGraph: {
    images: [{ url: '/og-image.png' }]  // Add OG image to /public/
  }
}
```

---

## Troubleshooting

### Build fails on Vercel

**Symptom**: Build error mentioning TypeScript or missing modules  
**Fix**: Run `npm run build` locally first to catch errors before deploying

```bash
npm run build
# Fix any TypeScript errors shown
```

---

### Fonts not loading

**Symptom**: Fallback fonts displayed instead of Syne/Space Mono/DM Sans  
**Fix**: Ensure `@import` in `globals.css` is not blocked by CSP headers, or switch to Next.js `next/font`:

```typescript
// Alternative: use next/font in layout.tsx
import { Syne } from 'next/font/google'
const syne = Syne({ subsets: ['latin'], weight: ['400','700','800'] })
```

---

### Animations not triggering

**Symptom**: Sections appear without fade-in animation  
**Fix**: Check that the `IntersectionObserver` threshold is appropriate for your content height. In `lib/useInView.ts`, lower the threshold value:

```typescript
// More forgiving — triggers earlier
export function useInView(threshold = 0.04) {
```

---

### Custom domain not working

**Symptom**: Domain shows Vercel 404 page  
**Fix**: Ensure DNS propagation is complete (can take up to 48 hours). Check records:
- **CNAME**: `www` → `cname.vercel-dns.com`
- **A record**: `@` → `76.76.21.21`

---

### `next.config.ts` not recognized

**Symptom**: Vercel uses default Next.js config  
**Fix**: Rename to `next.config.js` if your Node/Next version doesn't support `.ts` config:

```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = { reactStrictMode: true }
module.exports = nextConfig
```

---

## License

© 2025 Tilaverse Inc. — Confidential  
Architecture Blueprint v1.0

This codebase is proprietary to Tilaverse Inc. Unauthorized reproduction, distribution, or disclosure is prohibited.

---

**Built for the $10B Human Capital Economy**  
*TVT — TimeVault Token · Tilaverse Inc.*
