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
          title={<>Value capture should follow <span className="accent">verified utility.</span></>}
          desc="The source documents suggest several possible mechanisms, but do not contain the operating data needed for an ARR or valuation forecast. These are hypotheses to test—not revenue guidance."
        />

        <div className={styles.grid}>
          {REVENUE_STREAMS.map(stream => (
            <article className={styles.card} key={stream.num}>
              <div className={styles.cardTop}>
                <span className={styles.num}>{stream.num}</span>
                <span className={styles.hypothesis}>HYPOTHESIS</span>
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
            <p className={styles.modelCheckTitle}>Recommended next proof point: one paid pilot</p>
            <p className={styles.modelCheckText}>
              Name the payer and use case; measure willingness to pay, repeat use, verification time, disputes, acquisition cost, validation cost and jurisdictional costs before forecasting revenue.
            </p>
          </div>
          <a href="#sources">See source limitations <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  )
}
