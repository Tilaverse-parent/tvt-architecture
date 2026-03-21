// lib/data.ts — All TVT Architecture content

export const HERO = {
  eyebrow: 'TVT — TimeVault Token · Architecture Blueprint v1.0',
  headline: ['The', 'TVT', 'Architecture'],
  subheadline:
    'A full-stack system design for turning TimeVault Token into a $10 billion AI-powered human capital economy — engineered layer by layer, from blockchain infrastructure to global data flywheel.',
  stats: [
    { value: '$10B+', label: 'Target Valuation' },
    { value: '7', label: 'AI Engines' },
    { value: '5', label: 'Arch Layers' },
    { value: '20K+', label: 'Target TPS' },
    { value: '3.4B', label: 'Workforce TAM' },
    { value: '8', label: 'Revenue Streams' },
  ],
}

export const THESIS_PILLARS = [
  {
    num: '01',
    title: 'The Missing Layer Thesis',
    desc: 'Bitcoin tokenized money. Ethereum tokenized contracts. TVT tokenizes the one asset all other wealth derives from: human skill. This is a category creation — not a competition with existing tokens.',
  },
  {
    num: '02',
    title: 'AI as the Core Moat',
    desc: "The difference between a $100M token and a $10B platform is proprietary AI intelligence. TVT's 7 AI engines form a compounding flywheel — more powerful and defensible with every transaction processed.",
  },
  {
    num: '03',
    title: 'Network Effects × Data',
    desc: "Every skill validated, every gig completed, every reputation built trains TVT's models deeper. Platform intelligence compounds over time — making late entry structurally impossible at scale.",
  },
  {
    num: '04',
    title: 'Productivity-Anchored Value',
    desc: 'Unlike speculative tokens, TVT derives value from real work completed and validated. As the global skill economy grows, token demand is structurally tied to world productivity output.',
  },
  {
    num: '05',
    title: 'Global Workforce as TAM',
    desc: "3.4B workforce members, $6.5T gig economy, $700B in annual remittances, $350B EdTech. TVT's total addressable market is larger than most nations' GDPs — and growing structurally.",
  },
  {
    num: '06',
    title: 'Regulatory-First Design',
    desc: 'MiCA, SEC, HIPAA, GDPR, FERPA — all baked into the architecture from day one. Compliance is the moat that blocks every crypto-native competitor from accessing institutional and government partnerships.',
  },
]

export const ARCH_LAYERS = [
  {
    num: 'LAYER — 01',
    name: 'Blockchain Core',
    color: '#D4A843',
    badge: 'FOUNDATION',
    badgeColor: 'core',
    desc: 'Sovereign, high-performance blockchain infrastructure combining Layer-1 finality with Layer-2 ZK-Rollup throughput. Targets 20,000+ TPS to support micro-gig transactions at global scale without congestion or high fees.',
    components: [
      { icon: '⛓️', name: 'L1 Chain (DPoS+BFT)', desc: 'Sovereign blockchain with Delegated Proof-of-Stake and Byzantine Fault Tolerance for high-finality, democratic consensus.' },
      { icon: '⚡', name: 'ZK-Rollup L2 Engine', desc: '20K+ TPS via ZK-Rollup lanes. Near-zero cost micro-gig and skill transaction settlement at true global scale.' },
      { icon: '🔀', name: 'Cross-Chain Bridges', desc: 'Native bridges to Ethereum, Solana, BNB Chain, and Polygon for ecosystem-wide liquidity portability and reach.' },
      { icon: '🔐', name: 'ZK-Proof Identity Layer', desc: 'Zero-Knowledge Proofs for private skill verification — proving credential attributes without exposing raw personal data.' },
      { icon: '🗃️', name: 'Decentralized Storage (IPFS/Arweave)', desc: 'Permanent, censorship-resistant storage of Skills Passports, work portfolios, and validation records.' },
      { icon: '📊', name: 'Adaptive Sharding', desc: 'Dynamic sharding distributes transaction load by industry vertical, preventing congestion under peak global demand.' },
    ],
  },
  {
    num: 'LAYER — 02',
    name: 'AI Intelligence Engine',
    color: '#9B6CF5',
    badge: 'THE MOAT',
    badgeColor: 'ai',
    desc: "TVT's proprietary AI stack — 7 specialized engines operating in real-time across the ecosystem. This is what separates TVT from every other token project: intelligence that compounds with every transaction, creating a data moat that becomes insurmountable at scale.",
    components: [
      { icon: '🧠', name: 'Skill Intelligence Engine (SIE)', desc: 'Real-time global skills graph evaluating demand and compensation for 10,000+ skill categories across all geographies.' },
      { icon: '✅', name: 'Proof-of-Skill Validator (PSV)', desc: 'Multimodal LLM evaluating code, design, medical notes, and creative output — replacing human validators at any scale.' },
      { icon: '💱', name: 'Dynamic Pricing Oracle (DPO)', desc: 'Real-time RL oracle adjusting TVT earning rates per skill per region using live supply, demand, and macro signals.' },
      { icon: '🎯', name: 'Autonomous Match Engine (AME)', desc: 'Sub-100ms skill-to-opportunity matching connecting global talent supply to enterprise demand via dense retrieval.' },
      { icon: '🕵️', name: 'Fraud Neural Network (FNN)', desc: 'Graph neural network detecting coordinated fraud rings, credential farms, and Sybil attacks in real time on-chain.' },
      { icon: '📈', name: 'Skills Demand Forecaster (SDF)', desc: '12–36 month skill demand predictions from job postings, patents, and economic data — sold as premium B2B intelligence.' },
      { icon: '🌐', name: 'Reputation Graph AI (RGA)', desc: 'Heterogeneous graph transformer building unfalsifiable on-chain trust scores from full work history and endorsements.' },
    ],
  },
  {
    num: 'LAYER — 03',
    name: 'Protocol Layer',
    color: '#3DD9C0',
    badge: 'LOGIC',
    badgeColor: 'proto',
    desc: 'The programmable trust layer automating skill-to-value exchange through audited smart contracts. Handles all economic logic — earning, staking, governance, identity, and deflationary burn — with zero intermediaries.',
    components: [
      { icon: '📜', name: 'Skill-to-Earn Contracts', desc: 'Automated reward issuance upon AI-validated work completion using the Dynamic Pricing Oracle formula.' },
      { icon: '🔒', name: 'Staking Protocol', desc: 'Tiered APY staking aligning long-term holders with the platform\'s success while reducing circulating supply.' },
      { icon: '🪪', name: 'Skills Passport (DID)', desc: 'W3C-compliant self-sovereign identity. Portable, pseudonymous, ZK-attested credential proofs owned by users.' },
      { icon: '🛂', name: 'Work Validation System (WVS)', desc: 'Multi-stage pipeline combining AI review, peer attestation, and institutional endorsement for full trust integrity.' },
      { icon: '🔥', name: 'Deflationary Burn Engine', desc: 'Automated burn of a portion of every transaction fee and fraud penalty — permanent supply reduction over time.' },
      { icon: '🗳️', name: 'DAO Governance (TimeVault DAO)', desc: 'Quadratic voting + token-weighted proposals with automatic on-chain execution of approved protocol changes.' },
    ],
  },
  {
    num: 'LAYER — 04',
    name: 'Application Layer',
    color: '#5B8AF5',
    badge: 'SURFACE',
    badgeColor: 'app',
    desc: 'Six major industry verticals — each a standalone $1B+ opportunity with dedicated TVT-native applications, developer APIs, and partner SDKs. The interface where 3.4 billion potential users earn TVT and build their Skills Passport.',
    components: [
      { icon: '💼', name: 'TVT Gig Marketplace', desc: 'Decentralized Upwork alternative. Near-zero platform fees on TVT-settled transactions. AI-matched. Reputation-portable.' },
      { icon: '🎓', name: 'TVT EduNet', desc: 'Peer-to-peer borderless education economy. Earn TVT for tutoring, certifications, and content. On-chain diplomas.' },
      { icon: '🏥', name: 'TVT HealthChain', desc: 'HIPAA/GDPR-compliant telemedicine marketplace. Doctors earn TVT for consultations. Global, instant, private.' },
      { icon: '🎨', name: 'TVT CreativeHub', desc: 'NFT-integrated creative marketplace for artists and designers. Smart-contract royalties, zero middlemen.' },
      { icon: '🏦', name: 'TVT DeFi Bridge', desc: 'Fiat on/off ramps, stablecoin swaps, skill-backed microloans, and remittance at near-zero fees globally.' },
      { icon: '🏢', name: 'Enterprise SDK & API', desc: 'Corporate HR integrations. Fortune 500 companies verify talent and issue skill-based compensation in TVT.' },
    ],
  },
  {
    num: 'LAYER — 05',
    name: 'Revenue Architecture',
    color: '#4CC97E',
    badge: 'VALUE CAPTURE',
    badgeColor: 'rev',
    desc: 'Eight distinct revenue streams — designed so that growth in any one vertical accelerates all others simultaneously. This is how a $10B valuation becomes not just achievable, but structurally durable across market cycles.',
    components: [
      { icon: '💸', name: 'Protocol Take Rate (0.5–1.5%)', desc: 'At $100B annual volume, this single stream yields $1B+ in protocol revenue at near-zero marginal cost.' },
      { icon: '🤝', name: 'Enterprise API Licensing', desc: 'SaaS-model licensing for Fortune 500 HR platforms, EdTech companies, and healthcare networks.' },
      { icon: '📊', name: 'Skills Intelligence Data (B2B)', desc: 'Real-time and predictive skills market data sold to governments, VCs, hedge funds, and HR firms.' },
      { icon: '🌱', name: 'Staking Spread Yield', desc: 'Treasury earns yield on the spread between staking rewards issued and DeFi returns generated.' },
      { icon: '🔑', name: 'Skills Passport Premium', desc: 'Professional and institutional tiers — enhanced verification, credential insurance, enterprise portability.' },
      { icon: '🔄', name: 'Bridge & Swap Fees', desc: 'Cross-chain bridge fees and DEX swap volume — protocol revenue independent of TVT price action.' },
    ],
  },
]

export const AI_ENGINES = [
  {
    num: 'ENGINE — 01',
    title: 'Skill Intelligence Engine (SIE)',
    accent: '#D4A843',
    desc: "A continuously trained model maintaining a living global skills graph — mapping 10,000+ skills to real-time market demand, compensation ranges, and regional variations. The Dynamic Pricing Oracle feeds directly from SIE to determine how many TVT a validated work unit earns in real time. At scale, SIE becomes the world's most accurate real-time labor market intelligence system — impossible for any competitor to replicate without TVT's transaction history.",
    tags: ['Graph Neural Networks', 'Real-Time Labour Market APIs', 'Transformer Embeddings', 'Continual Learning', 'Knowledge Graph'],
  },
  {
    num: 'ENGINE — 02',
    title: 'Proof-of-Skill Validator (PSV)',
    accent: '#9B6CF5',
    desc: "The core trust engine of TVT. A multimodal AI system that evaluates the actual quality of submitted work — code, design files, medical consultation notes, tutoring sessions, creative pieces — and issues a quality score that triggers smart contract reward release. Fine-tuned on TVT's proprietary skills ontology, PSV is 10× cheaper than GPT-4o at scale and becomes more accurate with every validation it processes.",
    tags: ['Multimodal LLM (Fine-tuned)', 'Code Execution Sandbox', 'RLHF Training Pipeline', 'Domain-Specific Models', 'ZK-Attestation'],
  },
  {
    num: 'ENGINE — 03',
    title: 'Dynamic Pricing Oracle (DPO)',
    accent: '#3DD9C0',
    desc: "A hybrid AI + on-chain oracle that adjusts TVT issuance rates per skill category per geography per epoch. Prevents both inflation (too many tokens for low-value work) and value misalignment (underpricing rare expertise). Acts as TVT's autonomous central bank — without any central point of control. DPO is what makes TVT the world's first live, ML-driven market price for human skill.",
    tags: ['Reinforcement Learning (PPO/SAC)', 'Chainlink Oracle Integration', 'Econometric Models', 'Deflationary Feedback Loop', 'Real-Time Feature Store'],
  },
  {
    num: 'ENGINE — 04',
    title: 'Autonomous Match Engine (AME)',
    accent: '#5B8AF5',
    desc: 'AI that matches talent supply to opportunity demand in milliseconds — ingesting skills passport data, reputation scores, geographic preferences, and real-time market postings to surface the highest-value match for both buyer and seller. Think top-tier recruiter intelligence at the speed of a market maker. Multi-objective optimization: price, reputation, availability, and skill fit simultaneously, across millions of concurrent requests.',
    tags: ['Bi-Encoder Dense Retrieval', 'FAISS / Pinecone Vector DB', 'Multi-Armed Bandit', 'Collaborative Filtering', 'A/B Testing Framework'],
  },
  {
    num: 'ENGINE — 05',
    title: 'Fraud Neural Network (FNN)',
    accent: '#E05C5C',
    desc: "The integrity guardian. A graph neural network modeling the full relationships between wallets, validators, identity clusters, and gig submissions to detect coordinated fraud — fake review rings, credential farms, Sybil attacks, and AI-generated fake work artifacts. Operates in real time on-chain, with penalties automatically enforced via smart contracts and slash mechanisms. TVT's reputation layer is only as valuable as its integrity.",
    tags: ['PyG Graph Neural Networks', 'Temporal Graph Learning', 'Isolation Forest', 'On-Chain Monitoring', 'Sybil Resistance Protocol'],
  },
  {
    num: 'ENGINE — 06',
    title: 'Skills Demand Forecaster (SDF)',
    accent: '#E8894A',
    desc: "A macro-intelligence model ingesting global job postings, patent filing trends, academic publication data, technology adoption curves, and economic indicators to forecast which skills will appreciate in TVT-denominated value over 12–36 months. Powers TVT's B2B data licensing product — sold to governments for workforce policy, to VCs for investment thesis validation, and to HR platforms as a premium analytics layer worth millions from external research firms.",
    tags: ['Temporal Fusion Transformer', 'NLP Job Posting Mining', 'Time-Series Forecasting', 'Macro Economic Data Feeds', 'Snowflake ML'],
  },
  {
    num: 'ENGINE — 07',
    title: 'Reputation Graph AI (RGA)',
    accent: '#4CC97E',
    desc: "Builds each user's multi-dimensional skills graph from their complete on-chain history — aggregating validated work, peer endorsements, certification records, dispute outcomes, and temporal consistency. Produces a holistic Trust Score that is portable, unfalsifiable, and more powerful than any LinkedIn profile. At scale, this becomes the foundation for skill-backed lending products and a new category of institutional hiring based on verifiable work history rather than self-reported CVs.",
    tags: ['Heterogeneous Graph Transformer', 'Knowledge Graph Embeddings', 'ZK-Attested Score Proofs', 'Temporal Graph Learning', 'IPFS-Anchored Records'],
  },
]

export const FLYWHEEL_STEPS = [
  { n: '1', title: 'Workers Complete Skills-Based Work', desc: 'Freelancers, tutors, doctors, and creators submit work across TVT verticals. Each submission becomes a training data point for the Proof-of-Skill Validator.' },
  { n: '2', title: 'AI Validates & Scores Quality', desc: 'PSV evaluates the work and issues a quality score. Every validated output trains the model further — improving accuracy, reducing false positives, and expanding domain coverage.' },
  { n: '3', title: 'Reputation Graph Updates On-Chain', desc: "Validated work is permanently added to the user's Skills Passport and Reputation Graph. The RGA refines the user's trust score and skill depth map in real time." },
  { n: '4', title: 'SIE & DPO Reprice the Skills Market', desc: 'New validated data feeds the Skill Intelligence Engine, which re-calibrates the Dynamic Pricing Oracle. TVT earning rates adjust to reflect true current market value.' },
  { n: '5', title: 'Better Matches → More Transactions', desc: 'Sharper reputation data and more accurate pricing drive better AME matches. More transactions generate more fees, more burn, and higher token value — attracting more users.' },
  { n: '∞', title: 'The Flywheel Compounds Permanently', desc: "After 3 years of data, TVT's AI moat becomes structurally insurmountable. No competitor can purchase their way to TVT's proprietary training history.", final: true },
]

export const FLYWHEEL_STATS = [
  { value: '3.4B', label: 'Global workforce members as potential data contributors' },
  { value: '10,000+', label: 'Distinct skill categories tracked by the SIE in real time' },
  { value: '20,000', label: 'Transactions per second on the ZK-Rollup L2 layer' },
  { value: '<0.1s', label: 'Match engine response time for skill-to-opportunity pairing' },
  { value: '$6.5T', label: 'Global gig economy TAM addressable through the flywheel' },
  { value: '∞', label: 'Compounding data cycles that deepen the AI moat over time' },
]

export const TOKEN_SLICES = [
  { pct: 40, label: 'Community & Skill-to-Earn', color: '#D4A843', desc: 'Directly rewards the global workforce — the engine of TVT\'s real economy and primary adoption driver.' },
  { pct: 20, label: 'Staking & Network Incentives', color: '#3DD9C0', desc: 'Secures the network, rewards validators, and aligns long-term holders with ecosystem health.' },
  { pct: 15, label: 'Treasury & Ecosystem Growth', color: '#5B8AF5', desc: 'DAO-controlled fund for grants, R&D, cross-industry integrations, and global market expansion.' },
  { pct: 15, label: 'Team & Founders', color: '#9B6CF5', desc: '4-year vesting + 1-year cliff. Full alignment between founding team and long-term protocol success.' },
  { pct: 10, label: 'Strategic Partners & Advisors', color: '#E8894A', desc: 'Dedicated to onboarding enterprise, institutional, and government partners that accelerate global adoption.' },
]

export const REVENUE_STREAMS = [
  { icon: '🔁', num: 'Stream 01', title: 'Protocol Transaction Fees', amount: '$1B+', take: '1% at $100B volume', market: '$455B Gig Economy', desc: 'At 1% take rate on $100B annual transaction volume — achievable at 100M users — protocol fees alone justify the $10B valuation at standard fintech multiples.' },
  { icon: '🏢', num: 'Stream 02', title: 'Enterprise API Licensing', amount: '$200M+', take: '$50K–500K/yr per client', market: '$640B Enterprise HR Spend', desc: 'SaaS contracts with Fortune 500 companies for skill verification APIs, corporate talent marketplace integrations, and AI-powered HR automation tools.' },
  { icon: '📊', num: 'Stream 03', title: 'Skills Market Data (B2B)', amount: '$150M+', take: '$100K–$5M per contract', market: '$4B Alternative Data Market', desc: 'Predictive skills intelligence sold as a premium data product to governments for workforce policy, VCs for investment thesis validation, and hedge funds as alt-data.' },
  { icon: '💰', num: 'Stream 04', title: 'Staking Spread & Treasury Yield', amount: '$100M+', take: '1–3% protocol spread', market: '$50B DeFi Lending', desc: 'Treasury generates sustainable yield by deploying staked TVT in carefully governed DeFi protocols — creating a self-funding growth engine independent of new fundraising.' },
  { icon: '🪪', num: 'Stream 05', title: 'Skills Passport Premium', amount: '$80M+', take: '$9–99/month per user', market: '$12B HR-Tech Market', desc: 'Professional, Institutional, and Government-verified passport tiers with credential insurance, advanced analytics, and enterprise-grade portability guarantees.' },
  { icon: '🌉', num: 'Stream 06', title: 'Cross-Chain Bridge & Swap', amount: '$60M+', take: '0.1–0.3% per bridge', market: '$800B Cross-Chain Volume', desc: 'Bridge fees for moving TVT across Ethereum, Solana, and BNB Chain. DEX swap fees from TVT pairs — revenue stream fully independent of TVT price movements.' },
  { icon: '🏫', num: 'Stream 07', title: 'TVT EduNet Revenue', amount: '$50M+', take: '10% GMV', market: '$350B EdTech Market', desc: 'Institutional licensing fees from universities and bootcamps integrating on-chain certifications, plus premium analytics for educators, students, and institutional partners.' },
  { icon: '🏥', num: 'Stream 08', title: 'HealthChain Compliance SaaS', amount: '$40M+', take: '2% per consultation', market: '$180B Telemedicine', desc: 'Compliance-as-a-service for healthcare providers on the TVT network — HIPAA smart contract templates, immutable audit trails, and compliance dashboards.' },
]

export const VAL_STEPS = [
  { year: '2025 — MVP', amount: '$50M', driver: 'Seed + TGE. MVP Skill-to-Earn live. 50K beta users. PSV v1 in production. Staking pools launched. Raise Series A.' },
  { year: '2026 — SCALE', amount: '$500M', driver: '1M+ users. EduNet + HealthChain live. Enterprise API beta. SIE + DPO v2 engines. Cross-chain bridges. Series B.' },
  { year: '2027 — PLATFORM', amount: '$2B', driver: '10M+ users. Protocol fees exceed $50M/yr. Skills data B2B product launched. Fortune 500 enterprise contracts active.' },
  { year: '2028 — STANDARD', amount: '$5B', driver: '50M+ users. TVT accepted by major global platforms. Govt partnerships in 5+ countries. Skills Passport = employment standard.' },
  { year: '2030 — EPOCH', amount: '$10B+', driver: '100M+ users. $100B+ annual transaction volume. TVT is the universal settlement layer for the global skills economy.' },
]

export const ROADMAP_PHASES = [
  {
    phase: '1',
    year: '2025',
    title: 'Foundation & MVP',
    active: true,
    items: [
      'L1 testnet + ZK-Rollup L2 deployed',
      'Skill-to-Earn smart contracts live',
      'PSV v1 (code + writing domains)',
      'DID + Skills Passport Beta',
      'Work Validation System MVP',
      '50K beta users onboarded',
      'Staking pools launched',
      'Whitepaper V2 + TGE',
    ],
  },
  {
    phase: '2',
    year: '2026–2027',
    title: 'Platform Scaling',
    active: false,
    items: [
      'TVT EduNet + HealthChain live',
      'Enterprise API & SDK launched',
      'SIE + DPO engines v2 deployed',
      'Cross-chain bridges (ETH, SOL)',
      'DAO governance fully activated',
      'Skills data B2B product beta',
      'FNN fraud engine v1 live',
      '10M+ users target',
    ],
  },
  {
    phase: '3',
    year: '2028–2029',
    title: 'Global Expansion',
    active: false,
    items: [
      'Govt partnerships (5+ countries)',
      'TVT accepted on major platforms',
      'Skills Passport = hiring standard',
      'Skill-backed DeFi loans live',
      'AME + RGA full production',
      '50M+ users target',
      'Tier-1 exchange listings',
      'MiCA + SEC compliance confirmed',
    ],
  },
  {
    phase: '4',
    year: '2030+',
    title: 'Universal Standard',
    active: false,
    items: [
      'TVT = universal skill settlement',
      '100M+ active users globally',
      'DAO fully self-governing',
      'National regulatory frameworks',
      '$100B+ annual tx volume',
      'Fully autonomous AI engines',
      'TVT Skills Passport = global ID',
      '$10B+ valuation achieved',
    ],
  },
]

export const COMPLIANCE = [
  { flag: '🇺🇸', region: 'USA', framework: 'SEC / FinCEN / CFTC', desc: 'TVT structured as a utility token with productivity-backed issuance. AML/KYC via tiered DID. Compliance with FinCEN money transmission rules for fiat gateways. Proactive SEC dialogue on token classification.' },
  { flag: '🇪🇺', region: 'European Union', framework: 'MiCA / GDPR / eIDAS', desc: 'Full MiCA (Markets in Crypto-Assets) framework alignment. GDPR data minimization baked into protocol design. Right-to-erasure handled via ZK-proof revocation. No personal data stored on-chain.' },
  { flag: '🏥', region: 'Healthcare', framework: 'HIPAA / FHIR / HL7', desc: 'HealthChain application built to HIPAA standards. Medical consultation data never stored on-chain — only hashed attestations. FHIR-compliant health data APIs for telemedicine integrations.' },
  { flag: '🎓', region: 'Education', framework: 'FERPA / UNESCO / ISO 21001', desc: 'Student records governed by FERPA in the US. UNESCO-aligned open credential standards for cross-border academic recognition. EduNet designed for direct university API integration.' },
  { flag: '🌍', region: 'Africa / Emerging Markets', framework: 'SEC Nigeria / FSCA / VASP', desc: 'First-mover compliance in key African markets. Nigeria SEC and South Africa FSCA frameworks aligned. Partnering with AfCFTA institutions to position TVT as the preferred intra-African settlement layer.' },
  { flag: '🔐', region: 'Privacy & Identity', framework: 'ZK-Identity by Design / W3C DID', desc: 'All user identity uses Zero-Knowledge Proofs — proving attributes without exposing raw data. Users hold their own keys. No platform data breach can compromise user identity or credentials.' },
]
