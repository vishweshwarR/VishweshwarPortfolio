import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { CONTACT_DATA } from '../data/portfolio'
import { useCopyEmail } from '../hooks/useCopyEmail'
import './Contact.css'

export function Contact() {
  const { heading, description, email, socials } = CONTACT_DATA
  const { copy, status } = useCopyEmail(email)
  return (
    <section id="contact" tabIndex={-1} className="section contact" aria-labelledby="contact-heading">
      <div className="container contact-grid">
        <div>
          <h2 id="contact-heading" className="section-title">{heading}</h2>
          <p>{description}</p>
          {email && (
            <div className="contact-email">
              <a href={'mailto:'+email}>{email}</a>
              <button type="button" className="contact-copy-btn" title="Copy email"
                aria-label="Copy email address to clipboard" onClick={() => void copy()}>
                {status === 'copied' ? <Check aria-hidden="true" size={19} /> : <Copy aria-hidden="true" size={19} />}
              </button>
            </div>
          )}
          <p className="contact-copy-status" role="status">
            {status === 'copied' && 'Email address copied to clipboard.'}
            {status === 'error' && 'Copy blocked. Select the email address to copy it manually.'}
          </p>
        </div>
        <ul aria-label="Profiles">
          {socials.map(({ label, handle, url }) => url && (
            <li key={label}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {label} <span>{handle}</span><ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
