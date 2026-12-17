import TVTLogo from './ui/TVTLogo'
import { REVIEWED_ON } from '@/lib/data'
import styles from './Footer.module.css'

const FOOTER_LINKS = [
  { label: 'Thesis', href: '#thesis' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Trust model', href: '#validation' },
  { label: 'Token design', href: '#tokenomics' },
  { label: 'Economics', href: '#revenue' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Decision register', href: '#decisions' },
  { label: 'Trust & compliance', href: '#trust' },
  { label: 'Sources', href: '#sources' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <a className={styles.brand} href="#top" aria-label="TimeVault Token, back to top">
            <TVTLogo size={52} />
            <span>
              <strong>TimeVault Token</strong>
              <small>PORTABLE PROOF · TRUST · EXCHANGE</small>
            </span>
          </a>
          <a className={styles.whitepaper} href="/resources/tvt-whitepaper-v2.pdf" target="_blank" rel="noreferrer">
            Open the whitepaper <span aria-hidden="true">↗</span>
          </a>
        </div>

        <nav className={styles.links} aria-label="Footer navigation">
          {FOOTER_LINKS.map(link => (
            <a href={link.href} key={link.href}>{link.label}</a>
          ))}
        </nav>

        <div className={styles.bottom}>
          <span>© 2026 Tilaverse Inc. · TVT Architecture Note</span>
          <span>Source pack reviewed {REVIEWED_ON}</span>
        </div>

        <p className={styles.disclaimer}>
          Concept and design material only. Token allocations, rewards and yield estimates, performance targets, roadmap milestones, partnerships, audits and compliance outcomes are proposed or unverified. Nothing here is investment, financial or legal advice, or an offer to buy or sell a token.
        </p>
      </div>
    </footer>
  )
}
