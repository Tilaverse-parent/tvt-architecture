'use client'

import { useEffect, useState } from 'react'
import TVTLogo from './ui/TVTLogo'
import styles from './Nav.module.css'

const NAV_LINKS = [
  { href: '#thesis', label: 'Thesis' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#validation', label: 'Trust model' },
  { href: '#tokenomics', label: 'Token design' },
  { href: '#revenue', label: 'Economics' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#decisions', label: 'Decisions' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-38% 0px -54% 0px' },
    )

    NAV_LINKS.forEach(({ href }) => {
      const section = document.getElementById(href.slice(1))
      if (section) observer.observe(section)
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <a href="#top" className={styles.brand} onClick={closeMenu} aria-label="TimeVault Token home">
          <TVTLogo size={40} />
          <span className={styles.brandCopy}>
            <span className={styles.brandName}>TimeVault</span>
            <span className={styles.brandSub}>TOKEN · TVT</span>
          </span>
        </a>

        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={`${styles.links} ${menuOpen ? styles.open : ''}`}
        >
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`${styles.link} ${activeSection === link.href.slice(1) ? styles.active : ''}`}
              aria-current={activeSection === link.href.slice(1) ? 'location' : undefined}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/resources/tvt-whitepaper-v2.pdf"
            className={styles.cta}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            Read whitepaper <span aria-hidden="true">↗</span>
          </a>
        </nav>

        <button
          className={`${styles.burger} ${menuOpen ? styles.burgerActive : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(open => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
