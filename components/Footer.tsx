import TVTSymbol from './ui/TVTSymbol'
import styles from './Footer.module.css'

const FOOTER_LINKS = [
  { label: 'Thesis', href: '#thesis' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'AI Engines', href: '#ai-engines' },
  { label: 'Flywheel', href: '#flywheel' },
  { label: 'Tokenomics', href: '#tokenomics' },
  { label: 'Revenue', href: '#revenue' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Compliance', href: '#compliance' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <TVTSymbol size={64} variant="footer" className={styles.symbol} />
          <div className={styles.brandName}>TimeVault Token</div>
          <div className={styles.brandTagline}>The Human Capital Protocol</div>
          <div className={styles.brandSub}>Architecture Blueprint v1.0</div>
        </div>

        <nav className={styles.links}>
          {FOOTER_LINKS.map(l => (
            <a key={l.href} href={l.href} className={styles.link}>{l.label}</a>
          ))}
        </nav>

        <div className={styles.stats}>
          {[
            ['$10B+', 'Target Valuation'],
            ['7', 'AI Engines'],
            ['5', 'Arch Layers'],
            ['3.4B', 'Workforce TAM'],
          ].map(([v, l]) => (
            <div key={l} className={styles.stat}>
              <span className={styles.statV}>{v}</span>
              <span className={styles.statL}>{l}</span>
            </div>
          ))}
        </div>

        <div className={styles.bottom}>
          <span className={styles.copyright}>
            © 2025 Tilaverse Inc. · Confidential · Architecture Blueprint v1.0
          </span>
          <span className={styles.disclaimer}>
            Not financial advice. Not an offer of securities. Forward-looking projections subject to market, regulatory, and technical conditions.
          </span>
        </div>
      </div>
    </footer>
  )
}
