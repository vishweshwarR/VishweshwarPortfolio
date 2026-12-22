import { ArrowUpRight, GitBranch, Lock } from 'lucide-react'
import { PROJECTS_DATA, RESEARCH_DATA } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import type { CaseStudyId } from './CaseStudyDrawer'
import {
  CabpFrameworkSvg,
  EnterprisePulseAnalyticsSvg,
  PayPulseArchitectureSvg,
} from './ProjectVisuals'
import './Projects.css'

interface ProjectsProps {
  onOpenCaseStudy: (id: CaseStudyId) => void
}

export function Projects({ onOpenCaseStudy }: ProjectsProps) {
  const { ref: sectionRef, isVisible } = useReveal<HTMLElement>(0.06)
  const { ref: enterpriseRef, isVisible: enterpriseVisible } =
    useReveal<HTMLElement>(0.18)

  const paypulse = PROJECTS_DATA.find((p) => p.id === 'paypulse')
  const enterprisepulse = PROJECTS_DATA.find((p) => p.id === 'enterprisepulse')
  const cabp = PROJECTS_DATA.find((p) => p.id === 'cabp')
  const cabpResearch = RESEARCH_DATA.find((r) => r.id === 'cabp-icosics-2026')

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`section projects-section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="projects-header-grid">
          <div>
            <span className="section-label">Selected Work</span>
            <h2 id="projects-heading" className="section-title">
              Engineering &amp; Research Projects
            </h2>
          </div>
          <p className="projects-intro-note">
            Three distinct systems across B2B accounts receivable intelligence,
            enterprise adoption analytics, and adaptive bug prioritization.
          </p>
        </div>

        <div className="case-studies">
          {/* 1. PayPulse — Flagship Asymmetric Split */}
          {paypulse && (
            <article className="case-study case-paypulse">
              <div className="case-paypulse-brief">
                <div className="case-kicker-row">
                  <span className="case-index">01</span>
                  <span className="case-divider" aria-hidden="true" />
                  <span className="case-category">Flagship Platform</span>
                </div>

                <h3 className="case-title-lg">
                  <button
                    type="button"
                    className="case-title-trigger"
                    onClick={() => onOpenCaseStudy('paypulse')}
                  >
                    <span>{paypulse.title}</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </button>
                </h3>
                <p className="case-summary">{paypulse.description}</p>
                <p className="case-body">
                  Integrates MySQL invoice ledgers, FastAPI scoring endpoints,
                  and explainable ML risk evaluation into a React collections
                  prioritization workflow.
                </p>

                <ul
                  className="case-stack-list"
                  aria-label="PayPulse technologies"
                >
                  {paypulse.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>

                <div className="case-footer-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onOpenCaseStudy('paypulse')}
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                  <span className="case-private-note">
                    <Lock size={13} aria-hidden="true" />
                    <span>Private repository</span>
                  </span>
                </div>
              </div>

              <div className="case-paypulse-visual">
                <PayPulseArchitectureSvg />
              </div>
            </article>
          )}

          {/* 2. EnterprisePulse — Wide Analytical Composition */}
          {enterprisepulse && (
            <article ref={enterpriseRef} className="case-study case-enterprise">
              <EnterprisePulseAnalyticsSvg animateBars={enterpriseVisible} />

              <div className="case-enterprise-footer">
                <div className="case-enterprise-left">
                  <div className="case-kicker-row">
                    <span className="case-index">02</span>
                    <span className="case-divider" aria-hidden="true" />
                    <span className="case-category">
                      Analytics · ASUSE 2025
                    </span>
                  </div>
                  <h3 className="case-title-md">
                    <button
                      type="button"
                      className="case-title-trigger"
                      onClick={() => onOpenCaseStudy('enterprisepulse')}
                    >
                      <span>{enterprisepulse.title}</span>
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </button>
                  </h3>
                  <p className="case-summary">
                    Business digital adoption analytics using ASUSE 2025 data.
                  </p>
                </div>

                <div className="case-enterprise-right">
                  <ul
                    className="case-stack-list"
                    aria-label="EnterprisePulse technologies"
                  >
                    <li>ASUSE 2025</li>
                    {enterprisepulse.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <div className="case-footer-actions">
                    <button
                      type="button"
                      className="case-link-action"
                      onClick={() => onOpenCaseStudy('enterprisepulse')}
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                    {enterprisepulse.githubUrl && (
                      <a
                        href={enterprisepulse.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="case-link-muted"
                      >
                        <GitBranch size={14} aria-hidden="true" />
                        <span>GitHub</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* 3. CABP — Reverse-Split Research Engineering Case Study */}
          {cabp && (
            <article className="case-study case-cabp">
              <div className="case-cabp-visual">
                <CabpFrameworkSvg />
              </div>

              <div className="case-cabp-brief">
                <div className="case-kicker-row">
                  <span className="case-index">03</span>
                  <span className="case-divider" aria-hidden="true" />
                  <span className="case-category">Research Framework</span>
                </div>

                <h3 className="case-title-md">
                  <button
                    type="button"
                    className="case-title-trigger"
                    onClick={() => onOpenCaseStudy('cabp')}
                  >
                    <span>{cabp.title}</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </button>
                </h3>
                <p className="case-summary">{cabp.description}</p>

                {cabpResearch && (
                  <dl className="case-meta-row">
                    <div>
                      <dt>Conference</dt>
                      <dd>{cabpResearch.conference}</dd>
                    </div>
                    <div>
                      <dt>Article ID</dt>
                      <dd>{cabpResearch.articleId}</dd>
                    </div>
                    <div>
                      <dt>Presented</dt>
                      <dd>
                        {cabpResearch.presentationVenue},{' '}
                        {cabpResearch.presentationDate}
                      </dd>
                    </div>
                  </dl>
                )}

                <div className="case-footer-actions">
                  <button
                    type="button"
                    className="case-link-action"
                    onClick={() => onOpenCaseStudy('cabp')}
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                  {cabp.githubUrl && (
                    <a
                      href={cabp.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="case-link-muted"
                    >
                      <GitBranch size={14} aria-hidden="true" />
                      <span>GitHub</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  )
}
