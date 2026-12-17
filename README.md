# TimeVault Token (TVT) — Architecture Note

A responsive Next.js presentation of the design-stage TVT proposal: portable proof of skill, work validation, reputation and service settlement. The page distinguishes source statements from recommendations, targets and unverified status. It is not a live-network or launch-readiness claim.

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
  sections/         Thesis, architecture, validation, economics, roadmap, decisions and sources
  ui/TVTLogo.tsx    Uses the supplied TimeVault Token artwork
lib/data.ts         Presentation copy, source-attributed data and decision register
public/
  tvt-logo.webp     Optimized version of the supplied logo
  resources/        Reviewed TVT PDFs linked from the source library
```

## Source review and corrections

The presentation uses three TVT source documents dated September 2025: **TVT Whitepaper V2**, **Tokenomic Overview**, and **TVT Mathematical Appendix**. The site links to each PDF in its Source Library.

The source set is not one implementation-ready specification. The presentation retains and labels the differences rather than silently treating a draft as approved:

- Whitepaper V2 proposes a 1 billion TVT maximum supply and 15% initial circulation. If both use the same basis, that is 150 million TVT at launch. Its allocation is 40 / 20 / 15 / 15 / 10. The Tokenomic Overview instead proposes 40 / 20 / 20 / 15 / 5, with different investor, advisor, treasury and team buckets.
- Whitepaper V2 describes a dedicated DPoS/BFT Layer 1; the Tokenomic Overview specifies ERC-20 with Layer-2 and cross-chain integrations. The recommended MVP direction in the presentation—one established EVM Layer 2 with no custom chain or bridges—is a proposal, not an approved architecture.
- The Mathematical Appendix starts with `S0 = 100,000,000 TVT`. Its 10-year supply outputs are approximately 100.19M, 100.53M and 101.75M TVT—not near 1 billion. The earlier presentation wording that described the appendix table as “near 1B” was inaccurate and has been corrected. The appendix baseline still needs reconciliation with Whitepaper V2’s 1B cap and 15% launch-circulation proposal.
- Appendix inputs include 4 transactions per user per month, 0.5 TVT average transaction value, 0.0005 TVT issuance per active user/month, a 0.02 fee-burn rate and a 0.3 staking fraction. The appendix price proxy is a model output, not an observed or forecast market price. The Tokenomic Overview’s APY ranges have no supporting risk, reserve or reward-pool model in the supplied pack.
- The documents do not establish verifiable market sizing, signed partnerships, customer demand, operating revenue, deployed contracts, completed audits or regulatory approval. Performance, roadmap, yield and compliance statements are presented as proposals or targets, not achieved facts.
- The “Real-Time Alignment of Global Cognition” PDF describes a separate project and is intentionally excluded from TVT scope.

## Recommended resolutions

The site includes a decision register with the evidence required to close each item. Its defaults are **recommendations for owner review, not approved company decisions**:

- Treat Whitepaper V2’s 1B cap and 15% initial circulation as a planning baseline only; if retained, distribute rewards from pre-minted allocations and do not mint above the cap. Rebuild the appendix from the agreed launch supply, or clearly explain its 100M example.
- Approve one allocation and vesting schedule; do not merge the two drafts without an explicit decision.
- For an MVP, consider one established EVM Layer 2 and an ERC-20 token; defer custom-chain and bridge work until workload data and security review justify it. Benchmark actual cost, latency, finality and sustained throughput before publishing performance claims.
- Keep APY and price forecasts out of public claims. Define fee, issuance, burn, treasury and staking rules in one reproducible, stress-tested model.
- Pilot one lower-regulatory-risk use case with clear task criteria, agreed payment, human appeal, consent and off-chain personal/work evidence. Measure customer demand and unit economics before claiming a flywheel or market opportunity.
- Define governance, legal scope and security controls before deployment. Update the roadmap only from dated evidence and publish one owner-approved, versioned specification as the source of truth.

These recommendations do not substitute for project-owner decisions, current pilot data, legal advice, independent audits or engineering approval. Where that evidence was not supplied, the presentation marks the item open instead of claiming it is resolved.

## Implementation notes

- Next.js App Router, React, TypeScript and CSS Modules.
- No external font or UI library dependency; the layout uses system font stacks.
- The supplied logo artwork is displayed as a circular medallion to preserve its original gold-on-ivory treatment on the dark interface.
- The linked PDFs are source copies for convenience; the originals remain in `documents/`.
