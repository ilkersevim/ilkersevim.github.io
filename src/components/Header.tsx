import { useLayoutEffect, useRef, useState } from 'react'
import styles from './Header.module.css'
import { profile } from '../content/profile'
import { useActiveSection, type SectionId } from '../hooks/useActiveSection'
import { useLocale } from '../i18n/useLocale'
import { LanguageSwitcher } from './LanguageSwitcher'
import { ThemeToggle } from './ThemeToggle'

type Panel = 'menu' | 'language' | null

export function Header() {
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const activeSection = useActiveSection()
  const [panel, setPanel] = useState<Panel>(null)
  const { t } = useLocale()
  const menuOpen = panel === 'menu'

  // Wrapped sticky headers need an inset; short-screen static headers need none.
  useLayoutEffect(() => {
    const header = headerRef.current
    if (!header) return

    const updateHeaderOffset = () => {
      const position = window.getComputedStyle(header).position
      const height = position === 'sticky' || position === 'fixed'
        ? Math.ceil(header.getBoundingClientRect().height)
        : 0
      document.documentElement.style.setProperty(
        '--header-offset',
        `${height}px`,
      )
    }

    updateHeaderOffset()
    window.addEventListener('resize', updateHeaderOffset)

    const observer =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(updateHeaderOffset)
    observer?.observe(header)

    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', updateHeaderOffset)
      document.documentElement.style.removeProperty('--header-offset')
    }
  }, [])

  useLayoutEffect(() => {
    if (!panel) return
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setPanel(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [panel])

  const links: { href: `#${SectionId}`; label: string; id: SectionId }[] = [
    { href: '#experience', label: t.nav.experience, id: 'experience' },
    { href: '#work', label: t.nav.work, id: 'work' },
    { href: '#packages', label: t.nav.packages, id: 'packages' },
    { href: '#skills', label: t.nav.skills, id: 'skills' },
    { href: '#about', label: t.nav.about, id: 'about' },
    { href: '#contact', label: t.nav.contact, id: 'contact' },
  ]

  function toggleMenu() {
    const next = menuOpen ? null : 'menu'
    setPanel(next)
    if (next) {
      window.requestAnimationFrame(() =>
        navRef.current?.querySelector<HTMLElement>('a')?.focus(),
      )
    }
  }

  return (
    <header
      ref={headerRef}
      className={styles.header}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setPanel(null)
          menuButtonRef.current?.focus()
        }
      }}
      onBlur={(event) => {
        const next = event.relatedTarget as Node | null
        if (next && !event.currentTarget.contains(next)) setPanel(null)
      }}
    >
      <div className={`shell ${styles.inner}`}>
        <a
          className={styles.brand}
          href="#top"
          aria-label={`${profile.name} ${t.a11y.brandTop}`}
        >
          {profile.name}
        </a>
        <nav
          id="site-menu"
          ref={navRef}
          className={[styles.nav, menuOpen ? styles.navOpen : ''].join(' ')}
          aria-label={t.a11y.primaryNav}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={activeSection === link.id ? styles.active : undefined}
              aria-current={activeSection === link.id ? 'location' : undefined}
              onClick={() => setPanel(null)}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className={styles.toggles}>
          <LanguageSwitcher
            open={panel === 'language'}
            onOpenChange={(open) => setPanel(open ? 'language' : null)}
          />
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={toggleMenu}
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
            <span className="visually-hidden">
              {menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
