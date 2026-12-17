import Link from 'next/link'
import TVTLogo from './ui/TVTLogo'
import styles from './Footer.module.css'

const FOOTER_LINKS = [
  { label: 'Overview', href: '/#thesis' },
  { label: 'Architecture', href: '/#architecture' },
  { label: 'Work validation', href: '/#validation' },
  { label: 'Roadmap', href: '/#roadmap' },
  { label: 'TVT Whitepaper', href: '/whitepaper' },
  { label: 'Token design', href: '/tokenomics' },
  { label: 'Mathematical model', href: '/mathematical-appendix' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <Link className={styles.brand} href="/" aria-label="TimeVault Token home">
            <TVTLogo size={52} />
            <span>
              <strong>TimeVault Token</strong>
              <small>PORTABLE PROOF · TRUST · EXCHANGE</small>
            </span>
          </Link>
          <Link className={styles.whitepaper} href="/whitepaper">
            Explore the whitepaper <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <nav className={styles.links} aria-label="Footer navigation">
          {FOOTER_LINKS.map(link => (
            <Link href={link.href} key={link.href}>{link.label}</Link>
          ))}
        </nav>

        <div className={styles.bottom}>
          <span>© 2026 Tilaverse Inc. · TVT Architecture</span>
          <span>Reference design · Design-stage</span>
        </div>

        <p className={styles.disclaimer}>
          Concept and design material only. Token supply, rewards, performance, roadmap, integrations, audits and compliance are presented as reference design elements, not live-network claims. Nothing here is investment, financial or legal advice, or an offer to buy or sell a token.
        </p>
      </div>
    </footer>
  )
}
