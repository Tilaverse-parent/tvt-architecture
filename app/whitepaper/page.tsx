import type { Metadata } from 'next'
import Link from 'next/link'
import LongformLayout, { type TocItem } from '@/components/LongformLayout'
import styles from '@/components/LongformContent.module.css'

export const metadata: Metadata = {
  title: 'TVT Whitepaper — Product & Architecture',
  description: 'The TVT product thesis, Work Validation System, Skills Passport, reference architecture, use cases and operating principles.',
}

const TOC: TocItem[] = [
  { id: 'executive-summary', label: 'Executive summary' },
  { id: 'problem', label: 'The problem' },
  { id: 'solution', label: 'The TVT solution' },
  { id: 'validation', label: 'Work validation & Skills Passport' },
  { id: 'use-cases', label: 'Use cases' },
  { id: 'architecture', label: 'Reference architecture' },
  { id: 'token-economy', label: 'Token economy' },
  { id: 'governance', label: 'Governance' },
  { id: 'ecosystem', label: 'Ecosystem & adoption' },
  { id: 'roadmap', label: 'Roadmap horizons' },
  { id: 'trust', label: 'Security, privacy & risk' },
  { id: 'positioning', label: 'Positioning & glossary' },
]

const ROADMAP = [
  {
    year: '2025 · FOUNDATION',
    title: 'Concept & MVP',
    summary: 'Prove a focused Skill-to-Earn flow and define the trust layer.',
    items: ['Task agreements and payment flow', 'Work Validation System and Skills Passport', 'Early freelance, learning and creative workflows', 'Token and governance specification'],
  },
  {
    year: '2026–2027 · PILOT & ASSURANCE',
    title: 'Partner pilots & security',
    summary: 'Test the product in consent-based pilots and harden the operating model.',
    items: ['Named pilot partners and measurable outcomes', 'EVM Layer-2 settlement architecture', 'Privacy, legal and security reviews', 'Treasury controls and dispute handling'],
  },
  {
    year: '2028–2030 · EVIDENCE-LED EXPANSION',
    title: 'Integrations & adoption',
    summary: 'Expand where repeat use, safety and unit economics support it.',
    items: ['Marketplace and learning integrations', 'Portable credentials and access controls', 'Regional payment and wallet connections', 'Published reliability and safety indicators'],
  },
  {
    year: '2030+ · LONG-TERM VISION',
    title: 'Interoperable skills economy',
    summary: 'Connect portable proof and fair settlement across more industries.',
    items: ['Broader service exchange where legally appropriate', 'Community governance with clear safeguards', 'Long-lived skills records controlled by contributors', 'Incentives backed by demonstrated utility'],
  },
]

export default function WhitepaperPage() {
  return (
    <LongformLayout
      eyebrow="TIMEVAULT TOKEN · PRODUCT & SYSTEM DESIGN"
      title="Portable proof for human work."
      summary="TVT is a reference design for linking agreed work, human-centred validation, portable credentials and service settlement. This web whitepaper brings the product thesis, architecture, use cases and operating principles into one readable guide."
      toc={TOC}
    >
      <section id="executive-summary" className={styles.section} aria-labelledby="executive-summary-title">
        <span className={styles.eyebrow}>01 · THE THESIS</span>
        <h2 id="executive-summary-title">Skills create value. Proof should travel with them.</h2>
        <p className={styles.sectionIntro}>
          TimeVault Token connects a contributor’s skills and completed work to a portable record of evidence and a clear path to settlement. The system is intended to help people carry relevant trust between marketplaces, teams and institutions without putting their private lives on a public ledger.
        </p>
        <div className={styles.grid3}>
          <article className={`${styles.card} ${styles.cardGold}`}>
            <h3>Trust by design</h3>
            <p>Work agreements, evidence and review criteria are visible before a task begins.</p>
          </article>
          <article className={`${styles.card} ${styles.cardTeal}`}>
            <h3>Utility over speculation</h3>
            <p>The token supports service settlement and participation in the network’s defined programs.</p>
          </article>
          <article className={`${styles.card} ${styles.cardBlue}`}>
            <h3>Portable by default</h3>
            <p>Contributors choose which attestations to share and with whom.</p>
          </article>
        </div>
      </section>

      <section id="problem" className={styles.section} aria-labelledby="problem-title">
        <span className={styles.eyebrow}>02 · THE FRICTION</span>
        <h2 id="problem-title">Work is global. Credentials and payment still feel local.</h2>
        <div className={styles.grid2}>
          <article className={styles.card}>
            <h3>Fragmented credentials</h3>
            <p>Qualifications, work samples and references live in separate systems, making it difficult to carry a trusted record between opportunities.</p>
          </article>
          <article className={styles.card}>
            <h3>Repeated verification</h3>
            <p>Clients and institutions often repeat checks because a contribution’s scope, evidence and acceptance criteria are not portable.</p>
          </article>
          <article className={styles.card}>
            <h3>Intermediated marketplaces</h3>
            <p>Centralized platforms can constrain worker relationships, payment options and reuse of reputation outside the original service.</p>
          </article>
          <article className={styles.card}>
            <h3>Cross-border friction</h3>
            <p>Currency conversion, access to payment rails and settlement delays can make smaller international service transactions harder to coordinate.</p>
          </article>
        </div>
      </section>

      <section id="solution" className={styles.section} aria-labelledby="solution-title">
        <span className={styles.eyebrow}>03 · THE TVT FLOW</span>
        <h2 id="solution-title">Agree. Contribute. Verify. Settle.</h2>
        <p className={styles.sectionIntro}>
          TVT treats a work transaction as a connected service flow rather than a token transfer alone. Each step has a clear participant, an explicit action and a record that can support the next step.
        </p>
        <ol className={styles.steps}>
          <li><div><h3>Agree the work</h3><p>Define scope, deliverables, acceptance criteria, evidence and payment terms.</p></div></li>
          <li><div><h3>Complete the contribution</h3><p>The worker delivers the agreed service, learning outcome or creative work.</p></div></li>
          <li><div><h3>Review the evidence</h3><p>A client, peer or qualified issuer assesses the result against the criteria.</p></div></li>
          <li><div><h3>Settle and record</h3><p>Payment follows the agreement; a consented proof can update the contributor’s Skills Passport.</p></div></li>
        </ol>
      </section>

      <section id="validation" className={styles.section} aria-labelledby="validation-title">
        <span className={styles.eyebrow}>04 · WORK VALIDATION SYSTEM</span>
        <h2 id="validation-title">A human-centred trust layer.</h2>
        <p className={styles.sectionIntro}>
          The Work Validation System (WVS) brings together evidence, qualified review and portable reputation. It is designed to make a completed contribution easier to understand and reuse—not to replace professional judgment with a single score.
        </p>
        <div className={styles.grid2}>
          <article className={styles.card}>
            <h3>Proof of skill</h3>
            <p>Task outputs, peer ratings, credentials and institutional attestations can provide different forms of evidence. The record identifies what was assessed and by whom.</p>
          </article>
          <article className={styles.card}>
            <h3>Reputation with context</h3>
            <p>Ratings are tied to work type and reviewed outcomes, so a person is not reduced to one universal score.</p>
          </article>
          <article className={styles.card}>
            <h3>Human review and appeal</h3>
            <p>Automation can assist with duplicate submissions or anomaly detection. A human reviewer handles consequential disputes, corrections and appeals.</p>
          </article>
          <article className={styles.card}>
            <h3>Contributor-controlled sharing</h3>
            <p>A Skills Passport holds attestations that a contributor can present selectively. Raw identity details and confidential work remain off-chain by default.</p>
          </article>
        </div>
        <div className={`${styles.callout} ${styles.calloutTeal}`}>
          <p><strong>Operating principle:</strong> publish the criteria, collect only the minimum evidence needed, make correction possible and keep sensitive records under appropriate access controls.</p>
        </div>
      </section>

      <section id="use-cases" className={styles.section} aria-labelledby="use-cases-title">
        <span className={styles.eyebrow}>05 · SERVICE EXCHANGE</span>
        <h2 id="use-cases-title">One proof-and-payment flow, many kinds of work.</h2>
        <p className={styles.sectionIntro}>The following are designed use cases. Each requires its own partners, product rules and user protections.</p>
        <div className={styles.grid3}>
          <article className={styles.card}><h3>Freelance & gig work</h3><p>Agree a project, submit a deliverable, receive a review and carry a verified work record to the next client.</p></article>
          <article className={styles.card}><h3>Peer-to-peer education</h3><p>Tutors can document lessons delivered and learners can retain portable evidence of skills practiced or achieved.</p></article>
          <article className={styles.card}><h3>Creative work</h3><p>Artists and designers can connect a service agreement, proof of delivery and payment terms to a transparent record.</p></article>
          <article className={styles.card}><h3>Enterprise workforce</h3><p>Teams can use structured attestations to support onboarding, project staffing and recognition of completed work.</p></article>
          <article className={styles.card}><h3>Professional services</h3><p>Specialist services can use stronger issuer checks and access controls suited to the profession and jurisdiction.</p></article>
          <article className={styles.card}><h3>Marketplace integrations</h3><p>Wallets, learning systems and service platforms can connect through modular APIs and consented credential sharing.</p></article>
          <article className={styles.card}><h3>Healthcare & regulated services</h3><p>A partner-led service flow could connect appointments, proof of professional credentials and settlement. Sensitive health information stays outside the public ledger, with jurisdiction-specific safeguards.</p></article>
          <article className={styles.card}><h3>Financial access & remittances</h3><p>Wallet, payment and remittance providers could connect earned TVT to local financial rails where permitted. Access depends on providers, local law and product controls.</p></article>
          <article className={styles.card}><h3>Commerce & everyday services</h3><p>Merchants could choose to accept TVT for eligible goods or services. The design does not imply broad merchant acceptance or a fixed token value.</p></article>
        </div>
        <div className={`${styles.callout} ${styles.calloutBlue}`}>
          <p><strong>Illustrative journey:</strong> a remote developer agrees a scope and milestone with a client, submits the work, receives a human review and gets paid. The developer may then share a minimal completion attestation with another prospective client.</p>
        </div>
      </section>

      <section id="architecture" className={styles.section} aria-labelledby="architecture-title">
        <span className={styles.eyebrow}>06 · TECHNICAL REFERENCE</span>
        <h2 id="architecture-title">A modular EVM Layer-2 system.</h2>
        <p className={styles.sectionIntro}>
          The canonical reference uses an ERC-20 token on one Ethereum-compatible Layer 2. A modular application keeps personal information and large work artifacts off-chain, while settlement contracts record only the minimum data needed to verify an agreement and payment.
        </p>
        <div className={styles.grid2}>
          <article className={styles.card}><h3>Settlement layer</h3><p>Token transfers, task escrow and settlement use one canonical network and a familiar wallet standard.</p></article>
          <article className={styles.card}><h3>Protocol layer</h3><p>Separate contracts handle token policy, work agreements, approved attestations, staking and treasury controls.</p></article>
          <article className={styles.card}><h3>Application layer</h3><p>Contributor, client and reviewer interfaces coordinate task creation, evidence submission, review and payment.</p></article>
          <article className={styles.card}><h3>Privacy layer</h3><p>Encrypted off-chain storage, access controls and selective proofs keep personal and confidential content out of public transactions.</p></article>
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr><th>Module</th><th>Purpose</th><th>Primary safeguard</th></tr></thead>
            <tbody>
              <tr><td><strong>TVT token</strong></td><td>Settlement and participation in capped programs</td><td>Fixed maximum supply and public balances</td></tr>
              <tr><td><strong>Task escrow</strong></td><td>Holds agreed payment until delivery and review</td><td>Explicit terms, timeout and dispute path</td></tr>
              <tr><td><strong>Attestation registry</strong></td><td>Records minimal credential references</td><td>Consent, issuer identity and revocation</td></tr>
              <tr><td><strong>Staking & rewards</strong></td><td>Distributes network rewards from the allocated pool</td><td>Published budgets and performance rules</td></tr>
              <tr><td><strong>Treasury & governance</strong></td><td>Funds protocol operations and ecosystem programs</td><td>Timelocks, reporting and staged voting</td></tr>
            </tbody>
          </table>
        </div>
        <div className={styles.pillRow}><span className={styles.pill}>ERC-20</span><span className={styles.pill}>EVM Layer 2</span><span className={styles.pill}>Task escrow</span><span className={styles.pill}>Selective disclosure</span><span className={styles.pill}>Human review</span></div>
        <div className={`${styles.callout} ${styles.calloutBlue}`}>
          <p><strong>Network boundary:</strong> consensus and settlement security come from the selected Layer 2 and its underlying design. This reference does not add a custom DPoS/BFT chain or claim a throughput target; performance should be measured on the chosen network.</p>
        </div>
      </section>

      <section id="token-economy" className={styles.section} aria-labelledby="token-economy-title">
        <span className={styles.eyebrow}>07 · TOKEN ECONOMY</span>
        <h2 id="token-economy-title">A fixed cap, allocated for use.</h2>
        <p className={styles.sectionIntro}>TVT has a maximum supply of 1 billion tokens, with 150 million in initial circulation. The remaining allocation is released through defined program pools rather than new minting.</p>
        <div className={styles.statGrid}>
          <div className={styles.stat}><span className={styles.statValue}>1B</span><span className={styles.statLabel}>Maximum supply</span></div>
          <div className={styles.stat}><span className={styles.statValue}>150M</span><span className={styles.statLabel}>Initial circulation</span></div>
          <div className={styles.stat}><span className={styles.statValue}>8</span><span className={styles.statLabel}>Decimal places</span></div>
        </div>
        <p>Community work rewards and staking incentives are paid from their capped allocations. Two percent of protocol fees are burned; remaining fee budgets support settlement operations and the governed treasury. Staking returns vary with participation and are not fixed.</p>
        <p><Link href="/tokenomics">Explore token design and economics →</Link></p>
      </section>

      <section id="governance" className={styles.section} aria-labelledby="governance-title">
        <span className={styles.eyebrow}>08 · GOVERNANCE</span>
        <h2 id="governance-title">Progressive participation, bounded authority.</h2>
        <p className={styles.sectionIntro}>The governance model starts with transparent operational controls and broadens participation as the network matures. The supply cap remains fixed in every phase.</p>
        <div className={styles.grid3}>
          <article className={styles.card}><h3>Bootstrap</h3><p>A disclosed multisignature council handles launch operations, with timelocks, public proposals and a bounded emergency process.</p></article>
          <article className={styles.card}><h3>Hybrid participation</h3><p>Token holders vote on treasury and protocol proposals; verified contributors add domain expertise and earned reputation.</p></article>
          <article className={styles.card}><h3>Community stewardship</h3><p>Voting, transparent execution and independent monitoring broaden as participation and operating safeguards mature.</p></article>
        </div>
        <ol className={styles.numberedList}>
          <li>Community discussion and proposal drafting.</li>
          <li>Technical, economic and legal review of the proposed change.</li>
          <li>On-chain vote with a public deliberation window.</li>
          <li>Timelocked execution and post-change monitoring.</li>
        </ol>
      </section>

      <section id="ecosystem" className={styles.section} aria-labelledby="ecosystem-title">
        <span className={styles.eyebrow}>09 · ECOSYSTEM & ADOPTION</span>
        <h2 id="ecosystem-title">Build trust through useful local networks.</h2>
        <div className={styles.grid2}>
          <article className={styles.card}><h3>Contributor onboarding</h3><p>Starter tasks, tutorials, referrals and community bounties help participants learn the workflow and earn through verified contributions.</p></article>
          <article className={styles.card}><h3>Skill Validation Hubs</h3><p>Experienced mentors, educators and professional associations can help review early work and issue appropriately scoped attestations.</p></article>
          <article className={styles.card}><h3>Platform integrations</h3><p>Freelance marketplaces, learning providers, enterprise HR systems and wallets can connect through defined interfaces.</p></article>
          <article className={styles.card}><h3>Regional experience</h3><p>Language, payment access and local service norms inform onboarding and settlement across African, Asian and Latin American markets.</p></article>
        </div>
      </section>

      <section id="roadmap" className={styles.section} aria-labelledby="roadmap-title">
        <span className={styles.eyebrow}>10 · ROADMAP HORIZONS</span>
        <h2 id="roadmap-title">Stage expansion around evidence.</h2>
        <p className={styles.sectionIntro}>The dates are planning horizons, not release commitments or evidence of completed work. The sequence moves from a focused service workflow toward broader integrations only as product, safety and operating evidence supports expansion.</p>
        <div className={styles.timeline}>
          {ROADMAP.map(phase => (
            <article className={styles.timelineItem} key={phase.year}>
              <span>{phase.year}</span>
              <h3>{phase.title}</h3>
              <p>{phase.summary}</p>
              <ul>{phase.items.map(item => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section id="trust" className={styles.section} aria-labelledby="trust-title">
        <span className={styles.eyebrow}>11 · SECURITY, PRIVACY & RISK</span>
        <h2 id="trust-title">Design for recourse and resilience.</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr><th>Risk area</th><th>Design response</th></tr></thead>
            <tbody>
              <tr><td><strong>Market volatility</strong></td><td>Use a stable unit of account for task agreements; make token settlement choice explicit.</td></tr>
              <tr><td><strong>Work fraud</strong></td><td>Use criteria-based review, reviewer accountability, correction and appeal processes.</td></tr>
              <tr><td><strong>Regulation</strong></td><td>Apply jurisdiction-specific token, payment, AML/KYC, privacy and worker-protection rules.</td></tr>
              <tr><td><strong>Technical failure</strong></td><td>Threat modeling, independent reviews, formal testing, key controls and incident response.</td></tr>
              <tr><td><strong>Operational continuity</strong></td><td>Redundant infrastructure, public service status and a tested recovery procedure.</td></tr>
              <tr><td><strong>Governance capture</strong></td><td>Timelocks, transparent treasury reporting and guardrails on voting concentration.</td></tr>
            </tbody>
          </table>
        </div>
        <div className={`${styles.callout} ${styles.calloutBlue}`}>
          <p><strong>Sector protection:</strong> healthcare, education and other regulated services use separate data controls, qualified partners and jurisdiction-specific review. The architecture does not treat a technical design as a certification.</p>
        </div>
      </section>

      <section id="positioning" className={styles.section} aria-labelledby="positioning-title">
        <span className={styles.eyebrow}>12 · POSITIONING & TERMS</span>
        <h2 id="positioning-title">A work-centered value layer.</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr><th>Category</th><th>Typical focus</th><th>TVT design emphasis</th></tr></thead>
            <tbody>
              <tr><td><strong>Digital stores of value</strong></td><td>Scarcity and settlement</td><td>Connect a completed contribution to reusable proof and payment</td></tr>
              <tr><td><strong>Smart-contract platforms</strong></td><td>General-purpose applications</td><td>Apply programmable agreements to work and credentials</td></tr>
              <tr><td><strong>Community tokens</strong></td><td>Social participation and culture</td><td>Reward validated service and contributor participation</td></tr>
              <tr><td><strong>Gig-payment systems</strong></td><td>Service payment or a single labor vertical</td><td>Combine payment with portable work evidence and reputation</td></tr>
            </tbody>
          </table>
        </div>
        <dl className={styles.definitionList}>
          <div><dt>Skill-to-Earn</dt><dd>TVT’s service model for rewarding verified contributions.</dd></div>
          <div><dt>Work Validation System</dt><dd>The process for defining evidence, reviewing work and recording outcomes.</dd></div>
          <div><dt>Skills Passport</dt><dd>A contributor-controlled collection of portable skill and work attestations.</dd></div>
          <div><dt>Decentralized identity</dt><dd>Identifiers and proofs designed to reduce reliance on a single identity provider.</dd></div>
          <div><dt>Staking</dt><dd>Locking TVT under published network participation and reward rules.</dd></div>
          <div><dt>DAO</dt><dd>A community governance process for protocol and treasury proposals.</dd></div>
        </dl>
      </section>
    </LongformLayout>
  )
}
