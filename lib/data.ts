// TVT reference design content. Values here form one coherent project baseline.
// The presentation describes a blueprint; it does not claim a live deployment.

export const HERO = {
  eyebrow: 'TIMEVAULT TOKEN · PROJECT BLUEPRINT',
  headline: ['Human skill,', 'made portable.'],
  subheadline:
    'A reference design for portable skills credentials, human-centred work validation, reputation and service settlement across digital work.',
  status: 'Reference architecture · Design-stage',
  stats: [
    { value: '1B', label: 'Maximum TVT supply', note: 'Fixed cap' },
    { value: '150M', label: 'Initial circulation', note: '15% of cap' },
    { value: '8', label: 'Decimal places', note: 'Smallest unit: 1 Atom' },
    { value: '5', label: 'Token allocations', note: '100% of supply' },
  ],
}

export const THESIS_PILLARS = [
  {
    num: '01',
    title: 'Credentials are fragmented',
    desc: 'Skills, work samples and qualifications are spread across employers, marketplaces and institutions. People often have to rebuild trust when they move between them.',
  },
  {
    num: '02',
    title: 'Trust takes repeated effort',
    desc: 'Workers and clients need clear scope, evidence and review criteria to know whether a contribution is genuine and complete.',
  },
  {
    num: '03',
    title: 'Proof should travel with work',
    desc: 'TVT connects agreed work, human review, portable proof and settlement in one user-centred service flow.',
  },
]

export const ARCH_LAYERS = [
  {
    id: 'settlement',
    num: 'LAYER 01',
    name: 'EVM settlement layer',
    color: '#e4b65d',
    badge: 'ERC-20 · LAYER 2',
    desc: 'TVT uses an ERC-20 token on one Ethereum-compatible Layer 2 as its canonical settlement environment. Work contracts and token transfers share a transparent, low-cost execution layer.',
    components: [
      { name: 'TVT token', desc: 'Eight decimal places support both service payments and small peer-to-peer transfers.' },
      { name: 'Escrow & settlement', desc: 'Task agreements define delivery conditions, review windows and payment release before work begins.' },
      { name: 'Interoperability', desc: 'The base product remains single-chain. Additional networks use reviewed canonical bridges only when a concrete integration requires them.' },
    ],
  },
  {
    id: 'identity',
    num: 'LAYER 02',
    name: 'Identity & credentials',
    color: '#8b9cf7',
    badge: 'USER-CONTROLLED',
    desc: 'A Skills Passport stores portable attestations while keeping personal identity and raw work evidence private by default.',
    components: [
      { name: 'Decentralized identifiers', desc: 'Users control identifiers and credentials, with recovery and issuer trust handled as part of the product experience.' },
      { name: 'Credential attestations', desc: 'Employers, educators, clients and approved reviewers can sign proofs tied to a defined skill or completed task.' },
      { name: 'Selective disclosure', desc: 'Share only the claim needed for a decision; use privacy-preserving proofs where the use case warrants them.' },
    ],
  },
  {
    id: 'validation',
    num: 'LAYER 03',
    name: 'Work validation & reputation',
    color: '#64d6c2',
    badge: 'HUMAN-REVIEWED',
    desc: 'The Work Validation System combines task criteria, evidence and human review to produce a portable record of completed work.',
    components: [
      { name: 'Work agreements', desc: 'Workers and clients agree scope, acceptance criteria, evidence and payment terms before work starts.' },
      { name: 'Review & appeals', desc: 'Peer and institutional review can be supported by automation; consequential decisions include a human appeal and correction path.' },
      { name: 'Portable reputation', desc: 'Verified outcomes can be shared with consent and corrected through a documented process.' },
    ],
  },
  {
    id: 'applications',
    num: 'LAYER 04',
    name: 'Applications & integrations',
    color: '#77a7f4',
    badge: 'MODULAR USE CASES',
    desc: 'The same proof-and-settlement flow can support freelance work, learning, creative services and enterprise workflows.',
    components: [
      { name: 'Freelance services', desc: 'Task agreements, work evidence and payment for independent contributors.' },
      { name: 'Education & learning', desc: 'Portable attestations for tutoring, skills practice and course achievements.' },
      { name: 'Creative & enterprise', desc: 'Adapters for creative work and workforce systems, with sector-specific privacy and review rules.' },
    ],
  },
  {
    id: 'incentives',
    num: 'LAYER 05',
    name: 'Incentives & governance',
    color: '#dda077',
    badge: 'CAPPED SUPPLY',
    desc: 'A fixed 1B supply supports predefined work, network and ecosystem budgets. Governance stewards how those budgets are released without increasing the cap.',
    components: [
      { name: 'Work valuation', desc: 'A published reference model can inform rates; task scope and payment are agreed by the parties.' },
      { name: 'Staking & rewards', desc: 'Rewards are distributed from the allocated network pool and depend on participation and performance.' },
      { name: 'DAO & treasury', desc: 'A staged governance model combines transparent treasury controls with participation by token holders and contributors.' },
    ],
  },
]

export const VALIDATION_STEPS = [
  {
    num: '01',
    title: 'Agree scope, price and evidence',
    desc: 'The worker and client define the task, acceptance criteria, evidence and settlement terms before work begins.',
    tag: 'Clear expectations',
  },
  {
    num: '02',
    title: 'Review against published criteria',
    desc: 'Qualified people assess the contribution. Automation may assist, while a human appeal and correction path protects participants.',
    tag: 'Human recourse',
  },
  {
    num: '03',
    title: 'Issue the minimum useful proof',
    desc: 'The Skills Passport records a consented attestation. Raw identity and confidential work evidence remain off-chain by default.',
    tag: 'Privacy & portability',
  },
  {
    num: '04',
    title: 'Settle and share by consent',
    desc: 'Payment follows the agreed terms. Contributors choose when and with whom to share the verified outcome.',
    tag: 'Consent & exchange',
  },
]

export const FLYWHEEL_STEPS = [
  {
    n: '01',
    title: 'Work creates evidence',
    desc: 'A completed task or learning outcome can produce a verifiable record with the contributor’s permission.',
  },
  {
    n: '02',
    title: 'Evidence builds portable trust',
    desc: 'A person can reuse a relevant proof rather than repeat the same verification process with every counterparty.',
  },
  {
    n: '03',
    title: 'Trust improves discovery',
    desc: 'Clearer evidence can help clients, learners and institutions find a better-fit contributor.',
  },
  {
    n: '04',
    title: 'Useful exchange invites return',
    desc: 'When participants receive value and fair treatment, repeat work can create better evidence and new opportunities.',
  },
]

export const TOKEN_FACTS = [
  {
    value: '1,000,000,000',
    unit: 'TVT maximum supply',
    source: 'Fixed cap · allocated at genesis',
  },
  {
    value: '150,000,000',
    unit: 'TVT initial circulation',
    source: '15% of maximum supply',
  },
  {
    value: '0.00000001',
    unit: 'TVT smallest unit',
    source: '8 decimal places · 1 Atom',
  },
]

export const TOKEN_ALLOCATION = [
  {
    label: 'Community & Skill-to-Earn',
    pct: 40,
    amount: '400M TVT',
    detail: 'Validated work rewards, learning programs, community grants and contributor incentives.',
    color: '#e4b65d',
  },
  {
    label: 'Staking & network incentives',
    pct: 20,
    amount: '200M TVT',
    detail: 'Validator, delegator and network-participation rewards released on a capped schedule.',
    color: '#64d6c2',
  },
  {
    label: 'Treasury & ecosystem growth',
    pct: 15,
    amount: '150M TVT',
    detail: 'Governed reserves for infrastructure, integrations, research and ecosystem grants.',
    color: '#77a7f4',
  },
  {
    label: 'Team & founders',
    pct: 15,
    amount: '150M TVT',
    detail: 'Four-year vesting with a twelve-month cliff.',
    color: '#a795f1',
  },
  {
    label: 'Strategic partners & advisors',
    pct: 10,
    amount: '100M TVT',
    detail: 'Milestone-based quarterly releases over two years.',
    color: '#dda077',
  },
]

export const TOKEN_POLICY = {
  network: 'ERC-20 on one Ethereum-compatible Layer 2',
  maxSupply: '1,000,000,000 TVT',
  launchCirculation: '150,000,000 TVT (15%)',
  decimals: '8',
  issuance: 'The full supply is allocated at genesis. Work and staking rewards are releases from capped pools; no additional tokens are minted.',
  feeBurn: '2% of protocol fees are permanently burned. The remaining fee budget supports settlement operations and the governed treasury.',
  staking: 'Rewards come from the 200M network-incentive allocation and vary with participation. No fixed APY is promised.',
  governance: 'A public proposal process, timelocked treasury actions and staged token-holder/contributor participation operate within the fixed supply cap.',
}

export const WORK_VALUE_MODEL = {
  formula: 'Hourly reference = max(B, B × S × R × D)',
  factors: [
    { key: 'B', label: 'Base rate', detail: 'Agreed floor; example: 1 TVT per hour.' },
    { key: 'S', label: 'Skill factor', detail: 'Illustrative bands: 1.0–1.5 entry, 1.5–2.5 intermediate, 2.5–4.0 advanced.' },
    { key: 'R', label: 'Reputation factor', detail: 'Illustrative range: 0.8–1.5, based on completed work and reviewed outcomes.' },
    { key: 'D', label: 'Demand factor', detail: 'Illustrative range: 0.9–1.5, reflecting a defined supply/demand signal.' },
  ],
  examples: [
    { role: 'Construction worker', calculation: '1 × 1.2 × 1.1 × 1.0', result: '1.32 TVT/hour' },
    { role: 'Software engineer', calculation: '1 × 2.0 × 1.2 × 1.2', result: '2.88 TVT/hour' },
    { role: 'Professor', calculation: '1 × 3.5 × 1.3 × 1.4', result: '6.37 TVT/hour' },
  ],
  caveat: 'Illustrative rate-setting aid. Each task still has an agreed scope, acceptance criteria and price; reputation or automated scoring cannot override a contract or appeal.',
}

export const REVENUE_STREAMS = [
  {
    num: '01',
    title: 'Service & settlement fees',
    desc: 'A transparent fee can support escrow, validation and settlement operations. A defined portion supports the treasury and a 2% fee burn.',
    note: 'Fee schedule shown before a task begins',
  },
  {
    num: '02',
    title: 'Subscriptions & premium tools',
    desc: 'Optional tools for teams, learning providers and marketplaces can support credential management, analytics and integrations.',
    note: 'Product access, not a promised token return',
  },
  {
    num: '03',
    title: 'Partner integrations',
    desc: 'Education, freelance and enterprise integrations can connect verified work records to existing service platforms.',
    note: 'Introduced through measured pilots',
  },
]

export const ROADMAP_PHASES = [
  {
    phase: '01',
    year: '2025',
    title: 'Foundation & MVP',
    status: 'Core product design',
    items: [
      'Demonstrate a focused Skill-to-Earn workflow',
      'Define work validation and the Skills Passport',
      'Test freelance, education and creative task flows',
      'Publish token and governance rules',
    ],
  },
  {
    phase: '02',
    year: '2026–2027',
    title: 'Pilot & assurance',
    status: 'Partner and safety workstreams',
    items: [
      'Run consent-based pilots with defined outcome measures',
      'Deploy the EVM Layer-2 settlement architecture',
      'Complete privacy, legal and independent security reviews',
      'Test treasury controls and dispute handling',
    ],
  },
  {
    phase: '03',
    year: '2028–2030',
    title: 'Evidence-led expansion',
    status: 'Scale from measured demand',
    items: [
      'Expand only where pilot outcomes support it',
      'Add integrations across work, education and creative services',
      'Improve credential portability and access controls',
      'Publish adoption, reliability and safety measures',
    ],
  },
  {
    phase: '04',
    year: '2030+',
    title: 'Long-term network',
    status: 'Long-range vision',
    items: [
      'Portable records of validated contribution',
      'Cross-industry settlement where appropriate',
      'Community governance with clear safety guardrails',
      'Incentives supported by demonstrated utility',
    ],
  },
]

export const TRUST_PILLARS = [
  {
    num: '01',
    title: 'Privacy & consent',
    desc: 'Minimize on-chain personal data. Use consented attestations, selective disclosure, retention controls, revocation and key recovery.',
  },
  {
    num: '02',
    title: 'Jurisdiction-aware operations',
    desc: 'Apply token, payments, AML/KYC, custody, tax and worker-protection rules to each launch market with qualified local counsel.',
  },
  {
    num: '03',
    title: 'Sector-specific safeguards',
    desc: 'Healthcare and regulated education use cases require qualified partners, separate data controls and sector-specific review.',
  },
  {
    num: '04',
    title: 'Security before deployment',
    desc: 'Use threat modeling, independent contract reviews, formal testing, key controls, incident response and a vulnerability disclosure program.',
  },
]

export const PROJECT_PAGES = [
  {
    number: '01',
    title: 'TVT Whitepaper',
    description: 'The product thesis, Work Validation System, Skills Passport, reference architecture, use cases, adoption strategy and risk framework.',
    detail: 'Product & system design',
    href: '/whitepaper',
    action: 'Explore the whitepaper',
  },
  {
    number: '02',
    title: 'Token design & economics',
    description: 'Supply, allocation, vesting, staking, governance, utility, work valuation and the TVT denomination system.',
    detail: 'Token & governance model',
    href: '/tokenomics',
    action: 'Explore token design',
  },
  {
    number: '03',
    title: 'Mathematical model',
    description: 'Assumptions, formulas and ten-year adoption, supply and velocity scenarios using the selected launch baseline.',
    detail: 'Scenarios & calculations',
    href: '/mathematical-appendix',
    action: 'Explore the model',
  },
]
