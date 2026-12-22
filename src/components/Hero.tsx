import { useId, useState } from 'react'
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import { CONTACT_DATA, HERO_DATA, type SocialLink } from '../data/portfolio'
import './Hero.css'

type DisciplineKey = 'data' | 'ai' | 'app'

const DISCIPLINE_CAPTION: Record<DisciplineKey | 'all', string> = {
  all: 'SQL & Analytics inform modeling, which powers production software.',
  data: 'SQL, MySQL schemas, Power BI & DAX modeling across structured datasets.',
  ai: 'ML risk scoring and online no-regret learning for adaptive prioritization.',
  app: 'FastAPI backend services paired with clean React & TypeScript interfaces.',
}

function EngineeringSystemsDiagram() {
  const gridId = useId()
  const [active, setActive] = useState<DisciplineKey | null>(null)

  const stateClass = (key: DisciplineKey) => {
    if (!active) return ''
    return active === key ? ' is-focused' : ' is-dimmed'
  }

  return (
    <figure
      className="hero-diagram"
      aria-label="Conceptual architecture linking SQL and Data Analytics to Artificial Intelligence and Software Engineering"
    >
      <div className="hero-diagram-top">
        <span>Engineering Architecture</span>
        <span>03 Layers</span>
      </div>

      <svg
        viewBox="0 0 480 338"
        className="hero-diagram-svg"
        role="img"
        aria-label="Diagram connecting SQL and Data Analytics at the foundation to Artificial Intelligence and Software Engineering"
      >
        <defs>
          <pattern
            id={gridId}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="480" height="338" fill={`url(#${gridId})`} />

        {/* Subtle Architectural Hairlines */}
        <line x1="24" y1="68" x2="456" y2="68" className="diag-axis" />
        <line x1="24" y1="170" x2="456" y2="170" className="diag-axis" />
        <line x1="24" y1="272" x2="456" y2="272" className="diag-axis" />

        {/* Vertical Conduits */}
        <path
          d="M 150 238 L 150 218 L 200 218 L 200 202"
          className="diag-path"
        />
        <path
          d="M 330 238 L 330 218 L 280 218 L 280 202"
          className="diag-path"
        />
        <line x1="240" y1="138" x2="240" y2="100" className="diag-path-accent" />
        <path d="M 84 238 L 84 68 L 118 68" className="diag-path-subtle" />
        <path d="M 396 238 L 396 68 L 362 68" className="diag-path-subtle" />

        <circle cx="240" cy="119" r="3" className="diag-pin" />

        {/* Layer 3: Software Engineering */}
        <g
          className={`diag-group diag-enter-3${stateClass('app')}`}
          onMouseEnter={() => setActive('app')}
          onMouseLeave={() => setActive(null)}
        >
          <text x="24" y="26" className="diag-layer-label">
            APPLICATION
          </text>
          <rect
            x="118"
            y="36"
            width="244"
            height="64"
            rx="3"
            className="diag-box diag-box-accent"
          />
          <line x1="118" y1="36" x2="362" y2="36" className="diag-top-edge" />
          <text x="136" y="63" className="diag-title">
            Software Engineering
          </text>
          <text x="136" y="83" className="diag-sub">
            FastAPI · React · TypeScript
          </text>
        </g>

        {/* Layer 2: Artificial Intelligence */}
        <g
          className={`diag-group diag-enter-2${stateClass('ai')}`}
          onMouseEnter={() => setActive('ai')}
          onMouseLeave={() => setActive(null)}
        >
          <text x="24" y="128" className="diag-layer-label">
            INTELLIGENCE
          </text>
          <rect
            x="108"
            y="138"
            width="264"
            height="64"
            rx="3"
            className="diag-box"
          />
          <text x="126" y="165" className="diag-title">
            Artificial Intelligence
          </text>
          <text x="126" y="185" className="diag-sub">
            ML Scoring · Online No-Regret Learning
          </text>
        </g>

        {/* Layer 1: SQL & Data Analytics */}
        <g
          className={`diag-group diag-enter-1${stateClass('data')}`}
          onMouseEnter={() => setActive('data')}
          onMouseLeave={() => setActive(null)}
        >
          <text x="24" y="228" className="diag-layer-label">
            DATA CORE
          </text>
          <line
            x1="224"
            y1="272"
            x2="256"
            y2="272"
            className="diag-path-accent"
          />
          <rect
            x="52"
            y="238"
            width="172"
            height="68"
            rx="3"
            className="diag-box"
          />
          <text x="68" y="266" className="diag-title">
            SQL
          </text>
          <text x="68" y="286" className="diag-sub">
            MySQL · Relational Logic
          </text>

          <rect
            x="256"
            y="238"
            width="172"
            height="68"
            rx="3"
            className="diag-box"
          />
          <text x="272" y="266" className="diag-title">
            Data Analytics
          </text>
          <text x="272" y="286" className="diag-sub">
            Power BI · DAX · Modeling
          </text>
        </g>
      </svg>

      <figcaption className="hero-diagram-caption" aria-live="polite">
        {active ? DISCIPLINE_CAPTION[active] : DISCIPLINE_CAPTION.all}
      </figcaption>
    </figure>
  )
}

export function Hero() {
  const verifiedSocials = CONTACT_DATA.socials.filter(
    (s): s is SocialLink & { url: string } => Boolean(s.url),
  )

  return (
    <section id="home" className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-location">
            AI &amp; Data Science Undergraduate · Chennai
          </p>

          <h1 id="hero-heading" className="hero-title">
            {HERO_DATA.name}
          </h1>

          <p className="hero-intro">{HERO_DATA.introduction}</p>

          <div className="hero-actions">
            <a href={HERO_DATA.primaryCta.href} className="btn btn-primary">
              <span>{HERO_DATA.primaryCta.label}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href={HERO_DATA.secondaryCta.href} className="btn btn-secondary">
              <Mail size={16} aria-hidden="true" />
              <span>{HERO_DATA.secondaryCta.label}</span>
            </a>
          </div>

          <div className="hero-meta-bar">
            <ul className="hero-disciplines" aria-label="Core disciplines">
              {HERO_DATA.interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>

            {verifiedSocials.length > 0 && (
              <ul className="hero-socials" aria-label="External profiles">
                {verifiedSocials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hero-social-link"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="hero-visual">
          <EngineeringSystemsDiagram />
        </div>
      </div>
    </section>
  )
}
