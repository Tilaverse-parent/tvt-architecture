import { THESIS_PILLARS } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionThesis.module.css'

export default function SectionThesis() {
  return (
    <section className="section" id="thesis" aria-labelledby="thesis-heading">
      <div className="container">
        <SectionHeader
          id="thesis"
          label="01 / THE THESIS"
          title={<>The gap isn’t talent. It’s <span className="accent">portable trust.</span></>}
          desc="TVT’s source documents frame a simple problem: skill, proof, reputation and payment are fragmented across platforms. The proposal is to connect them in one user-controlled system."
        />

        <div className={styles.layout}>
          <div className={styles.grid}>
            {THESIS_PILLARS.map((item, index) => (
              <article className={styles.card} key={item.num}>
                <span className={styles.number}>{item.num}</span>
                <span className={styles.cardIndex}>FRICTION {String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>

          <aside className={styles.proposal} aria-label="TVT design proposal">
            <div className={styles.proposalTop}>
              <span className="eyebrow-chip">THE TVT PROPOSAL</span>
              <span className={styles.proposalCode}>01 — 02 — 03</span>
            </div>
            <h3>One portable thread from contribution to exchange.</h3>
            <div className={styles.flow}>
              <span>Skill</span>
              <b aria-hidden="true">→</b>
              <span>Proof</span>
              <b aria-hidden="true">→</b>
              <span>Settlement</span>
            </div>
            <p>
              A Skills Passport and Work Validation System are intended to make a completed contribution easier to verify and reuse—without putting a person’s private data on a public ledger.
            </p>
            <a href="#architecture" className={styles.textLink}>
              See how the layers fit together <span aria-hidden="true">↗</span>
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}
