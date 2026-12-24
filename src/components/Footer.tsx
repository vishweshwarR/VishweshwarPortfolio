import { ArrowUp } from 'lucide-react'
import { HERO_DATA } from '../data/portfolio'
import './Footer.css'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} {HERO_DATA.name}</span>
        <a href="#home">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  )
}
