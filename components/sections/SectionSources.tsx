import { REVIEWED_ON, SOURCE_DOCUMENTS } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionSources.module.css'

const SOURCE_NOTES = [
  {
    title: 'The supply summary is corrected',
    text: 'The appendix starts at 100M and its 10-year scenarios end near 100.19M–101.75M TVT—not near 1B. The 1B cap and 15% initial circulation come from Whitepaper V2 and still need reconciliation with that model.',
  },
  {
    title: 'Forecasts need evidence',
    text: 'The supplied material does not include independently sourced market sizing, customer or partner evidence, operating costs, a revenue build, or valuation assumptions sufficient for a credible forecast.',
  },
  {
    title: 'Targets are not delivery claims',
    text: 'The TPS figure, roadmap milestones, compliance frameworks, audits, yields and integrations are source-document proposals or targets. No implementation evidence, audit report, regulatory approval or validated yield model was supplied.',
  },
]

export default function SectionSources() {
  return (
    <section className="section" id="sources" aria-labelledby="sources-heading">
      <div className="container">
        <SectionHeader
          id="sources"
          label="10 / SOURCE LIBRARY"
          title={<>Grounded in the documents. <span className="accent">Clear about the gaps.</span></>}
          desc={`The TVT materials below were reviewed on ${REVIEWED_ON}. Download the source PDFs and use the decision register to see the recommendations and evidence needed to close open items.`}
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
