'use client'

import TVTSymbol from './ui/TVTSymbol'
import { HERO } from '@/lib/data'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Grid background */}
      <div className={styles.grid} />
      {/* Radial glow */}
      <div className={styles.radial} />
      {/* Orbiting ring */}
      <div className={styles.ring} />

      <div className={`container ${styles.content}`}>
        {/* Symbol */}
        <div className={styles.symbolWrap}>
          <TVTSymbol size={120} variant="hero" className={styles.symbol} />
          <div className={styles.symbolPulse} />
        </div>

        <div className={styles.eyebrow}>
          <span className={styles.eyebrowDot} />
          {HERO.eyebrow}
        </div>

        <h1 className={styles.headline}>
          {HERO.headline[0]}&nbsp;
          <em className={styles.em}>{HERO.headline[1]}</em>
          <br />
          {HERO.headline[2]}
        </h1>

        <p className={styles.sub}>{HERO.subheadline}</p>

        <div className={styles.stats}>
          {HERO.stats.map((s, i) => (
            <div key={i} className={styles.statGroup}>
              {i > 0 && <div className={styles.divider} />}
              <div className={styles.stat}>
                <span className={styles.statNum}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.ctas}>
          <a href="#architecture" className={styles.btnPrimary}>
            Explore Architecture
          </a>
          <a href="#roadmap" className={styles.btnGhost}>
            View Roadmap
          </a>
        </div>

        <div className={styles.scroll}>
          <div className={styles.scrollLine} />
          <span className={styles.scrollLabel}>Scroll to explore</span>
        </div>
      </div>
    </section>
  )
}
