import { ROADMAP_PHASES, TRUST_PILLARS } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionRoadmap.module.css'

export default function SectionRoadmap() {
  return (
    <>
      <section className="section" id="roadmap" aria-labelledby="roadmap-heading">
        <div className="container">
          <SectionHeader
            id="roadmap"
            label="07 / EXECUTION PATH"
            title={<>Build from first pilot to <span className="accent">durable network.</span></>}
            desc="A four-stage planning horizon moves from a focused service workflow to integrations, evidence-led expansion and long-term ecosystem infrastructure."
          />

          <div className={styles.timeline}>
            {ROADMAP_PHASES.map(phase => (
              <article className={styles.phase} key={phase.phase}>
                <div className={styles.phaseTop}>
                  <span className={styles.phaseIndex}>{phase.phase}</span>
                  <span className={styles.phaseYear}>{phase.year}</span>
                </div>
                <h3>{phase.title}</h3>
                <span className={styles.phaseStatus}>{phase.status}</span>
                <ul>
                  {phase.items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>

          <p className={styles.roadmapNote}>
            Planning only: dates and status labels describe proposed horizons, not completed work or delivery commitments. Expand only after the previous stage demonstrates participant value, reliable operations and sustainable unit economics.
          </p>
        </div>
      </section>

      <section className="section section-alt" id="trust" aria-labelledby="trust-heading">
        <div className="container">
          <SectionHeader
            id="trust"
            label="08 / TRUST, SAFETY & COMPLIANCE"
            title={<>Trust is built into <span className="accent">every layer.</span></>}
            desc="Privacy, legal scope, sector safeguards and security controls shape the TVT product from task creation through settlement and credential sharing."
          />

          <div className={styles.trustGrid}>
            {TRUST_PILLARS.map(item => (
              <article className={styles.trustCard} key={item.num}>
                <span className={styles.trustNum}>{item.num}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <aside className={styles.trustNotice}>
            <span className={styles.noticeMark} aria-hidden="true">i</span>
            <p>
              <strong>Operating standard:</strong> apply jurisdiction-specific legal review, independent security testing, privacy-by-design, clear data-controller responsibilities and accessible user protections before any live deployment.
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}
