'use client'

import { useInView } from '@/lib/useInView'
import { FLYWHEEL_STEPS, FLYWHEEL_STATS } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionFlywheel.module.css'

export default function SectionFlywheel() {
  const { ref, inView } = useInView()

  return (
    <section className="section section-alt" id="flywheel">
      <div className="container">
        <SectionHeader
          label="Section 04"
          title={<>The <span className="accent">Data Flywheel</span></>}
          desc="The most defensible moat in AI is a compounding data flywheel. TVT's flywheel is designed so that every user action simultaneously creates value for the user, trains the AI, and makes the entire ecosystem stronger — permanently and irreversibly."
        />

        <div ref={ref} className={`${styles.layout} ${inView ? 'visible' : ''} fade-up`}>
          <div className={styles.steps}>
            {FLYWHEEL_STEPS.map((s, i) => (
              <div key={i} className={`${styles.step} ${(s as { final?: boolean }).final ? styles.stepFinal : ''}`}>
                <div className={`${styles.circle} ${(s as { final?: boolean }).final ? styles.circleFinal : ''}`}>
                  {s.n}
                </div>
                {i < FLYWHEEL_STEPS.length - 1 && <div className={styles.connector} />}
                <div className={styles.stepContent}>
                  <h4 className={styles.stepTitle}>{s.title}</h4>
                  <p className={styles.stepDesc}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.statsPanel}>
            <div className={styles.statsPanelHeader}>
              <span className={styles.statsPanelLabel}>Flywheel Metrics</span>
              <span className={styles.statsPanelSub}>At full-scale deployment</span>
            </div>
            <div className={styles.statsGrid}>
              {FLYWHEEL_STATS.map((s, i) => (
                <div key={i} className={styles.stat}>
                  <div className={styles.statNum}>{s.value}</div>
                  <div className={styles.statLabel}>{s.label}</div>
                </div>
              ))}
            </div>

            <div className={styles.moatNote}>
              <div className={styles.moatNoteIcon}>🔒</div>
              <p>After <strong>3 years of operation</strong>, TVT's AI training history becomes structurally unreplicable. No competitor — regardless of capital raised — can purchase the proprietary work validation and reputation data that TVT accumulates through organic network growth.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
