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
          desc="The whitepaper proposes peer ratings and AI-assisted proof-of-skill. A credible system also needs clear criteria, human recourse and privacy controls at every step."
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
              Automated review may assist a decision, but it should never be the only authority over a person’s reputation or earnings. Publish criteria, let people challenge errors, and keep raw identity and work evidence private by default.
            </p>
          </div>
          <span className={styles.guardrailLabel}>PROPOSED SAFEGUARD</span>
        </div>
      </div>
    </section>
  )
}
