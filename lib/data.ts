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
    desc: 'The documents describe two possible foundations: a purpose-built DPoS/BFT chain in Whitepaper V2, and an ERC-20 token with Layer-2 and cross-chain integrations in the Tokenomic Overview. The canonical network choice is unresolved.',
    components: [
      { name: 'Token standard', desc: 'ERC-20 is named in the Tokenomic Overview; the whitepaper instead describes a dedicated Layer-1.' },
      { name: 'Scaling path', desc: 'Rollups and sidechains are proposed. The 20,000+ TPS figure is a design target, not a measured result.' },
      { name: 'Interoperability', desc: 'Ethereum, BNB Chain and Solana are discussed as potential integrations; no deployed bridge evidence was supplied.' },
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
    title: 'Agree what counts as evidence',
    desc: 'A worker and client define scope, completion criteria and the evidence needed before work starts.',
    tag: 'Clear expectations',
  },
  {
    num: '02',
    title: 'Review the contribution',
    desc: 'Peer, institutional or AI-assisted checks can support review. A meaningful human appeal path remains essential.',
    tag: 'Human-centred review',
  },
  {
    num: '03',
    title: 'Issue a portable proof',
    desc: 'Record the minimum useful attestation. Keep personal details and confidential work off public ledgers by design.',
    tag: 'Selective disclosure',
  },
  {
    num: '04',
    title: 'Settle and update reputation',
    desc: 'If agreed conditions are met, release payment and let the contributor choose how the verified outcome is shared.',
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
    source: 'Whitepaper V2 · release plan',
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
  'The two published allocation schedules differ. Neither is presented here as final.',
  'A fixed 1B cap and activity-linked issuance need a precise minting, reserve and vesting model.',
  'The mathematical appendix starts at 100M TVT, while its end-supply table is near 1B and its price proxy is not a market-price forecast.',
  'Staking APY ranges appear only in the Tokenomic Overview and have no supporting risk, reserve or reward-pool model in the source pack.',
]

export const WORK_VALUE_MODEL = {
  formula: 'TVT per hour = B × S × R × D',
  factors: [
    { key: 'B', label: 'Base rate', detail: 'Proposed minimum earning unit' },
    { key: 'S', label: 'Skill factor', detail: 'Proposed skill / expertise weighting' },
    { key: 'R', label: 'Reputation factor', detail: 'Proposed quality and reliability modifier' },
    { key: 'D', label: 'Demand factor', detail: 'Proposed market-demand adjustment' },
  ],
  caveat: 'Illustrative formula from the Tokenomic Overview. Rates, evidence standards, price conversion and safeguards remain undefined.',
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
    status: 'Whitepaper target · completion not evidenced',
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
    status: 'Whitepaper target · current status not supplied',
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
    title: 'Privacy & data minimization',
    desc: 'DID and zero-knowledge techniques are proposed. Personal, medical and confidential work data should stay off public ledgers; retention, consent and revocation rules need implementation detail.',
  },
  {
    num: '02',
    title: 'Legal classification & market access',
    desc: 'Token classification, AML/KYC obligations and money-transmission requirements vary by jurisdiction and activity. The source documents are not a legal opinion or regulatory approval.',
  },
  {
    num: '03',
    title: 'Sector-specific use cases',
    desc: 'Healthcare and education integrations require qualified partners and separate privacy, safety and regulatory reviews. No HIPAA, FERPA or other certification evidence was supplied.',
  },
  {
    num: '04',
    title: 'Security & governance',
    desc: 'Audits, formal verification, bug bounties, treasury controls and emergency procedures are described as goals. No audit reports, deployed contracts or operating controls were included.',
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
