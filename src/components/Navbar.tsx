import { useCallback, useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_ITEMS } from '../data/portfolio'
import './Navbar.css'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('#home')
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false })
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const navListRef = useRef<HTMLUListElement | null>(null)
  const progressFillRef = useRef<HTMLDivElement | null>(null)

  const updateIndicator = useCallback((href: string) => {
    const activeLink = linkRefs.current[href]
    if (!activeLink) return
    setIndicator({
      left: activeLink.offsetLeft,
      width: activeLink.offsetWidth,
      ready: true,
    })
  }, [])

  // Active section tracking (handles top-of-page, middle sections, and bottom-of-page Contact)
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''))
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const atBottom =
          window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 24
        if (atBottom) {
          setActiveHref('#contact')
          return
        }
        if (window.scrollY < 48) {
          setActiveHref('#home')
          return
        }
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`)
          }
        }
      },
      { rootMargin: '-28% 0px -56% 0px' },
    )

    for (const section of sections) {
      observer.observe(section)
    }

    const handleBoundaryScroll = () => {
      if (window.scrollY < 48) {
        setActiveHref('#home')
        return
      }
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 24
      if (atBottom) {
        setActiveHref('#contact')
      }
    }

    window.addEventListener('scroll', handleBoundaryScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleBoundaryScroll)
    }
  }, [])

  // Zero-rerender GPU scroll progress rail
  useEffect(() => {
    let frameId: number | null = null

    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight
      const ratio =
        scrollable > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollable))
          : 0
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${ratio})`
      }
      frameId = null
    }

    const handleScroll = () => {
      if (frameId !== null) return
      frameId = window.requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (frameId !== null) window.cancelAnimationFrame(frameId)
    }
  }, [])

  // Keep sliding underline aligned on active change, resize, and web-font load
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => updateIndicator(activeHref))
    const handleResize = () => updateIndicator(activeHref)
    window.addEventListener('resize', handleResize)

    let resizeObserver: ResizeObserver | null = null
    if (navListRef.current && 'ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(() => updateIndicator(activeHref))
      resizeObserver.observe(navListRef.current)
    }

    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => updateIndicator(activeHref))
    }

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      resizeObserver?.disconnect()
    }
  }, [activeHref, updateIndicator])

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const handleLinkClick = (href: string) => {
    setActiveHref(href)
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container navbar">
        <a
          href="#home"
          className="navbar-brand"
          aria-label="Vishweshwar R home"
          onClick={() => handleLinkClick('#home')}
        >
          <span className="brand-monogram" aria-hidden="true">
            VR<span className="brand-period">.</span>
          </span>
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-name">Vishweshwar R</span>
        </a>

        <nav className="navbar-nav" aria-label="Primary navigation">
          <ul ref={navListRef} className="navbar-links">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href
              return (
                <li key={item.href}>
                  <a
                    ref={(el) => {
                      linkRefs.current[item.href] = el
                    }}
                    href={item.href}
                    className={`navbar-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleLinkClick(item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
            <span
              className={`navbar-slider${indicator.ready ? ' is-ready' : ''}`}
              aria-hidden="true"
              style={{
                transform: `translateX(${indicator.left}px) scaleX(${indicator.width})`,
              }}
            />
          </ul>
        </nav>

        <button
          type="button"
          className="navbar-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={
            menuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="scroll-progress-track" aria-hidden="true">
        <div ref={progressFillRef} className="scroll-progress-fill" />
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <ul className="container mobile-nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`mobile-nav-link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleLinkClick(item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
