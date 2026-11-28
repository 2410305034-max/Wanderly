import { useEffect, useState } from 'react'
import { ArrowUpIcon, CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons.jsx'

const links = [
  { label: 'Destinations', href: '#destinations' },
  { label: 'Why Wanderly', href: '#why-us' },
  { label: 'Stories', href: '#stories' },
  { label: 'Contact', href: '#newsletter' },
]

export default function Header({ theme, onToggleTheme, onPlanTrip }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      setProgress(height > 0 ? Math.min(100, (window.scrollY / height) * 100) : 0)
      setScrolled(window.scrollY > 8)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const go = (href) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="Wanderly home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M4 23 12 8l6 11 3.4-5.6L28 23H4Z" fill="currentColor" />
              <circle cx="23" cy="8" r="3" fill="#fbbf24" />
            </svg>
          </span>
          <span>wanderly<span className="brand-dot">.</span></span>
        </a>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation" id="main-nav">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={(event) => { event.preventDefault(); go(link.href) }}>
              {link.label}
            </a>
          ))}
          <button
            className="btn btn-primary nav-cta"
            onClick={() => { setMenuOpen(false); onPlanTrip() }}
          >
            Plan a trip
          </button>
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>
          <button
            className="icon-btn menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress / 100})` }} aria-hidden="true" />
    </header>
  )
}
