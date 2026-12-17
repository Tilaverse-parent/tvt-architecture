import Link from 'next/link'
import { TOKEN_ALLOCATION, TOKEN_FACTS, TOKEN_POLICY, WORK_VALUE_MODEL } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionTokenomics.module.css'

export default function SectionTokenomics() {
  return (
    <section className="section" id="tokenomics" aria-labelledby="tokenomics-heading">
      <div className="container">
        <SectionHeader
          id="tokenomics"
          label="05 / TOKEN DESIGN"
          title={<>A capped token for <span className="accent">work, network and growth.</span></>}
          desc="TVT has one fixed supply schedule, one canonical EVM settlement design and a transparent release policy for community and network rewards."
        />

        <div className={styles.facts}>
          {TOKEN_FACTS.map(fact => (
            <article className={styles.fact} key={fact.unit}>
              <span className={styles.factValue}>{fact.value}</span>
              <span className={styles.factUnit}>{fact.unit}</span>
              <span className={styles.factSource}>{fact.source}</span>
            </article>
          ))}
        </div>

        <div className={styles.allocationHeading}>
          <div>
            <span className="eyebrow-chip">FIXED SUPPLY · 100%</span>
            <h3>One allocation schedule</h3>
          </div>
          <p>The entire 1B supply is assigned to five transparent program pools at genesis.</p>
        </div>

        <div className={styles.allocationList}>
          {TOKEN_ALLOCATION.map(item => (
            <article className={styles.allocation} key={item.label}>
              <div className={styles.allocationMain}>
                <div className={styles.allocationTitle}>
                  <span className={styles.legendMark} style={{ backgroundColor: item.color }} aria-hidden="true" />
                  <div>
                    <h4>{item.label}</h4>
                    <p>{item.detail}</p>
                  </div>
                </div>
                <strong className={styles.amount}>{item.amount}</strong>
                <strong className={styles.percent}>{item.pct}%</strong>
              </div>
              <div className={styles.bar} aria-hidden="true">
                <span style={{ width: `${item.pct}%`, backgroundColor: item.color }} />
              </div>
            </article>
          ))}
        </div>

        <div className={styles.policyGrid}>
          <article className={styles.policy}>
            <span className={styles.policyEyebrow}>TOKEN POLICY</span>
            <h3>Predictable supply. Useful rewards.</h3>
            <dl className={styles.policyList}>
              <div><dt>Settlement</dt><dd>{TOKEN_POLICY.network}</dd></div>
              <div><dt>Launch circulation</dt><dd>{TOKEN_POLICY.launchCirculation}</dd></div>
              <div><dt>Issuance</dt><dd>{TOKEN_POLICY.issuance}</dd></div>
              <div><dt>Fees</dt><dd>{TOKEN_POLICY.feeBurn}</dd></div>
              <div><dt>Staking</dt><dd>{TOKEN_POLICY.staking}</dd></div>
              <div><dt>Governance</dt><dd>{TOKEN_POLICY.governance}</dd></div>
            </dl>
            <Link href="/tokenomics" className={styles.textLink}>Explore full token design <span aria-hidden="true">→</span></Link>
          </article>

          <article className={styles.workModel}>
            <span className={styles.modelLabel}>WORK VALUATION REFERENCE</span>
            <div className={styles.formula}>{WORK_VALUE_MODEL.formula}</div>
            <p className={styles.modelCaveat}>{WORK_VALUE_MODEL.caveat}</p>
            <dl className={styles.factors}>
              {WORK_VALUE_MODEL.factors.map(factor => (
                <div className={styles.factor} key={factor.key}>
                  <dt><b>{factor.key}</b>{factor.label}</dt>
                  <dd>{factor.detail}</dd>
                </div>
              ))}
            </dl>
            <div className={styles.examples}>
              <h4>Illustrative examples</h4>
              {WORK_VALUE_MODEL.examples.map(example => (
                <div className={styles.example} key={example.role}>
                  <span>{example.role}</span>
                  <code>{example.calculation}</code>
                  <strong>{example.result}</strong>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
