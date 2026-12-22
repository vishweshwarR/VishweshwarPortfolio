import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  GitBranch,
  Mail,
} from 'lucide-react'
import { CONTACT_DATA, type SocialLink } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import './Contact.css'

function renderSocialIcon(label: SocialLink['label']) {
  switch (label) {
    case 'GitHub':
      return <GitBranch size={16} aria-hidden="true" />
    case 'LinkedIn':
      return <Briefcase size={16} aria-hidden="true" />
    case 'LeetCode':
      return <Code2 size={16} aria-hidden="true" />
  }
}

async function copyEmailSafe(email: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(email)
      return true
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = email
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

export function Contact() {
  const { ref, isVisible } = useReveal<HTMLElement>()
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle',
  )
  const resetTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current)
      }
    }
  }, [])

  const handleCopyEmail = async () => {
    if (!CONTACT_DATA.email) return
    const ok = await copyEmailSafe(CONTACT_DATA.email)
    setCopyStatus(ok ? 'copied' : 'error')
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current)
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle')
      resetTimerRef.current = null
    }, 2200)
  }

  return (
    <section
      id="contact"
      ref={ref}
      className={`section contact-section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="contact-heading"
    >
      <div className="container contact-grid">
        <div className="contact-primary">
          <span className="section-label">Contact</span>
          <h2 id="contact-heading" className="contact-headline">
            {CONTACT_DATA.heading}
          </h2>
          <p className="contact-lead">{CONTACT_DATA.description}</p>

          {CONTACT_DATA.email && (
            <div className="contact-email-group">
              <div className="contact-email-actions">
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="btn btn-primary"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>{CONTACT_DATA.email}</span>
                </a>

                <button
                  type="button"
                  className={`btn btn-secondary contact-copy-btn${copyStatus === 'copied' ? ' is-copied' : ''}`}
                  onClick={() => void handleCopyEmail()}
                  aria-label="Copy email address to clipboard"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check
                        size={16}
                        className="contact-copy-check"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
              <span className="contact-copy-status" aria-live="polite">
                {copyStatus === 'copied'
                  ? 'Email address copied to clipboard.'
                  : copyStatus === 'error'
                    ? 'Copy blocked by browser — please copy manually.'
                    : ''}
              </span>
            </div>
          )}
        </div>

        <div className="contact-secondary">
          <span className="contact-directory-label">Profiles</span>
          <ul className="contact-directory" aria-label="External profiles">
            {CONTACT_DATA.socials.map((social) =>
              social.url ? (
                <li key={social.label}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-directory-link"
                  >
                    <span className="contact-directory-identity">
                      <span className="contact-directory-icon">
                        {renderSocialIcon(social.label)}
                      </span>
                      <span className="contact-directory-name">
                        {social.label}
                      </span>
                    </span>

                    <span className="contact-directory-right">
                      {social.handle && (
                        <span className="contact-directory-handle">
                          {social.handle}
                        </span>
                      )}
                      <ArrowUpRight
                        size={16}
                        className="contact-directory-arrow"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                </li>
              ) : null,
            )}
          </ul>
        </div>
      </div>
    </section>
  )
}
