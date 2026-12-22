import { ArrowUp } from 'lucide-react'
import { CONTACT_DATA } from '../data/portfolio'
import './Footer.css'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Vishweshwar R
        </p>

        <div className="footer-right">
          <ul className="footer-socials" aria-label="Social links">
            {CONTACT_DATA.socials.map((social) =>
              social.url ? (
                <li key={social.label}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    {social.label}
                  </a>
                </li>
              ) : null,
            )}
          </ul>

          <span className="footer-divider" aria-hidden="true" />

          <a href="#home" className="footer-top-link" aria-label="Back to top">
            <span>Back to top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
