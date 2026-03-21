'use client'

import { useState, useEffect } from 'react'
import TVTSymbol from './ui/TVTSymbol'
import styles from './Nav.module.css'

const NAV_LINKS = [
  { href: '#thesis', label: 'Thesis' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#ai-engines', label: 'AI Engines' },
  { href: '#flywheel', label: 'Flywheel' },
  { href: '#tokenomics', label: 'Tokenomics' },
  { href: '#revenue', label: 'Revenue' },
  { href: '#roadmap', label: 'Roadmap' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map(l => l.href.slice(1))
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id) })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <a href="#" className={styles.brand}>
          <TVTSymbol size={28} variant="nav" />
          <span className={styles.brandText}>TVT</span>
          <span className={styles.brandSub}>Architecture</span>
        </a>

        <div className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`${styles.link} ${activeSection === link.href.slice(1) ? styles.active : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#roadmap" className={styles.cta} onClick={() => setMenuOpen(false)}>
            View Roadmap
          </a>
        </div>

        <button
          className={styles.burger}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span className={menuOpen ? styles.burgerOpen : ''}></span>
          <span className={menuOpen ? styles.burgerOpen : ''}></span>
          <span className={menuOpen ? styles.burgerOpen : ''}></span>
        </button>
      </div>
    </nav>
  )
}
