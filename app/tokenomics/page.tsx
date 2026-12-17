import type { Metadata } from 'next'
import LongformLayout, { type TocItem } from '@/components/LongformLayout'
import { TOKEN_ALLOCATION, TOKEN_POLICY, WORK_VALUE_MODEL } from '@/lib/data'
import styles from '@/components/LongformContent.module.css'

export const metadata: Metadata = {
  title: 'TVT Token Design & Economics',
  description: 'TVT supply, allocation, vesting, staking, governance, utility and work valuation design.',
}

const TOC: TocItem[] = [
  { id: 'principles', label: 'Design principles' },
  { id: 'token-spec', label: 'Token specification' },
  { id: 'allocation', label: 'Supply allocation' },
  { id: 'vesting', label: 'Vesting & release' },
  { id: 'staking', label: 'Staking & rewards' },
  { id: 'work-value', label: 'Work valuation' },
  { id: 'utility', label: 'Utility & fees' },
  { id: 'governance', label: 'Governance & treasury' },
  { id: 'liquidity', label: 'Liquidity & access' },
  { id: 'risk', label: 'Risk & safeguards' },
  { id: 'denominations', label: 'Vault denominations' },
  { id: 'sustainability', label: 'Sustainability & glossary' },
]

export default function TokenomicsPage() {
  return (
    <LongformLayout
      eyebrow="TIMEVAULT TOKEN · TOKEN DESIGN"
      title="A fixed supply for verified work."
      summary="TVT is designed as a capped utility token for service settlement, validated contribution and network participation. This page brings supply, allocation, incentives, governance and work valuation into one reference model."
      toc={TOC}
    >
      <section id="principles" className={styles.section} aria-labelledby="principles-title">
        <span className={styles.eyebrow}>01 · DESIGN PRINCIPLES</span>
        <h2 id="principles-title">Trust, utility, efficiency and access.</h2>
        <div className={styles.grid2}>
          <article className={`${styles.card} ${styles.cardGold}`}><h3>Trust by design</h3><p>Token movement, task terms and program budgets are documented and verifiable.</p></article>
          <article className={`${styles.card} ${styles.cardTeal}`}><h3>Utility over speculation</h3><p>TVT is designed for work settlement, staking and defined ecosystem functions.</p></article>
          <article className={`${styles.card} ${styles.cardBlue}`}><h3>Scalable efficiency</h3><p>An EVM Layer 2 supports smaller payments while maintaining a clear settlement record.</p></article>
          <article className={styles.card}><h3>Inclusive access</h3><p>Eight decimal places support small transactions; participants can earn through contribution rather than needing to buy first.</p></article>
        </div>
      </section>

      <section id="token-spec" className={styles.section} aria-labelledby="token-spec-title">
        <span className={styles.eyebrow}>02 · TOKEN SPECIFICATION</span>
        <h2 id="token-spec-title">One canonical token on one EVM Layer 2.</h2>
        <p className={styles.sectionIntro}>TVT uses the ERC-20 standard with eight decimal places on {TOKEN_POLICY.network}. The full one-billion supply is allocated at genesis; 150 million TVT are initially circulating, with the balance held in capped allocation pools under their release schedules.</p>
        <div className={styles.statGrid}>
          <div className={styles.stat}><span className={styles.statValue}>1B</span><span className={styles.statLabel}>Fixed maximum supply</span></div>
          <div className={styles.stat}><span className={styles.statValue}>150M</span><span className={styles.statLabel}>Initial circulation · 15%</span></div>
          <div className={styles.stat}><span className={styles.statValue}>10⁻⁸</span><span className={styles.statLabel}>Smallest unit · 1 Atom</span></div>
        </div>
        <div className={`${styles.callout} ${styles.calloutTeal}`}>
          <p><strong>Supply rule:</strong> {TOKEN_POLICY.issuance} Governance can manage release timing and budgets without increasing the cap.</p>
        </div>
      </section>

      <section id="allocation" className={styles.section} aria-labelledby="allocation-title">
        <span className={styles.eyebrow}>03 · ALLOCATION</span>
        <h2 id="allocation-title">A transparent 100% distribution.</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr><th>Pool</th><th>Share</th><th>TVT</th><th>Purpose</th></tr></thead>
            <tbody>
              {TOKEN_ALLOCATION.map(item => (
                <tr key={item.label}>
                  <td><strong>{item.label}</strong></td>
                  <td>{item.pct}%</td>
                  <td>{item.amount}</td>
                  <td>{item.detail}</td>
                </tr>
              ))}
              <tr><td><strong>Total</strong></td><td><strong>100%</strong></td><td><strong>1,000M TVT</strong></td><td>Fixed maximum supply</td></tr>
            </tbody>
          </table>
        </div>
        <p>The Community & Skill-to-Earn pool funds verified work rewards, education programs, grants and contributor incentives. The network pool funds validator and staking programs under published release budgets.</p>
      </section>

      <section id="vesting" className={styles.section} aria-labelledby="vesting-title">
        <span className={styles.eyebrow}>04 · VESTING & RELEASE</span>
        <h2 id="vesting-title">Long-term alignment and measured distribution.</h2>
        <div className={styles.grid2}>
          <article className={styles.card}><h3>Team & founders · 150M</h3><p>Four-year vesting with a twelve-month cliff, followed by linear release. This aligns core contributors with long-term execution.</p></article>
          <article className={styles.card}><h3>Partners & advisors · 100M</h3><p>Quarterly releases over two years, tied to documented milestones and contribution terms.</p></article>
          <article className={styles.card}><h3>Community & work rewards · 400M</h3><p>Released by epoch against validated activity and a published annual budget.</p></article>
          <article className={styles.card}><h3>Network incentives · 200M</h3><p>Distributed to validators, delegators and approved network programs according to published performance rules.</p></article>
        </div>
        <div className={styles.callout}>
          <p><strong>Release discipline:</strong> each pool has a public balance, release schedule and purpose. Burns permanently reduce circulating supply; they do not create replacement tokens.</p>
        </div>
      </section>

      <section id="staking" className={styles.section} aria-labelledby="staking-title">
        <span className={styles.eyebrow}>05 · STAKING & REWARDS</span>
        <h2 id="staking-title">Rewards follow participation, not a promised rate.</h2>
        <div className={styles.grid3}>
          <article className={styles.card}><h3>Validators</h3><p>Operate network infrastructure and earn from the capped network pool based on uptime, integrity and validation performance.</p></article>
          <article className={styles.card}><h3>Delegators</h3><p>Delegate TVT to a validator and receive a share of actual pool distributions after network costs and penalties.</p></article>
          <article className={styles.card}><h3>Contributors & reviewers</h3><p>Earn work payments or small validation rewards when tasks and reviews meet the published criteria.</p></article>
        </div>
        <p>{TOKEN_POLICY.staking} Reward distributions are limited by the 200M network-incentive allocation; no fixed APY or guaranteed return is offered.</p>
      </section>

      <section id="work-value" className={styles.section} aria-labelledby="work-value-title">
        <span className={styles.eyebrow}>06 · WORK VALUATION MODEL</span>
        <h2 id="work-value-title">A reference for transparent rate-setting.</h2>
        <p className={styles.sectionIntro}>The model makes the drivers of a work-rate estimate explicit. The task contract still records the agreed price and acceptance criteria.</p>
        <div className={styles.formula}>{WORK_VALUE_MODEL.formula}</div>
        <dl className={styles.definitionList}>
          {WORK_VALUE_MODEL.factors.map(factor => (
            <div key={factor.key}><dt>{factor.key} · {factor.label}</dt><dd>{factor.detail}</dd></div>
          ))}
        </dl>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr><th>Example role</th><th>Illustrative calculation</th><th>Reference rate</th></tr></thead>
            <tbody>
              {WORK_VALUE_MODEL.examples.map(example => (
                <tr key={example.role}><td><strong>{example.role}</strong></td><td><code>{example.calculation}</code></td><td>{example.result}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={`${styles.callout} ${styles.calloutBlue}`}><p><strong>Use with care:</strong> {WORK_VALUE_MODEL.caveat}</p></div>
      </section>

      <section id="utility" className={styles.section} aria-labelledby="utility-title">
        <span className={styles.eyebrow}>07 · UTILITY & FEES</span>
        <h2 id="utility-title">Payment, participation and integrations.</h2>
        <div className={styles.grid2}>
          <article className={styles.card}><h3>Gigs & services</h3><p>Contributors receive payment against task agreements and validated deliverables.</p></article>
          <article className={styles.card}><h3>Subscriptions</h3><p>Optional recurring payments can support learning resources, premium tools and marketplace services.</p></article>
          <article className={styles.card}><h3>Microtransactions</h3><p>Fractional token units support small-value services, tips and pay-per-use interactions.</p></article>
          <article className={styles.card}><h3>Later integrations</h3><p>Wallets, marketplaces, lending and liquidity protocols can connect as product and risk controls mature.</p></article>
        </div>
        <div className={`${styles.callout} ${styles.calloutTeal}`}>
          <p><strong>Fee rule:</strong> the fee is shown before a task is accepted. {TOKEN_POLICY.feeBurn}</p>
        </div>
      </section>

      <section id="governance" className={styles.section} aria-labelledby="governance-title">
        <span className={styles.eyebrow}>08 · GOVERNANCE & TREASURY</span>
        <h2 id="governance-title">Community input with clear safety rails.</h2>
        <ol className={styles.numberedList}>
          <li><strong>Bootstrap:</strong> a disclosed operational council uses multisignature controls and timelocks for routine launch administration.</li>
          <li><strong>Hybrid participation:</strong> TVT holders vote on protocol and treasury proposals; verified contributors provide structured input on work and credential policies.</li>
          <li><strong>DAO stewardship:</strong> public proposals, on-chain votes, treasury reporting and post-decision review support wider community participation.</li>
        </ol>
        <p>{TOKEN_POLICY.governance} Cross-chain voting is not part of the single-chain reference system.</p>
      </section>

      <section id="liquidity" className={styles.section} aria-labelledby="liquidity-title">
        <span className={styles.eyebrow}>09 · LIQUIDITY & ACCESS</span>
        <h2 id="liquidity-title">Access through earning, learning and compliant exchange.</h2>
        <div className={styles.grid3}>
          <article className={styles.card}><h3>Earn through work</h3><p>Contributors can receive TVT for completed services and validated tasks without an upfront token purchase.</p></article>
          <article className={styles.card}><h3>Participate in programs</h3><p>Learning activities, bug reports, community work and referrals can be rewarded from published community budgets.</p></article>
          <article className={styles.card}><h3>Exchange where available</h3><p>Wallet, fiat and market access depend on the relevant provider and jurisdiction. No fixed token price or guaranteed liquidity is implied.</p></article>
        </div>
        <p>Liquidity bootstrapping and professional market-making can be considered under transparent terms and within a governed treasury budget. TVT uses vesting and voting safeguards rather than transfer taxes or wallet holding caps.</p>
      </section>

      <section id="risk" className={styles.section} aria-labelledby="risk-title">
        <span className={styles.eyebrow}>10 · RISK & SAFEGUARDS</span>
        <h2 id="risk-title">Protect the worker, the network and the treasury.</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr><th>Risk</th><th>Design control</th></tr></thead>
            <tbody>
              <tr><td><strong>Volatility & liquidity</strong></td><td>Use an agreed stable unit of account for work; explain token conversion and provide clear settlement terms.</td></tr>
              <tr><td><strong>Fraud & review abuse</strong></td><td>Published criteria, reviewer accountability, human appeals, evidence minimization and documented dispute handling.</td></tr>
              <tr><td><strong>Regulatory scope</strong></td><td>Jurisdiction-specific review for token distribution, payments, KYC/AML, custody, taxes and worker protections.</td></tr>
              <tr><td><strong>Smart-contract risk</strong></td><td>Threat modeling, formal testing, independent review, a vulnerability-disclosure program and operational key controls.</td></tr>
              <tr><td><strong>Governance & treasury</strong></td><td>Public budgets, timelocked execution, multisignature controls and concentration safeguards.</td></tr>
              <tr><td><strong>Operational failure</strong></td><td>Monitoring, backups, incident response and a recovery process for service and credential access.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="denominations" className={styles.section} aria-labelledby="denominations-title">
        <span className={styles.eyebrow}>11 · FRACTIONAL UNITS</span>
        <h2 id="denominations-title">Time-themed names for small units.</h2>
        <p>The token contract uses eight decimal places. These themed labels are an optional display convention for human-readable amounts.</p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr><th>Display name</th><th>TVT value</th><th>Use</th></tr></thead>
            <tbody>
              <tr><td><strong>Vault</strong></td><td>1 TVT</td><td>Whole token unit</td></tr>
              <tr><td><strong>Chronicle</strong></td><td>0.1 TVT</td><td>Large fractional unit</td></tr>
              <tr><td><strong>Epoch</strong></td><td>0.01 TVT</td><td>Service and payment fraction</td></tr>
              <tr><td><strong>Moment</strong></td><td>0.001 TVT</td><td>Fine-grained settlement</td></tr>
              <tr><td><strong>Second</strong></td><td>0.0001 TVT</td><td>Small payment fraction</td></tr>
              <tr><td><strong>Tick</strong></td><td>0.00001 TVT</td><td>Micro-unit</td></tr>
              <tr><td><strong>Pulse</strong></td><td>0.000001 TVT</td><td>Micro-unit</td></tr>
              <tr><td><strong>Atom</strong></td><td>0.00000001 TVT</td><td>Smallest on-chain unit</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="sustainability" className={styles.section} aria-labelledby="sustainability-title">
        <span className={styles.eyebrow}>12 · SUSTAINABILITY & GLOSSARY</span>
        <h2 id="sustainability-title">A durable work economy.</h2>
        <div className={styles.grid2}>
          <article className={styles.card}><h3>Treasury stewardship</h3><p>Governed reserves support security, grants, infrastructure and integrations within the 150M treasury allocation.</p></article>
          <article className={styles.card}><h3>Energy efficiency</h3><p>An EVM Layer-2 settlement system avoids building a separate proof-of-work chain. Environmental programs should report measurable outcomes.</p></article>
          <article className={styles.card}><h3>Risk-aware scaling</h3><p>New utility and financial integrations follow product testing, legal scope and security review.</p></article>
          <article className={styles.card}><h3>Long-range vision</h3><p>Over time, portable contribution records may support cross-industry work and learning wherever users have a reason to share them.</p></article>
        </div>
        <dl className={styles.definitionList}>
          <div><dt>TVT</dt><dd>TimeVault Token, the service and network token in this design.</dd></div>
          <div><dt>Micro-unit</dt><dd>A fractional TVT amount used for small payments.</dd></div>
          <div><dt>DAO</dt><dd>A community process for protocol and treasury governance.</dd></div>
          <div><dt>Fee burn</dt><dd>Permanent removal of a defined portion of protocol fee revenue.</dd></div>
        </dl>
      </section>
    </LongformLayout>
  )
}
