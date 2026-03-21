'use client'

import { useState } from 'react'
import { useInView } from '@/lib/useInView'
import { AI_ENGINES } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionAI.module.css'

export default function SectionAI() {
  const { ref, inView } = useInView()
  const [active, setActive] = useState(0)

  const engine = AI_ENGINES[active]

  return (
    <section className="section" id="ai-engines">
      <div className="container">
        <SectionHeader
          label="Section 03"
          title={<>7 AI Engines — <span className="accent">The Moat</span></>}
          desc="These are not features — they are defensible infrastructure. Each AI engine solves a critical problem that no pure blockchain solution can address, and together they create a compounding intelligence advantage that grows more insurmountable with every passing year."
        />

        <div ref={ref} className={`${styles.layout} ${inView ? 'visible' : ''} fade-up`}>
          {/* Engine selector */}
          <div className={styles.sidebar}>
            {AI_ENGINES.map((e, i) => (
              <button
                key={i}
                className={`${styles.tab} ${active === i ? styles.tabActive : ''}`}
                style={{ '--accent': e.accent } as React.CSSProperties}
                onClick={() => setActive(i)}
              >
                <span className={styles.tabNum}>{e.num}</span>
                <span className={styles.tabTitle}>{e.title}</span>
              </button>
            ))}
          </div>

          {/* Engine detail */}
          <div
            className={styles.detail}
            key={active}
            style={{ '--accent': engine.accent } as React.CSSProperties}
          >
            <div className={styles.detailAccent} style={{ background: engine.accent }} />
            <div className={styles.detailNum}>{engine.num}</div>
            <h3 className={styles.detailTitle}>{engine.title}</h3>
            <p className={styles.detailDesc}>{engine.desc}</p>
            <div className={styles.tags}>
              {engine.tags.map((t, i) => (
                <span key={i} className={styles.tag}>{t}</span>
              ))}
            </div>

            <div className={styles.engineNav}>
              <button
                className={styles.navBtn}
                onClick={() => setActive(a => (a - 1 + AI_ENGINES.length) % AI_ENGINES.length)}
                disabled={active === 0}
              >
                ← Previous
              </button>
              <span className={styles.navCount}>{active + 1} / {AI_ENGINES.length}</span>
              <button
                className={styles.navBtn}
                onClick={() => setActive(a => (a + 1) % AI_ENGINES.length)}
                disabled={active === AI_ENGINES.length - 1}
              >
                Next →
              </button>
            </div>
          </div>
        </div>

        {/* All engines overview grid */}
        <div className={styles.overview}>
          {AI_ENGINES.map((e, i) => (
            <button
              key={i}
              className={`${styles.overviewCard} ${active === i ? styles.overviewActive : ''}`}
              style={{ '--accent': e.accent } as React.CSSProperties}
              onClick={() => setActive(i)}
            >
              <div className={styles.overviewAccent} style={{ background: e.accent }} />
              <div className={styles.overviewNum}>{e.num}</div>
              <div className={styles.overviewTitle}>{e.title.split('(')[0].trim()}</div>
              <div className={styles.overviewDot} style={{ background: e.accent }} />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
