import { DECISION_REGISTER } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionDecisions.module.css'

export default function SectionDecisions() {
  return (
    <section className="section section-alt" id="decisions" aria-labelledby="decisions-heading">
      <div className="container">
        <SectionHeader
          id="decisions"
          label="09 / DECISION REGISTER"
          title={<>Recommended path. <span className="accent">Sign-off still required.</span></>}
          desc="These are conservative working recommendations to carry into a single TVT specification—not claims that the team has approved them. Each item names the evidence needed to close it."
        />

        <aside className={styles.notice}>
          <span className={styles.noticeMark} aria-hidden="true">!</span>
          <p>
            <strong>What this update can close:</strong> source misstatements and presentation gaps. Product-owner approval, current project evidence, independent legal advice and security reviews cannot be inferred from the supplied PDFs.
          </p>
        </aside>

        <ol className={styles.grid}>
          {DECISION_REGISTER.map(item => (
            <li className={styles.card} key={item.num}>
              <div className={styles.cardTop}>
                <span className={styles.number}>{item.num}</span>
                <span className={styles.area}>{item.area}</span>
              </div>
              <h3>{item.title}</h3>
              <div className={styles.details}>
                <p><strong>Source gap</strong>{item.evidence}</p>
                <p className={styles.recommendation}><strong>Recommended resolution</strong>{item.recommendation}</p>
                <p className={styles.closeWhen}><strong>Close when</strong>{item.closeWhen}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
