import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  GitBranch,
  Hash,
  MapPin,
} from 'lucide-react'
import { RESEARCH_DATA } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import './Research.css'

export function Research() {
  const { ref, isVisible } = useReveal<HTMLElement>()

  return (
    <section
      id="research"
      ref={ref}
      className={`section research-section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="research-heading"
    >
      <div className="container">
        <div className="research-header-grid">
          <div>
            <span className="section-label">Research</span>
            <h2 id="research-heading" className="section-title">
              Academic Publication
            </h2>
          </div>
          <p className="research-header-note">
            Peer-reviewed conference publication presented at ICoSICS 2026 on
            adaptive, transparent bug prioritization.
          </p>
        </div>

        <div className="research-list">
          {RESEARCH_DATA.map((item) => (
            <article key={item.id} className="research-monograph">
              <div className="research-monograph-top">
                <div className="research-main">
                  <div className="research-eyebrow-row">
                    <span className="research-tag">IEEE Conference Paper</span>
                    <span className="research-venue-inline">
                      {item.conference} · {item.articleId}
                    </span>
                  </div>

                  <h3 className="research-paper-title">{item.title}</h3>
                  <p className="research-paper-summary">{item.summary}</p>

                  <div className="research-actions">
                    {item.paperUrl && (
                      <a
                        href={item.paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        <BookOpen size={16} aria-hidden="true" />
                        <span>Read Paper on IEEE Xplore</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary"
                      >
                        <GitBranch size={16} aria-hidden="true" />
                        <span>View GitHub Repository</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <aside
                  className="research-schematic"
                  aria-label="CABP adaptive scoring mechanism overview"
                >
                  <div className="schematic-header">
                    <span>FRAMEWORK MECHANISM</span>
                    <span>CABP</span>
                  </div>

                  <div className="schematic-stages">
                    <div className="schematic-stage">
                      <span className="schematic-step">01</span>
                      <div>
                        <strong>Context Signal Encoding</strong>
                        <span>Multi-factor issue attributes</span>
                      </div>
                    </div>

                    <div className="schematic-stage">
                      <span className="schematic-step">02</span>
                      <div>
                        <strong>Transparent Decision Scoring</strong>
                        <span>Explicit weighted prioritization</span>
                      </div>
                    </div>

                    <div className="schematic-stage is-adaptive">
                      <span className="schematic-step">03</span>
                      <div>
                        <strong>Online No-Regret Update</strong>
                        <span>Self-adapting weight calibration</span>
                      </div>
                    </div>
                  </div>
                </aside>
              </div>

              <dl
                className="research-metadata-bar"
                aria-label="Publication and presentation metadata"
              >
                <div className="research-meta-cell">
                  <dt>
                    <BookOpen size={14} aria-hidden="true" />
                    <span>Conference</span>
                  </dt>
                  <dd>{item.conference}</dd>
                </div>

                <div className="research-meta-cell">
                  <dt>
                    <Hash size={14} aria-hidden="true" />
                    <span>Article ID</span>
                  </dt>
                  <dd>{item.articleId}</dd>
                </div>

                <div className="research-meta-cell">
                  <dt>
                    <MapPin size={14} aria-hidden="true" />
                    <span>Presentation Venue</span>
                  </dt>
                  <dd>{item.presentationVenue}</dd>
                </div>

                <div className="research-meta-cell">
                  <dt>
                    <Calendar size={14} aria-hidden="true" />
                    <span>Presentation Date</span>
                  </dt>
                  <dd>{item.presentationDate}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
