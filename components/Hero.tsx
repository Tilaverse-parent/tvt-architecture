import TVTLogo from './ui/TVTLogo'
import { HERO, REVIEWED_ON } from '@/lib/data'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      <div className={`container ${styles.layout}`}>
        <div className={styles.copy}>
          <div className={styles.kickerRow}>
            <span className={styles.eyebrow}>{HERO.eyebrow}</span>
            <span className={styles.status}>{HERO.status}</span>
          </div>

          <h1 className={styles.headline} id="hero-title">
            <span>{HERO.headline[0]}</span>
            <em>{HERO.headline[1]}</em>
          </h1>

          <p className={styles.subheadline}>{HERO.subheadline}</p>

          <div className={styles.actions}>
            <a href="#architecture" className={styles.primaryAction}>
              Explore the architecture <span aria-hidden="true">↓</span>
            </a>
            <a
              href="/resources/tvt-whitepaper-v2.pdf"
              className={styles.secondaryAction}
              target="_blank"
              rel="noreferrer"
            >
              Read the whitepaper <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className={styles.statGrid} role="group" aria-label="Draft design parameters">
            {HERO.stats.map(stat => (
              <div className={styles.stat} key={stat.label}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
                <span className={styles.statNote}>{stat.note}</span>
              </div>
            ))}
          </div>

          <p className={styles.reviewNote}>
            Source documents reviewed {REVIEWED_ON}. Figures are proposed design parameters—not live network metrics.
          </p>
        </div>

        <div className={styles.visual} role="img" aria-label="TVT concept flow: skill, proof and exchange">
          <div className={styles.orbit} aria-hidden="true">
            <span className={styles.orbitDot} />
            <span className={styles.orbitDotSecondary} />
          </div>
          <div className={styles.innerOrbit} aria-hidden="true" />
          <div className={styles.centerMark}>
            <TVTLogo size={184} alt="TimeVault Token logo" priority className={styles.logo} />
            <span className={styles.centerLabel}>TIMEVAULT TOKEN</span>
          </div>

          <div className={`${styles.flowCard} ${styles.cardTop}`}>
            <span className={styles.flowIndex}>01</span>
            <span className={styles.flowTitle}>Skill</span>
            <span className={styles.flowSub}>contribution</span>
          </div>
          <div className={`${styles.flowCard} ${styles.cardRight}`}>
            <span className={styles.flowIndex}>02</span>
            <span className={styles.flowTitle}>Proof</span>
            <span className={styles.flowSub}>validation</span>
          </div>
          <div className={`${styles.flowCard} ${styles.cardBottom}`}>
            <span className={styles.flowIndex}>03</span>
            <span className={styles.flowTitle}>Exchange</span>
            <span className={styles.flowSub}>settlement</span>
          </div>
          <div className={styles.visualCaption}>
            <span className={styles.captionLine} />
            A portable trust layer for work
          </div>
        </div>
      </div>
      <div className={styles.bottomRule} aria-hidden="true" />
    </section>
  )
}
