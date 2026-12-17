import {
  TOKEN_ALLOCATION_DRAFTS,
  TOKEN_FACTS,
  TOKEN_MODEL_NOTES,
  TOKENOMICS_RECOMMENDATION,
  WORK_VALUE_MODEL,
} from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionTokenomics.module.css'

export default function SectionTokenomics() {
  return (
    <section className="section" id="tokenomics" aria-labelledby="tokenomics-heading">
      <div className="container">
        <SectionHeader
          id="tokenomics"
          label="05 / TOKEN DESIGN"
          title={<>The token model is <span className="accent">not reconciled yet.</span></>}
          desc="The source pack contains useful design ideas, but it does not define one consistent, launch-ready supply and allocation schedule. The differences are shown here rather than silently choosing a version."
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
            <span className="eyebrow-chip">OPEN DECISION</span>
            <h3>Two drafts. Different economics.</h3>
          </div>
          <p>Both schedules total 100%; the ownership groups and percentages are materially different.</p>
        </div>

        <div className={styles.drafts}>
          {TOKEN_ALLOCATION_DRAFTS.map(draft => (
            <article className={styles.draft} key={draft.title}>
              <header className={styles.draftHeader}>
                <h4>{draft.title}</h4>
                <span>100% proposed</span>
              </header>

              <div
                className={styles.bar}
                role="img"
                aria-label={`${draft.title} proposed allocation: ${draft.allocations.map(item => `${item.label} ${item.pct}%`).join(', ')}`}
              >
                {draft.allocations.map(item => (
                  <span
                    key={item.label}
                    className={styles.barSegment}
                    style={{ flexBasis: `${item.pct}%`, backgroundColor: item.color }}
                    title={`${item.label}: ${item.pct}%`}
                  />
                ))}
              </div>

              <ul className={styles.legend}>
                {draft.allocations.map(item => (
                  <li key={item.label}>
                    <span className={styles.legendMark} style={{ backgroundColor: item.color }} />
                    <span className={styles.legendLabel}>{item.label}</span>
                    <strong>{item.pct}%</strong>
                  </li>
                ))}
              </ul>
              <p className={styles.citation}>{draft.citation}</p>
            </article>
          ))}
        </div>

        <div className={styles.reconcile}>
          <div className={styles.reconcileIntro}>
            <span className={styles.reconcileIcon} aria-hidden="true">!</span>
            <div>
              <h3>Reconcile before launch</h3>
              <p>These are source-document gaps, not implementation details to assume away.</p>
            </div>
          </div>
          <ul>
            {TOKEN_MODEL_NOTES.map(note => <li key={note}>{note}</li>)}
          </ul>
        </div>

        <aside className={styles.recommendation}>
          <div>
            <span className={styles.recommendationLabel}>WORKING RECOMMENDATION · NOT APPROVED</span>
            <h3>Use one capped source-of-truth schedule</h3>
            <p>{TOKENOMICS_RECOMMENDATION}</p>
          </div>
          <a href="#decisions">See the full decision register <span aria-hidden="true">→</span></a>
        </aside>

        <div className={styles.economics}>
          <article className={styles.workModel}>
            <div className={styles.modelLabel}>WORK VALUATION MODEL · ILLUSTRATIVE</div>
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
          </article>

          <aside className={styles.feeNote}>
            <span className={styles.feeEyebrow}>SUPPLY & INCENTIVES</span>
            <h3>Utility first. Scarcity claims later.</h3>
            <p>
              The whitepaper proposes activity-linked rewards, staking and partial fee burns. A cap alone does not establish value: issuance rules, unlocks, fee destinations and token demand must be specified and tested together.
            </p>
            <a href="#sources">Review the source notes <span aria-hidden="true">↗</span></a>
          </aside>
        </div>
      </div>
    </section>
  )
}
