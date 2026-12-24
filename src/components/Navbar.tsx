import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Search, X } from 'lucide-react'
import { NAV_ITEMS } from '../data/portfolio'
import './Navbar.css'

const isMac = /Mac|iPhone|iPad/.test(navigator.platform)

export function Navbar({ onSearch }: { onSearch: () => void }) {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('#home')
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const progress = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sections = NAV_ITEMS.map(({ href }) => document.querySelector(href))
    let frame = 0
    const update = () => {
      frame = 0
      const distance = document.documentElement.scrollHeight - window.innerHeight
      const ratio = distance > 0 ? Math.max(0, Math.min(1, window.scrollY / distance)) : 0
      const line = Math.max((header.current?.clientHeight ?? 0) + 10, innerHeight * .26)
      let active = '#home'
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= line) active = '#' + section.id
      }
      // On tall screens the last two anchors can share the same scroll position.
      const atEnd = window.scrollY >= distance - 2
      const targetingExperience = location.hash === '#experience' &&
        (document.getElementById('experience')?.getBoundingClientRect().top ?? 0) >=
          (header.current?.clientHeight ?? 0) - 2
      setCurrent(atEnd ? (targetingExperience ? '#experience' : '#contact') : active)
      if (progress.current) progress.current.style.transform = `scaleX(${ratio})`
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', schedule)
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('hashchange', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 871px)')
    const close = () => setOpen(false)
    const outside = (event: Event) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close()
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k')) {
        toggle.current?.focus()
        close()
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    desktop.addEventListener('change', close)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      desktop.removeEventListener('change', close)
    }
  }, [open])

  const links = NAV_ITEMS.slice(1).map(({ label, href }) => (
    <a key={href} href={href} onClick={() => setOpen(false)}
      aria-current={current === href ? 'location' : undefined}>
      {label}
      {href === '#contact' && <ArrowUpRight size={16} aria-hidden="true" />}
    </a>
  ))

  return (
    <header className="site-header" ref={header}>
      <div className="container navbar">
        <a className="wordmark" aria-label="Vishweshwar R home" href="#home"
          aria-current={current === '#home' ? 'location' : undefined} onClick={() => setOpen(false)}>
          VR<span>.</span>
        </a>
        <nav className="desktop-links" aria-label="Primary navigation">{links.slice(0, -1)}</nav>
        <button className="search-shortcut" type="button" aria-label="Open command palette"
          title="Search sections and profiles" aria-keyshortcuts="Control+k Meta+k" aria-haspopup="dialog"
          onClick={() => { setOpen(false); onSearch() }}>
          <Search size={17} aria-hidden="true" />
          <kbd>{isMac ? '⌘ K' : 'Ctrl K'}</kbd>
        </button>
        <div className="contact-link">{links.at(-1)}</div>
        <button className="navbar-toggle" ref={toggle} type="button" aria-expanded={open}
          aria-controls="mobile-navigation" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen(!open)}>
          {open ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!open}>
        <div className="container">
          <a href="#home" aria-current={current === '#home' ? 'location' : undefined}
            onClick={() => setOpen(false)}>Home</a>
          {links}
        </div>
      </nav>
      <div className="scroll-progress-fill" ref={progress} aria-hidden="true" />
    </header>
  )
}
