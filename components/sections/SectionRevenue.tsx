import Link from 'next/link'
import { REVENUE_STREAMS } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionRevenue.module.css'

export default function SectionRevenue() {
  return (
    <section className="section section-alt" id="revenue" aria-labelledby="revenue-heading">
      <div className="container">
        <SectionHeader
          id="revenue"
          label="06 / ECONOMIC MODEL"
          title={<>Value capture follows <span className="accent">useful work.</span></>}
          desc="TVT is designed to earn revenue from service settlement, optional tools and platform integrations. Fees are transparent and tied to product services, not promises about token appreciation."
        />

        <div className={styles.grid}>
          {REVENUE_STREAMS.map(stream => (
            <article className={styles.card} key={stream.num}>
              <div className={styles.cardTop}>
                <span className={styles.num}>{stream.num}</span>
                <span className={styles.hypothesis}>DESIGN ROUTE</span>
              </div>
              <h3>{stream.title}</h3>
              <p>{stream.desc}</p>
              <div className={styles.note}>
                <span className={styles.noteDot} />
                {stream.note}
              </div>
            </article>
          ))}
        </div>

        <div className={styles.modelCheck}>
          <div className={styles.modelCheckIcon} aria-hidden="true">↗</div>
          <div>
            <p className={styles.modelCheckTitle}>Pilot scorecard</p>
            <p className={styles.modelCheckText}>
              Track payer value, repeat use, verification time, dispute rate, validation cost and acquisition cost to guide pricing and product decisions.
            </p>
          </div>
          <Link href="/tokenomics">Explore the economic model <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  )
}
