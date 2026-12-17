'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import TVTLogo from './ui/TVTLogo'
import styles from './Nav.module.css'

type NavLink = { href: string; label: string; section?: string; pathname?: string }

const NAV_LINKS: NavLink[] = [
  { href: '/#thesis', label: 'Overview', section: 'thesis' },
  { href: '/#architecture', label: 'Architecture', section: 'architecture' },
  { href: '/#validation', label: 'Validation', section: 'validation' },
  { href: '/whitepaper', label: 'Whitepaper', pathname: '/whitepaper' },
  { href: '/tokenomics', label: 'Token design', pathname: '/tokenomics' },
  { href: '/mathematical-appendix', label: 'Model', pathname: '/mathematical-appendix' },
  { href: '/#roadmap', label: 'Roadmap', section: 'roadmap' },
]

export default function Nav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    if (pathname !== '/') {
      return () => window.removeEventListener('scroll', onScroll)
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-38% 0px -54% 0px' },
    )

    NAV_LINKS.forEach(link => {
      if (!link.section) return
      const section = document.getElementById(link.section)
      if (section) observer.observe(section)
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [pathname])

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
        <Link href="/" className={styles.brand} onClick={closeMenu} aria-label="TimeVault Token home">
          <TVTLogo size={40} />
          <span className={styles.brandCopy}>
            <span className={styles.brandName}>TimeVault</span>
            <span className={styles.brandSub}>TOKEN · TVT</span>
          </span>
        </Link>

        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={`${styles.links} ${menuOpen ? styles.open : ''}`}
        >
          {NAV_LINKS.map(link => {
            const active = link.section
              ? pathname === '/' && activeSection === link.section
              : pathname === link.pathname
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.link} ${active ? styles.active : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            )
          })}
          <Link href="/#explore" className={styles.cta} onClick={closeMenu}>
            Explore guides <span aria-hidden="true">↗</span>
          </Link>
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
