'use client'

import { useInView } from '@/lib/useInView'
import { ROADMAP_PHASES, COMPLIANCE } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionRoadmap.module.css'

export default function SectionRoadmap() {
  const { ref, inView } = useInView()
  const { ref: ref2, inView: inView2 } = useInView()

  return (
    <>
      {/* ROADMAP */}
      <section className="section" id="roadmap">
        <div className="container">
          <SectionHeader
            label="Section 07"
            title={<>Execution <span className="accent">Roadmap</span></>}
            desc="Four phases of development — each with clear, measurable outcomes that demonstrate product-market fit before scaling capital, team, and market expansion."
          />

          <div ref={ref} className={`${styles.roadmap} ${inView ? 'visible' : ''} fade-up`}>
            <div className={styles.roadmapLine} />
            {ROADMAP_PHASES.map((p, i) => (
              <div key={i} className={`${styles.phase} ${p.active ? styles.phaseActive : ''}`}>
                <div className={`${styles.phaseDot} ${p.active ? styles.phaseDotActive : ''}`}>
                  {p.active ? '★' : p.phase}
                </div>
                <div className={styles.phaseCard}>
                  <div className={styles.phaseYear}>{p.year}</div>
                  <div className={styles.phaseTitle}>{p.title}</div>
                  {p.active && <span className={styles.phaseLive}>Live Now</span>}
                  <ul className={styles.phaseItems}>
                    {p.items.map((item, j) => (
                      <li key={j} className={styles.phaseItem}>
                        <span className={`${styles.itemDot} ${p.active ? styles.itemDotActive : ''}`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* COMPLIANCE */}
      <section className="section section-alt" id="compliance">
        <div className="container">
          <SectionHeader
            label="Section 08"
            title={<>Compliance & <span className="accent">Trust Architecture</span></>}
            desc="Regulatory compliance is not a constraint — it is TVT's competitive moat against every crypto-native competitor that cannot access institutional capital, government partnerships, or regulated financial markets."
          />

          <div ref={ref2} className={`${styles.compGrid} ${inView2 ? 'visible' : ''} fade-up`}>
            {COMPLIANCE.map((c, i) => (
              <div key={i} className={styles.compCard}>
                <div className={styles.compFlag}>{c.flag}</div>
                <div className={styles.compRegion}>{c.region}</div>
                <div className={styles.compFramework}>{c.framework}</div>
                <p className={styles.compDesc}>{c.desc}</p>
              </div>
            ))}
          </div>

          <div className={styles.compNote}>
            <div className={styles.compNoteIcon}>⚖️</div>
            <div>
              <div className={styles.compNoteTitle}>Why Compliance is the Moat</div>
              <p className={styles.compNoteDesc}>Most Web3 projects treat compliance as an afterthought imposed by external pressure. TVT treats it as a first-class design requirement. This means TVT can access institutional capital, government data contracts, healthcare systems, and regulated financial infrastructure that are permanently blocked to its crypto-native competitors. Compliance converts from a cost center into a compounding strategic advantage.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
