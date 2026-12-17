import { VALIDATION_STEPS } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionValidation.module.css'

export default function SectionValidation() {
  return (
    <section className="section" id="validation" aria-labelledby="validation-heading">
      <div className="container">
        <SectionHeader
          id="validation"
          label="03 / TRUST MODEL"
          title={<>Trust should be earned—not assigned by a <span className="accent">black box.</span></>}
          desc="The whitepaper proposes peer ratings and AI-assisted proof-of-skill. Recommended pilot safeguards: agree scope and payment before work, publish review criteria, keep raw evidence private, and provide a human appeal path."
        />

        <ol className={styles.steps}>
          {VALIDATION_STEPS.map((step, index) => (
            <li className={styles.step} key={step.num}>
              <div className={styles.stepHead}>
                <span className={styles.stepNum}>{step.num}</span>
                {index < VALIDATION_STEPS.length - 1 && <span className={styles.connector} aria-hidden="true" />}
              </div>
              <div className={styles.stepBody}>
                <span className={styles.tag}>{step.tag}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className={styles.guardrail}>
          <div className={styles.guardrailMark} aria-hidden="true">!</div>
          <div>
            <p className={styles.guardrailTitle}>A responsible validation rule</p>
            <p className={styles.guardrailText}>
              Proposed pilot rule: AI may assist but never be the sole authority over reputation or earnings. Publish criteria, allow a human appeal and correction, keep raw evidence private, and agree a stable unit of account before work.
            </p>
          </div>
          <span className={styles.guardrailLabel}>PROPOSED SAFEGUARD</span>
        </div>
      </div>
    </section>
  )
}
