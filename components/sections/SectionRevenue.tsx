'use client'

import { useInView } from '@/lib/useInView'
import { REVENUE_STREAMS, VAL_STEPS } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionRevenue.module.css'

export default function SectionRevenue() {
  const { ref, inView } = useInView()

  const totalARR = '$1.68B+'
  const totalVal = '$10B+'

  return (
    <section className="section section-alt" id="revenue">
      <div className="container">
        <SectionHeader
          label="Section 06"
          title={<>Revenue <span className="accent">Architecture</span></>}
          desc="Eight distinct, independently scalable revenue streams — designed so that growth in any one vertical accelerates all others through the shared data flywheel. This is how a $10B valuation becomes structurally durable across market cycles."
        />

        <div ref={ref} className={`${inView ? 'visible' : ''} fade-up`}>
          {/* Revenue cards */}
          <div className={styles.grid}>
            {REVENUE_STREAMS.map((s, i) => (
              <div key={i} className={styles.card}>
                <span className={styles.icon}>{s.icon}</span>
                <div className={styles.meta}>
                  <span className={styles.num}>{s.num}</span>
                  <span className={styles.mkt}>{s.market}</span>
                </div>
                <h3 className={styles.title}>{s.title}</h3>
                <div className={styles.amount}>{s.amount}</div>
                <div className={styles.take}>Take rate: {s.take}</div>
                <p className={styles.desc}>{s.desc}</p>
              </div>
            ))}
          </div>

          {/* Total row */}
          <div className={styles.totalRow}>
            <div className={styles.totalLabel}>
              <span className={styles.totalTag}>Estimated Year-5 ARR (Conservative)</span>
              <span className={styles.totalNote}>All 8 streams combined at full deployment</span>
            </div>
            <div className={styles.totalNums}>
              <div className={styles.totalNum}>
                <span className={styles.totalVal}>{totalARR}</span>
                <span className={styles.totalSub}>Annual Recurring Revenue</span>
              </div>
              <div className={styles.totalDiv} />
              <div className={styles.totalNum}>
                <span className={styles.totalVal} style={{ color: 'var(--gold-light)' }}>{totalVal}</span>
                <span className={styles.totalSub}>Platform Valuation (70× ARR)</span>
              </div>
            </div>
          </div>

          {/* Valuation path */}
          <div className={styles.valHeader}>
            <div className={styles.valTitle}>Valuation Path to $10B</div>
            <div className={styles.valSub}>Milestone-driven — not speculation-driven</div>
          </div>
          <div className={styles.valGrid}>
            {VAL_STEPS.map((v, i) => (
              <div key={i} className={styles.valStep}>
                <div className={styles.valArrow}>
                  {i < VAL_STEPS.length - 1 && <span className={styles.arrowLine} />}
                </div>
                <div className={styles.valYear}>{v.year}</div>
                <div className={styles.valAmount}>{v.amount}</div>
                <p className={styles.valDriver}>{v.driver}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
