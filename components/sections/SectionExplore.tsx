import Link from 'next/link'
import { PROJECT_PAGES } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionExplore.module.css'

export default function SectionExplore() {
  return (
    <section className="section" id="explore" aria-labelledby="explore-heading">
      <div className="container">
        <SectionHeader
          id="explore"
          label="09 / EXPLORE TVT"
          title={<>The full design, <span className="accent">page by page.</span></>}
          desc="Explore the product blueprint, the token system and the model behind the adoption scenarios—all as responsive web pages."
        />

        <div className={styles.pages}>
          {PROJECT_PAGES.map(page => (
            <article className={styles.page} key={page.href}>
              <div className={styles.pageTop}>
                <span className={styles.number}>{page.number}</span>
                <span className={styles.type}>WEB EDITION</span>
              </div>
              <h3>{page.title}</h3>
              <p>{page.description}</p>
              <div className={styles.pageBottom}>
                <span>{page.detail}</span>
                <Link href={page.href}>
                  {page.action} <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
