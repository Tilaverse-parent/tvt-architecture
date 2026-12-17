import { REVIEWED_ON, SOURCE_DOCUMENTS } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionSources.module.css'

const SOURCE_NOTES = [
  {
    title: 'Drafts do not agree',
    text: 'The Whitepaper V2 and Tokenomic Overview set different allocation schedules. The Mathematical Appendix also starts from 100M TVT while its end-supply table is near 1B. Both conflicts are surfaced in the token design section.',
  },
  {
    title: 'Forecasts are not investment evidence',
    text: 'The supplied material does not include independently sourced market sizing, customer or partner evidence, operating costs, a revenue build, or valuation assumptions sufficient for a credible forecast.',
  },
  {
    title: 'Targets are not delivery claims',
    text: 'The TPS figure, roadmap milestones, compliance frameworks, audits and integrations are presented in the PDFs as targets or design intentions. No implementation, audit or approval evidence was supplied.',
  },
]

export default function SectionSources() {
  return (
    <section className="section" id="sources" aria-labelledby="sources-heading">
      <div className="container">
        <SectionHeader
          id="sources"
          label="09 / SOURCE LIBRARY"
          title={<>Grounded in the documents. <span className="accent">Clear about the gaps.</span></>}
          desc={`The TVT materials below were reviewed on ${REVIEWED_ON}. Download the source PDFs or use the notes to trace the decisions still to be made.`}
        />

        <div className={styles.documents}>
          {SOURCE_DOCUMENTS.map((document, index) => (
            <article className={styles.document} key={document.href}>
              <div className={styles.docTop}>
                <span className={styles.docNumber}>{String(index + 1).padStart(2, '0')}</span>
                <span className={styles.docType}>SOURCE PDF</span>
              </div>
              <h3>{document.title}</h3>
              <p>{document.description}</p>
              <div className={styles.docBottom}>
                <span>{document.detail}</span>
                <a href={document.href} target="_blank" rel="noreferrer">
                  Open PDF <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.notes}>
          <div className={styles.notesHeader}>
            <span className={styles.notesMark} aria-hidden="true">i</span>
            <div>
              <h3>Evidence & editorial notes</h3>
              <p>What this presentation does—and does not—claim.</p>
            </div>
          </div>
          <div className={styles.noteGrid}>
            {SOURCE_NOTES.map(note => (
              <article className={styles.note} key={note.title}>
                <h4>{note.title}</h4>
                <p>{note.text}</p>
              </article>
            ))}
          </div>
        </div>

        <p className={styles.scopeNote}>
          <strong>Scope:</strong> The “Real-Time Alignment of Global Cognition” brief in the source folder describes a separate project and is intentionally not blended into the TVT architecture.
        </p>
      </div>
    </section>
  )
}
