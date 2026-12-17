import { FLYWHEEL_STEPS } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionFlywheel.module.css'

export default function SectionFlywheel() {
  return (
    <section className="section section-alt" id="flywheel" aria-labelledby="flywheel-heading">
      <div className="container">
        <SectionHeader
          id="flywheel"
          label="04 / THE ADOPTION LOOP"
          title={<>Useful proof can create a <span className="accent">better work loop.</span></>}
          desc="The flywheel is a hypothesis, not an automatic network effect: it works only if participants get clear value, trust the validation process and choose to return."
        />

        <ol className={styles.loop}>
          {FLYWHEEL_STEPS.map((step, index) => (
            <li className={styles.step} key={step.n}>
              <span className={styles.stepNumber}>{step.n}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
              {index < FLYWHEEL_STEPS.length - 1 && <span className={styles.arrow} aria-hidden="true">→</span>}
            </li>
          ))}
        </ol>

        <div className={styles.outcome}>
          <div className={styles.outcomeLead}>
            <span className={styles.outcomeEyebrow}>THE COMPOUNDING EFFECT</span>
            <h3>More portable trust.<br />Less repeated proof.</h3>
          </div>
          <div className={styles.outcomeDetail}>
            <p>
              If the passport is useful across more than one trusted partner, a contributor can carry evidence forward. That can lower onboarding effort and improve discovery—but only real pilot data can demonstrate whether the loop compounds.
            </p>
            <div className={styles.outcomeTags}>
              <span>Contributor consent</span>
              <span>Useful proof</span>
              <span>Measured repeat use</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
