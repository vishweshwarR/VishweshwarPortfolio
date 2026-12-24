import { useEffect, useState, type ReactNode } from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { CommandPalette } from './CommandPalette'

interface LayoutProps {
  children: ReactNode
  drawerOpen: boolean
}

export function Layout({ children, drawerOpen }: LayoutProps) {
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (!drawerOpen && !event.repeat) setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [drawerOpen])

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar onSearch={() => setPaletteOpen(true)} />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  )
}
