// TVT presentation content. Keep each statement tied to the reviewed source pack
// and label proposed features, targets, and unresolved parameters explicitly.

export const REVIEWED_ON = '17 December 2026'

export const HERO = {
  eyebrow: 'TIMEVAULT TOKEN · ARCHITECTURE NOTE',
  headline: ['Human skill,', 'made portable.'],
  subheadline:
    'TVT proposes a trust and settlement layer for work: portable skills credentials, human-centred validation, reputation and cross-border exchange—designed to work across platforms and industries.',
  status: 'Design-stage blueprint · Not a live network',
  stats: [
    { value: '1B', label: 'Proposed maximum supply', note: 'Whitepaper V2' },
    { value: '20K+', label: 'Throughput design target', note: 'Not benchmarked' },
    { value: '10⁻⁸', label: 'Proposed unit precision', note: 'Tokenomics Overview' },
    { value: '2', label: 'Allocation drafts', note: 'Not reconciled' },
  ],
}

export const THESIS_PILLARS = [
  {
    num: '01',
    title: 'Credentials stay fragmented',
    desc: 'The source thesis starts with a familiar friction: skills, work samples and qualifications are scattered across platforms and institutions.',
  },
  {
    num: '02',
    title: 'Trust is rebuilt too often',
    desc: 'People and employers repeatedly need to establish whether a contribution is genuine, relevant and completed to an agreed standard.',
  },
  {
    num: '03',
    title: 'Proof and payment rarely travel together',
    desc: 'TVT’s proposal connects a portable record of verified contribution with the contract, reputation and settlement flows around work.',
  },
]

export const ARCH_LAYERS = [
  {
    id: 'settlement',
    num: 'LAYER 01',
    name: 'Settlement foundation',
    color: '#e4b65d',
    badge: 'OPEN DESIGN DECISION',
    desc: 'The sources conflict: Whitepaper V2 proposes a dedicated DPoS/BFT Layer 1, while the Tokenomic Overview specifies ERC-20 with Layer-2 and cross-chain integrations. Recommended MVP direction—not an approved decision: one established EVM Layer 2, with no custom chain or bridges until demand and security evidence justify them.',
    components: [
      { name: 'Token standard', desc: 'Recommended MVP default: ERC-20 on one established EVM Layer 2. This remains subject to engineering and owner sign-off.' },
      { name: 'Scaling path', desc: 'Set a workload-based benchmark for cost, latency, finality and sustained throughput. The 20,000+ TPS figure is an unmeasured source target.' },
      { name: 'Interoperability', desc: 'Defer cross-chain bridges until a real use case, threat model and independent review exist. No deployed bridge evidence was supplied.' },
    ],
  },
  {
    id: 'identity',
    num: 'LAYER 02',
    name: 'Identity & credentials',
    color: '#8b9cf7',
    badge: 'PRIVACY BY DESIGN',
    desc: 'A portable Skills Passport is proposed to help a person prove selected attributes without publishing a complete identity or work history.',
    components: [
      { name: 'Decentralized identity', desc: 'DID-style identifiers are proposed; key recovery, revocation and issuer trust still need to be specified.' },
      { name: 'Credential attestations', desc: 'Institutions, peers or approved providers could issue signed proofs tied to skills and completed work.' },
      { name: 'Selective disclosure', desc: 'Zero-knowledge proofs are a design option in the source documents, not a currently verified implementation.' },
    ],
  },
  {
    id: 'validation',
    num: 'LAYER 03',
    name: 'Work validation & reputation',
    color: '#64d6c2',
    badge: 'TRUST LAYER',
    desc: 'The Work Validation System combines evidence, review and reputation so that a completed contribution can be assessed in context.',
    components: [
      { name: 'Work agreements', desc: 'A clear scope, acceptance criteria and dispute route should exist before a task begins.' },
      { name: 'Human + AI-assisted review', desc: 'The whitepaper proposes peer ratings and AI-assisted verification; automated scoring should not be the only appeal path.' },
      { name: 'Portable reputation', desc: 'Validated outcomes can contribute to a user-controlled record, subject to consent and correction processes.' },
    ],
  },
  {
    id: 'applications',
    num: 'LAYER 04',
    name: 'Applications & integrations',
    color: '#77a7f4',
    badge: 'USE-CASE HYPOTHESES',
    desc: 'The documents explore service exchange in freelancing, education, creative work, healthcare and enterprise. These are proposed use cases—not launched products or confirmed partnerships.',
    components: [
      { name: 'Freelance & gig work', desc: 'Portable proof and contract-based settlement for independent work.' },
      { name: 'Education & credentials', desc: 'Tutoring, learning rewards and portable records of achievement.' },
      { name: 'Creative, health & enterprise', desc: 'Potential integrations that require sector-specific partners, privacy controls and legal review.' },
    ],
  },
  {
    id: 'incentives',
    num: 'LAYER 05',
    name: 'Incentives & governance',
    color: '#dda077',
    badge: 'PARAMETERS TBD',
    desc: 'Skill rewards, staking, fee allocation, burns and community governance are described as economic mechanisms. Their rules and control boundaries are not yet harmonized across the source set.',
    components: [
      { name: 'Work valuation', desc: 'A draft model weights a base rate by skill, reputation and demand; calibration and anti-bias controls are still open.' },
      { name: 'Staking & rewards', desc: 'Validator, delegator and contributor rewards are proposed; no yield should be treated as guaranteed.' },
      { name: 'DAO & treasury', desc: 'A staged governance model is proposed, with treasury safeguards and delegated authority to be defined.' },
    ],
  },
]

export const VALIDATION_STEPS = [
  {
    num: '01',
    title: 'Agree scope, price and evidence',
    desc: 'Worker and client define the task, acceptance criteria, evidence and settlement unit before work begins. Do not derive pay from an uncalibrated score.',
    tag: 'Clear expectations',
  },
  {
    num: '02',
    title: 'Review against published criteria',
    desc: 'Use qualified human review for consequential decisions. AI may assist, but criteria, conflicts, correction and an appeal path must be visible.',
    tag: 'Human recourse',
  },
  {
    num: '03',
    title: 'Issue the minimum useful proof',
    desc: 'Keep raw identity and work evidence off-chain by default. Define issuer trust, consent, expiry, revocation and key recovery before credentials travel.',
    tag: 'Privacy & portability',
  },
  {
    num: '04',
    title: 'Settle and update by consent',
    desc: 'Release payment against the agreed terms. Keep token settlement optional in an early pilot until volatility, cash-out and legal implications are reviewed.',
    tag: 'Consent & recourse',
  },
]

export const FLYWHEEL_STEPS = [
  {
    n: '01',
    title: 'Work creates evidence',
    desc: 'A completed task, credential or service can produce a verifiable record—with the contributor’s permission.',
  },
  {
    n: '02',
    title: 'Evidence builds portable trust',
    desc: 'A Skills Passport can reduce the need to repeat the same proof process with every new counterparty.',
  },
  {
    n: '03',
    title: 'Trust improves discovery',
    desc: 'More relevant proof can help clients, learners and institutions find a better-fit contributor.',
  },
  {
    n: '04',
    title: 'Useful exchange invites more work',
    desc: 'If the experience is valuable and fair, repeat participation can create more opportunities and better feedback.',
  },
]

export const TOKEN_FACTS = [
  {
    value: '1,000,000,000',
    unit: 'TVT proposed maximum supply',
    source: 'Whitepaper V2 · supply plan',
  },
  {
    value: '15%',
    unit: 'proposed initial circulation',
    source: 'Whitepaper V2 · 150M if applied to the 1B cap; not matched to appendix S0',
  },
  {
    value: '0.00000001',
    unit: 'TVT smallest proposed unit',
    source: 'Tokenomic Overview · denomination map',
  },
]

export const TOKEN_ALLOCATION_DRAFTS = [
  {
    title: 'Whitepaper V2',
    citation: 'Whitepaper V2 · pp. 9–10, 33',
    allocations: [
      { label: 'Community & Skill-to-Earn', pct: 40, color: '#e4b65d' },
      { label: 'Staking & network incentives', pct: 20, color: '#64d6c2' },
      { label: 'Treasury & ecosystem growth', pct: 15, color: '#77a7f4' },
      { label: 'Team & founders', pct: 15, color: '#a795f1' },
      { label: 'Partners & advisors', pct: 10, color: '#dda077' },
    ],
  },
  {
    title: 'Tokenomic Overview',
    citation: 'Tokenomic Overview · p. 5',
    allocations: [
      { label: 'Community & ecosystem growth', pct: 40, color: '#e4b65d' },
      { label: 'Treasury & reserves', pct: 20, color: '#77a7f4' },
      { label: 'Founders & core team', pct: 20, color: '#a795f1' },
      { label: 'Investors', pct: 15, color: '#64d6c2' },
      { label: 'Advisors', pct: 5, color: '#dda077' },
    ],
  },
]

export const TOKEN_MODEL_NOTES = [
  'The two published allocation schedules differ. Neither is presented here as final; publish one owner-approved schedule with token amounts, vesting, unlocks and controlled wallets.',
  'Whitepaper V2 proposes a 1B cap and 15% initial circulation (150M if both percentages refer to the same supply). The appendix instead starts at S0 = 100M; clarify whether this is a different circulating-supply example.',
  'The appendix 10-year end-supply outputs are approximately 100.19M, 100.53M and 101.75M TVT—not near 1B. Re-run the scenarios from the approved launch baseline or explain the model boundary.',
  'The appendix examples use 0.0005 TVT issuance per active user/month, a 0.02 fee-burn rate and a 0.3 staking fraction. Align these with one capped emission and fee policy; the recommended default is rewards from pre-minted pools, not minting above a fixed cap.',
  'The appendix price proxy is not a market-price forecast. The Tokenomic Overview APY ranges (4–7% and 10–15%) have no supporting risk, reserve or reward-pool model; do not promise price or yield.',
]

export const TOKENOMICS_RECOMMENDATION = 'Working baseline for owner review—not an approved token design: use Whitepaper V2’s 1B cap and 15% initial-circulation figures for planning, distribute rewards from pre-minted allocations, and do not mint above the cap. Rebuild the appendix from the agreed launch supply; keep both allocation drafts visibly provisional until one is approved.'

export const WORK_VALUE_MODEL = {
  formula: 'TVT per hour = B × S × R × D',
  factors: [
    { key: 'B', label: 'Base rate', detail: 'Proposed minimum earning unit' },
    { key: 'S', label: 'Skill factor', detail: 'Proposed skill / expertise weighting' },
    { key: 'R', label: 'Reputation factor', detail: 'Proposed quality and reliability modifier' },
    { key: 'D', label: 'Demand factor', detail: 'Proposed market-demand adjustment' },
  ],
  caveat: 'Illustrative only: B, S, R and D have no calibrated values or safeguards. Do not use this formula to set pay, reputation or token emissions. For an MVP, agree task scope, acceptance criteria and a stable unit of account before work; test any scoring model offline for bias and appeal outcomes.'
}

export const REVENUE_STREAMS = [
  {
    num: '01',
    title: 'Network & service fees',
    desc: 'The Tokenomic Overview proposes nominal fees for transactions and service settlement, with portions directed to burns, the treasury and incentives.',
    note: 'Fee schedule and allocation are not finalized',
  },
  {
    num: '02',
    title: 'Subscriptions & premium access',
    desc: 'The source pack discusses recurring subscriptions and premium ecosystem utility. The customer, product bundle and price point still need validation.',
    note: 'Product-market fit required',
  },
  {
    num: '03',
    title: 'Partner integrations',
    desc: 'Education, marketplace and enterprise integrations appear in the whitepaper as partnership pathways. No signed partners or contract values were supplied.',
    note: 'Commercial hypothesis',
  },
]

export const ROADMAP_PHASES = [
  {
    phase: '01',
    year: '2025',
    title: 'Concept & MVP',
    status: 'Historical whitepaper target · verify completion',
    items: [
      'Prove the Skill-to-Earn model with a focused pilot',
      'Define the Work Validation System and Skills Passport',
      'Test initial freelance, education and creative use cases',
      'Publish a detailed token and governance design',
    ],
  },
  {
    phase: '02',
    year: '2026–2027',
    title: 'Partner pilots & security',
    status: 'Whitepaper target · no current status evidence supplied as of 17 Dec 2026',
    items: [
      'Validate demand with named, consent-based pilot partners',
      'Choose the token standard and settlement architecture',
      'Complete legal, privacy and independent security reviews',
      'Test governance, treasury controls and dispute handling',
    ],
  },
  {
    phase: '03',
    year: '2028–2030',
    title: 'Evidence-led expansion',
    status: 'Long-range ambition',
    items: [
      'Expand only where pilot outcomes and unit economics support it',
      'Add integrations across work, education and creative services',
      'Improve portability, interoperability and access controls',
      'Publish adoption, reliability and safety measures',
    ],
  },
  {
    phase: '04',
    year: '2030+',
    title: 'Long-term vision',
    status: 'Aspirational end state',
    items: [
      'A trusted, portable record of validated contribution',
      'Broader cross-industry settlement where legally appropriate',
      'Community governance with transparent safety guardrails',
      'Sustainable incentives backed by demonstrated utility',
    ],
  },
]

export const TRUST_PILLARS = [
  {
    num: '01',
    title: 'Privacy, consent & recourse',
    desc: 'Keep raw identity, medical and confidential work evidence off public ledgers by default. Define purpose, retention, consent, revocation, key recovery, correction and appeal before issuing a credential.',
  },
  {
    num: '02',
    title: 'Jurisdiction-specific legal review',
    desc: 'Choose intended launch markets and obtain written advice on token classification, payments, AML/KYC, custody, tax, privacy and worker protections. Framework references in the PDFs are not approvals or legal advice.',
  },
  {
    num: '03',
    title: 'Scope high-scrutiny sectors carefully',
    desc: 'Defer healthcare and regulated education workflows until qualified partners and sector-specific privacy, safety and legal reviews are in place. No certification evidence was supplied.',
  },
  {
    num: '04',
    title: 'Security evidence before deployment',
    desc: 'Require a threat model, tested key controls, independent contract review, incident procedures and a public audit record before launch. The source pack contains no audit reports or deployed-contract evidence.',
  },
]

export const DECISION_REGISTER = [
  {
    num: '01',
    area: 'SUPPLY POLICY',
    title: 'Reconcile the supply baseline',
    evidence: 'Whitepaper V2 proposes a 1B cap and 15% initial circulation. The appendix starts at 100M and ends near 100.19M–101.75M in its 10-year scenarios.',
    recommendation: 'Use 1B / 15% only as a planning baseline. Treat rewards as releases from pre-minted pools, not minting above a hard cap. Rebuild the appendix from the approved launch supply or explain why its 100M base is a separate example.',
    closeWhen: 'Owner-approved token specification and reproducible model.',
  },
  {
    num: '02',
    area: 'ALLOCATION',
    title: 'Approve one distribution schedule',
    evidence: 'Whitepaper V2 uses 40/20/15/15/10; Tokenomic Overview uses 40/20/20/15/5 and separates investors and advisors differently.',
    recommendation: 'Do not blend the tables. Use the Whitepaper V2 schedule only as a working reference pending owner sign-off; explicitly reconcile investor, advisor, treasury and team buckets, vesting, unlocks and wallet controls.',
    closeWhen: 'Signed schedule with token amounts, vesting and controlled wallets.',
  },
  {
    num: '03',
    area: 'NETWORK',
    title: 'Choose one MVP settlement network',
    evidence: 'Whitepaper V2 proposes a dedicated DPoS/BFT Layer 1; Tokenomic Overview proposes ERC-20 with Layer-2 and cross-chain support. The 20,000+ TPS figure is not benchmarked.',
    recommendation: 'Recommended default—not adopted: one established EVM Layer 2 with ERC-20. Defer a custom chain and bridges; benchmark the actual workload for cost, latency, finality and sustained throughput.',
    closeWhen: 'Approved architecture decision and reproducible test results.',
  },
  {
    num: '04',
    area: 'MONETARY POLICY',
    title: 'Define emissions, fees and returns',
    evidence: 'The fixed cap, activity-linked issuance, burns, staking APYs and appendix price proxy are not supported by one consistent model.',
    recommendation: 'Keep APY and price forecasts out of public claims. Define fee destinations, emission limits, burn rules and staking risks; prefer rewards from capped pre-minted pools and publish sensitivity-tested assumptions.',
    closeWhen: 'Reproducible, stress-tested token model with independent review.',
  },
  {
    num: '05',
    area: 'WORK TRUST',
    title: 'Start with a private, contestable pilot',
    evidence: 'The B × S × R × D valuation factors are undefined; identity, credential, AI-review, revocation and appeal rules are not implementation-ready.',
    recommendation: 'Pilot one low-regulatory use case, such as freelance services. Agree scope, acceptance criteria and a stable unit of account before work; keep raw evidence off-chain, require human recourse, and test scoring for bias before using it for pay or reputation.',
    closeWhen: 'Credential, privacy and appeals specification plus measured pilot results.',
  },
  {
    num: '06',
    area: 'COMMERCIAL PROOF',
    title: 'Prove a customer, payer and use case',
    evidence: 'The supplied pack contains no verifiable market sizing, signed partner evidence, customer metrics, operating revenue or cost model.',
    recommendation: 'Run a paid pilot and measure willingness to pay, repeat use, verification time, disputes, validation cost and acquisition cost. Cite market claims or remove them; avoid ARR/valuation forecasts and keep token use optional until its necessity is proven.',
    closeWhen: 'Dated, permissioned pilot evidence and transparent unit economics.',
  },
  {
    num: '07',
    area: 'GOVERNANCE',
    title: 'Constrain authority before decentralizing',
    evidence: 'DAO rights, quorums, treasury authority, upgrades, emergency powers and monetary parameter controls are not specified consistently.',
    recommendation: 'Publish a control map and governance charter. If a launch requires admin control, limit it with disclosed multisig and timelocks; stage decentralization and make a hard supply cap non-bypassable.',
    closeWhen: 'Approved charter, authority map and tested emergency process.',
  },
  {
    num: '08',
    area: 'LEGAL & SCOPE',
    title: 'Choose launch jurisdictions and defer high-risk sectors',
    evidence: 'The PDFs reference regulatory frameworks but provide no legal opinion, approval or certification evidence.',
    recommendation: 'Select intended launch markets and obtain qualified local advice on token classification, payments, AML/KYC, custody, tax, privacy and worker protections. Defer healthcare and regulated education workflows until their specific reviews are complete.',
    closeWhen: 'Written legal review and approved market/product scope.',
  },
  {
    num: '09',
    area: 'SECURITY',
    title: 'Gate deployment on security evidence',
    evidence: 'No deployed-contract evidence, audit reports or operating-control evidence was included in the source pack.',
    recommendation: 'Complete a threat model, tests, independent contract reviews, key-management and incident procedures, and a vulnerability-disclosure plan before launch. Keep staking and bridges out of scope until their risks are reviewed.',
    closeWhen: 'Published review evidence and deployment-readiness sign-off.',
  },
  {
    num: '10',
    area: 'ROADMAP & DOCUMENT CONTROL',
    title: 'Refresh status and publish one source of truth',
    evidence: 'The PDFs are dated September 2025; the 2025 MVP milestone is historical and no later delivery status was supplied.',
    recommendation: 'Verify milestones with dated artifacts; mark unsupported status unknown. Publish an owner-approved, versioned TVT specification and decision log, and mark superseded drafts clearly.',
    closeWhen: 'Current evidence and a signed, versioned specification.',
  },
]

export const SOURCE_DOCUMENTS = [
  {
    title: 'TVT Whitepaper · Version 2',
    description: 'Product thesis, proposed system architecture, work validation, use cases, security principles and roadmap.',
    detail: '34 pages · September 2025',
    href: '/resources/tvt-whitepaper-v2.pdf',
  },
  {
    title: 'Tokenomic Overview',
    description: 'Token design, distribution, staking concepts, governance and the draft work-valuation model.',
    detail: '35 pages · September 2025',
    href: '/resources/tvt-tokenomics-overview.pdf',
  },
  {
    title: 'Mathematical Appendix',
    description: 'Example adoption, supply, velocity and price-proxy simulations with stated assumptions.',
    detail: '10 pages · September 2025',
    href: '/resources/tvt-mathematical-appendix.pdf',
  },
]
