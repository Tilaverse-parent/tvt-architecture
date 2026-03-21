'use client'

import { useInView } from '@/lib/useInView'
import { THESIS_PILLARS } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionThesis.module.css'

export default function SectionThesis() {
  const { ref, inView } = useInView()

  return (
    <section className="section" id="thesis">
      <div className="container">
        <SectionHeader
          label="Section 01"
          title={<>The <span className="accent">$10B Thesis</span></>}
          desc="TVT is not just a cryptocurrency. It is the operating system for the global skills economy — a blue-ocean category with zero dominant incumbents and 3.4 billion potential participants worldwide."
        />

        {/* Comparison pillars */}
        <div className={styles.compare}>
          <div className={styles.compareCard} style={{ borderTopColor: '#F7931A' }}>
            <div className={styles.compareIcon} style={{ background: 'rgba(247,147,26,0.1)', color: '#F7931A' }}>₿</div>
            <div className={styles.compareTitle}>Bitcoin</div>
            <div className={styles.compareTag}>Unlocked: Decentralized Money</div>
            <p className={styles.compareDesc}>Proved value can exist without a central issuer. Created digital scarcity. Peak valuation $1.2T. One limitation: a single use case — store of value only, no connection to human labor or productivity.</p>
          </div>
          <div className={styles.compareArrow}>→</div>
          <div className={styles.compareCard} style={{ borderTopColor: '#627EEA' }}>
            <div className={styles.compareIcon} style={{ background: 'rgba(98,126,234,0.1)', color: '#627EEA' }}>⬡</div>
            <div className={styles.compareTitle}>Ethereum</div>
            <div className={styles.compareTag}>Unlocked: Programmable Contracts</div>
            <p className={styles.compareDesc}>Turned blockchain into a programmable platform. Enabled DeFi, NFTs, and DAOs. Peak $560B. Limitation: value remains largely speculative. Not anchored to human labor or real services.</p>
          </div>
          <div className={styles.compareArrow}>→</div>
          <div className={styles.compareCard} style={{ borderTopColor: 'var(--gold)', background: 'rgba(212,168,67,0.04)' }}>
            <div className={styles.compareIcon} style={{ background: 'rgba(212,168,67,0.1)', color: 'var(--gold)' }}>◈</div>
            <div className={styles.compareTitle} style={{ color: 'var(--gold-light)' }}>TVT — TimeVault Token</div>
            <div className={styles.compareTag} style={{ color: 'var(--gold-dim)' }}>Unlocks: Decentralized Human Capital</div>
            <p className={styles.compareDesc}>The missing layer. Anchors digital value directly to validated human work and skills. Creates the first liquid, borderless, AI-verified market for human productivity — the new economic primitive.</p>
          </div>
        </div>

        {/* Six pillars */}
        <div ref={ref} className={`${styles.pillars} ${inView ? 'visible' : ''} fade-up`}>
          {THESIS_PILLARS.map((p, i) => (
            <div key={i} className={styles.pillar} style={{ transitionDelay: `${i * 0.07}s` }}>
              <div className={styles.pillarNum}>{p.num}</div>
              <h3 className={styles.pillarTitle}>{p.title}</h3>
              <p className={styles.pillarDesc}>{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Bridge callout */}
        <div className={styles.callout}>
          <div className={styles.calloutIcon}>◎</div>
          <div>
            <p className={styles.calloutTitle}>The $10B Valuation Bridge</p>
            <p className={styles.calloutDesc}>
              The global freelance economy is $455B annually. If TVT captures just 2% of transaction volume ($9.1B/yr) at a 1.5% protocol fee, that is <strong>$136M ARR</strong>. At a 70× revenue multiple (comparable to Stripe as fintech infrastructure), that is <strong>$9.5B in base valuation</strong> — before data licensing, enterprise SaaS, DeFi lending, or education verticals are counted.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
