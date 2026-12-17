# TimeVault Token (TVT) — Project Blueprint

A responsive Next.js presentation of the TVT design-stage proposal: portable proof of skill, human-centred work validation, reputation and service settlement. The website is a reference design, not a live network, deployed token, operating marketplace or launch-readiness claim.

## Explore the project

- `/` — project overview and architecture
- `/whitepaper` — product thesis, Work Validation System, Skills Passport, use cases, architecture, governance, adoption and safeguards
- `/tokenomics` — token supply, allocations, vesting, incentives, work valuation, utility and governance
- `/mathematical-appendix` — model inputs and formulas, source scenario endpoints, and a separate translation to the selected TVT baseline

All project-guide calls to action use internal web pages. The source PDFs are retained under `documents/` for internal reference and are not served as public downloads.

## Run locally

Requirements: Node.js 20.19 or later and npm 9 or later.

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
  globals.css                     Design tokens, responsive foundations and accessibility states
  layout.tsx                      Global metadata and root layout
  page.tsx                        Project overview
  whitepaper/page.tsx             Product and architecture guide
  tokenomics/page.tsx             Token design and economics guide
  mathematical-appendix/page.tsx  Assumptions, equations and scenarios
components/
  Nav.tsx                         Responsive section and guide navigation
  Footer.tsx                      Guide links and design-stage disclosure
  LongformLayout.tsx              Shared article shell and table of contents
  LongformContent.module.css      Longform tables, cards, formulas and charts
  LongformLayout.module.css       Longform navigation and responsive layout
  sections/                       Overview, architecture, validation and guide cards
  ui/TVTLogo.tsx                  Uses the supplied TimeVault Token artwork
lib/
  data.ts                         Selected reference-design baseline and overview content
  model.ts                        Mathematical assumptions and source scenario endpoints
documents/                        Internal reference copies of the supplied PDFs
logo/                             Supplied original logo artwork
public/
  tvt-logo.webp                   Optimized supplied logo used by the website
  apple-touch-icon.png            Browser icon
```

## Selected reference-design baseline

The public guides use one coherent TVT design baseline:

- Maximum supply of **1,000,000,000 TVT**, with **150,000,000 TVT** initial circulation and eight decimal places.
- Five allocations: **40% Community & Skill-to-Earn**, **20% Staking & network incentives**, **15% Treasury & ecosystem growth**, **15% Team & founders**, and **10% Strategic partners & advisors**.
- The full maximum supply is allocated at genesis. Work and staking rewards are transfers from capped pools; no additional tokens are minted after genesis.
- One ERC-20 token on an Ethereum-compatible Layer 2 is the canonical settlement design. Additional chains are not part of the base product.
- Two percent of protocol fees are burned. Staking rewards depend on participation and the published pool budget; no fixed APY is promised.
- Work-valuation factors are illustrative discussion aids. The parties agree the scope, acceptance criteria and payment for each task.

The mathematical appendix supplied with the project uses a 100M TVT starting value. Its ten-year endpoints are presented separately from the selected 150M initial-circulation baseline. The model guide labels its translation of those endpoint changes into capped-pool releases as a derived illustration, not a reproduced or validated forecast.

## Source material and presentation principles

The source documents reviewed for the guides are **TVT Whitepaper V2**, **Tokenomic Overview**, and **TVT Mathematical Appendix**. The web edition selects the baseline above and frames technical components, use cases, roadmap horizons and governance as design-stage proposals. It does not present proposed features, adoption, performance, audits, legal status, returns or partnerships as achieved facts.

The separate *Real-Time Alignment of Global Cognition* document in `documents/` is outside the TVT project scope.

## Implementation notes

- Next.js App Router, React, TypeScript and CSS Modules.
- No external font or UI library dependency; the interface uses system font stacks.
- The supplied logo in `logo/` is cut out to remove its ivory backdrop and published as an alpha-transparent WebP at `public/tvt-logo.webp`; `public/apple-touch-icon.png` uses the same transparent mark.
- Source PDFs under `documents/` are not included in the public website assets.
