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
            title={<>Stage ambition into <span className="accent">evidence.</span></>}
            desc="These dates reproduce Whitepaper V2’s proposed roadmap. As of 17 December 2026, the supplied source pack contains no delivery update; no phase is labelled live or complete."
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
            Status gate: the 2025 MVP milestone is historical, but the supplied documents do not say whether it shipped. Verify each phase with dated artifacts; absent evidence, report status as unknown rather than complete or in progress.
          </p>
        </div>
      </section>

      <section className="section section-alt" id="trust" aria-labelledby="trust-heading">
        <div className="container">
          <SectionHeader
            id="trust"
            label="08 / TRUST, SAFETY & COMPLIANCE"
            title={<>Compliance is a <span className="accent">workstream—not a badge.</span></>}
            desc="The documents reference multiple regulatory frameworks and security controls. Those are design goals, not proof of compliance, certification, audit or approval."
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
              <strong>Launch gate:</strong> choose intended jurisdictions, obtain written legal review, complete independent security and privacy reviews, and define data-controller responsibilities and user protections. The supplied documents include no legal opinion, regulator approval or audit report; do not claim compliance until evidence exists.
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}
