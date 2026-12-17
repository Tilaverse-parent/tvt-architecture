# TimeVault Token (TVT) — Architecture Note

A responsive Next.js presentation of the design-stage TVT proposal: portable proof of skill, work validation, reputation and service settlement. The page is intentionally explicit about what is proposed, what is only a target, and where the source documents disagree.

## Run locally

- Node.js 20.19 or later
- npm 9 or later

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

```bash
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run build      # Production build
npm run start      # Serve the production build
```

## Project map

```text
app/
  globals.css       Design tokens, responsive foundations and accessibility states
  layout.tsx        Metadata and root layout
  page.tsx          Presentation sequence
components/
  Hero.tsx          Branded introduction and draft parameters
  Nav.tsx           Responsive, accessible section navigation
  Footer.tsx        Disclosure and navigation
  sections/         Thesis, architecture, validation, economics, roadmap and sources
  ui/TVTLogo.tsx    Uses the supplied TimeVault Token artwork
lib/data.ts         Presentation copy and source-attributed design data
public/
  tvt-logo.webp     Optimized version of the supplied logo
  resources/        Reviewed TVT PDFs linked from the source library
```

## Source review and editorial decisions

The presentation uses three TVT source documents, all dated September 2025: **TVT Whitepaper V2**, **Tokenomic Overview**, and **TVT Mathematical Appendix**. The site links to each PDF in its Source Library.

The material is not a single, implementation-ready specification. In particular:

- Whitepaper V2 proposes a 1 billion TVT maximum supply, 15% initial circulation and a 40 / 20 / 15 / 15 / 10 allocation. The Tokenomic Overview proposes a different 40 / 20 / 20 / 15 / 5 allocation, including a separate investor bucket.
- The whitepaper describes a dedicated DPoS/BFT Layer-1, while the Tokenomic Overview specifies ERC-20 with Layer-2 and cross-chain integrations. The network choice is unresolved.
- The mathematical appendix starts from 100 million TVT but shows an end-supply table near 1 billion. Its price proxy is not a market-price forecast.
- The source pack does not establish operating revenue, valuation, signed partnerships, deployed contracts, audit completion or regulatory approval, and it does not provide verifiable citations for its market-size claims. Accordingly, these are not presented as achieved facts or forecasts.
- The “Real-Time Alignment of Global Cognition” PDF describes a separate project concept. It is not treated as a TVT requirement or merged into this presentation.

These conflicts are surfaced in the Token Design and Source Library sections rather than silently resolved. The presentation is informational only and is not investment, financial or legal advice.

## Implementation notes

- Next.js App Router, React, TypeScript and CSS Modules.
- No external font or UI library dependency; the layout uses system font stacks.
- The supplied logo artwork is displayed as a circular medallion to preserve its original gold-on-ivory treatment on the dark interface.
- The linked PDFs are source copies for convenience; the originals remain in `documents/`.
