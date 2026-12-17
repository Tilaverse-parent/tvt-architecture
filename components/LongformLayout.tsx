import type { ReactNode } from 'react'
import Link from 'next/link'
import Nav from './Nav'
import Footer from './Footer'
import styles from './LongformLayout.module.css'

export interface TocItem {
  id: string
  label: string
}

interface LongformLayoutProps {
  eyebrow: string
  title: string
  summary: string
  toc: TocItem[]
  children: ReactNode
}

const RELATED_PAGES = [
  { href: '/whitepaper', label: 'TVT Whitepaper' },
  { href: '/tokenomics', label: 'Token design & economics' },
  { href: '/mathematical-appendix', label: 'Mathematical model' },
]

export default function LongformLayout({ eyebrow, title, summary, toc, children }: LongformLayoutProps) {
  return (
    <>
      <a className="skip-link" href="#article-content">Skip to article</a>
      <Nav />
      <main id="main-content">
        <header className={styles.hero} id="top">
          <div className={`container ${styles.heroInner}`}>
            <Link href="/" className={styles.backLink}>← TVT overview</Link>
            <span className="eyebrow-chip">{eyebrow}</span>
            <h1>{title}</h1>
            <p>{summary}</p>
            <div className={styles.heroMeta}>
              <span>TimeVault Token</span>
              <span>Reference design</span>
              <span>Web edition</span>
            </div>
          </div>
        </header>

        <div className={`container ${styles.reader}`}>
          <aside className={styles.sidebar} aria-label="Article navigation">
            <div className={styles.tocTitle}>ON THIS PAGE</div>
            <nav aria-label="Table of contents">
              <ol>
                {toc.map((item, index) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className={styles.related}>
              <span className={styles.tocTitle}>EXPLORE MORE</span>
              {RELATED_PAGES.map(page => (
                <Link href={page.href} key={page.href}>{page.label} <span aria-hidden="true">↗</span></Link>
              ))}
            </div>
          </aside>

          <details className={styles.mobileToc}>
            <summary>On this page <span aria-hidden="true">⌄</span></summary>
            <nav aria-label="Table of contents">
              <ol>
                {toc.map((item, index) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </details>

          <article id="article-content" className={styles.article}>
            {children}
            <div className={styles.endCard}>
              <div>
                <span className={styles.tocTitle}>KEEP EXPLORING</span>
                <h2>One design. Three connected views.</h2>
                <p>Move between the product blueprint, token system and mathematical model.</p>
              </div>
              <div className={styles.endLinks}>
                {RELATED_PAGES.map(page => (
                  <Link href={page.href} key={page.href}>{page.label} <span aria-hidden="true">→</span></Link>
                ))}
              </div>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  )
}
