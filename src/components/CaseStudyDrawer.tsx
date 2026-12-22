import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, BookOpen, GitBranch, Lock, X } from 'lucide-react'
import { PROJECTS_DATA, RESEARCH_DATA } from '../data/portfolio'
import {
  CabpFrameworkSvg,
  EnterprisePulseAnalyticsSvg,
  PayPulseArchitectureSvg,
} from './ProjectVisuals'
import './CaseStudyDrawer.css'

export type CaseStudyId = 'paypulse' | 'enterprisepulse' | 'cabp'

interface CaseStudyDrawerProps {
  projectId: CaseStudyId | null
  onClose: () => void
}

interface CaseStudyNarrative {
  index: string
  category: string
  problem: string
  architecture: string
  decisions: string[]
  outcomes: string
}

const CASE_STUDY_CONTENT: Record<CaseStudyId, CaseStudyNarrative> = {
  paypulse: {
    index: '01',
    category: 'Featured Flagship Platform',
    problem:
      'Accounts receivable teams require structured prioritization to decide which overdue invoices warrant immediate follow-up versus standard scheduling.',
    architecture:
      'Relational financial records stored in MySQL are validated and served via FastAPI endpoints into an explainable machine learning scoring engine, surfacing ranked collection queues in a React interface.',
    decisions: [
      'Separated MySQL invoice ledger modeling from FastAPI scoring services so feature extraction remains decoupled and testable.',
      'Paired machine learning risk scoring with transparent priority drivers rather than black-box classifications.',
      'Organized the React frontend around prioritized collection tiers (P1, P2, P3) for clear operational triage.',
    ],
    outcomes:
      'Delivered as an end-to-end financial intelligence and collections prioritization platform (private case study; no public repository or live demo linked).',
  },
  enterprisepulse: {
    index: '02',
    category: 'Business Analytics · ASUSE 2025',
    problem:
      'Understanding enterprise digital adoption across survey records requires clean relational aggregation before visual exploration across multiple operational dimensions.',
    architecture:
      'ASUSE 2025 survey records are queried and aggregated in MySQL/SQL, then structured into a Power BI semantic model powered by DAX measures across four adoption dimensions.',
    decisions: [
      'Pushed structural grouping and relational joins down to SQL/MySQL queries to keep the BI semantic layer clean.',
      'Modeled DAX measures consistently across Digital Tools, Online Presence, Digital Payments, and Record Systems.',
    ],
    outcomes:
      'Published open-source repository documenting the SQL modeling and Power BI analytical framework for ASUSE 2025 digital adoption analysis.',
  },
  cabp: {
    index: '03',
    category: 'Research Engineering Framework',
    problem:
      'Static bug prioritization heuristics fail to adapt when repository context shifts, while opaque ML rankers make engineering triage decisions difficult to audit.',
    architecture:
      'Bug context features feed an interpretable decision-scoring model producing a ranked triage queue, while an online no-regret learning loop calibrates criteria weights sequentially from observed feedback.',
    decisions: [
      'Used online no-regret learning rather than batch retraining so scoring weights adapt continuously across incoming bug streams.',
      'Maintained transparent decision scoring weights so prioritization rationale stays inspectable alongside triage outputs.',
    ],
    outcomes:
      'Peer-reviewed conference framework presented at ICoSICS 2026 (Article ID: ICOSICS-788) at RVCE Bengaluru on 23 September 2026, with companion implementation on GitHub and paper indexed on IEEE Xplore.',
  },
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function CaseStudyDrawer({ projectId, onClose }: CaseStudyDrawerProps) {
  const panelRef = useRef<HTMLDivElement | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!projectId) return

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus()
    }, 20)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        )
        if (focusables.length === 0) return

        const first = focusables[0]
        const last = focusables[focusables.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = prevOverflow
      if (previousFocusRef.current?.isConnected) {
        previousFocusRef.current.focus()
      }
    }
  }, [onClose, projectId])

  if (!projectId) return null

  const project = PROJECTS_DATA.find((p) => p.id === projectId)
  const narrative = CASE_STUDY_CONTENT[projectId]
  const research =
    projectId === 'cabp'
      ? RESEARCH_DATA.find((r) => r.id === 'cabp-icosics-2026')
      : undefined

  if (!project) return null

  return createPortal(
    <div
      className="drawer-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={panelRef}
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
      >
        <div className="drawer-header">
          <div className="drawer-header-meta">
            <span className="drawer-index">{narrative.index}</span>
            <span className="drawer-sep" aria-hidden="true" />
            <span className="drawer-category">{narrative.category}</span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
            aria-label="Close case study drawer"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          <h2 id="drawer-title" className="drawer-title">
            {project.title}
          </h2>
          <p className="drawer-subtitle">{project.description}</p>

          <div className="drawer-visual-zoom">
            {projectId === 'paypulse' && <PayPulseArchitectureSvg />}
            {projectId === 'enterprisepulse' && (
              <EnterprisePulseAnalyticsSvg animateBars={true} />
            )}
            {projectId === 'cabp' && <CabpFrameworkSvg />}
          </div>

          <div className="drawer-sections">
            <section className="drawer-section">
              <h3>Problem</h3>
              <p>{narrative.problem}</p>
            </section>

            <section className="drawer-section">
              <h3>Architecture</h3>
              <p>{narrative.architecture}</p>
            </section>

            <section className="drawer-section">
              <h3>Key Engineering Decisions</h3>
              <ul className="drawer-list">
                {narrative.decisions.map((decision) => (
                  <li key={decision}>{decision}</li>
                ))}
              </ul>
            </section>

            <section className="drawer-section">
              <h3>Outcome &amp; Verified Context</h3>
              <p>{narrative.outcomes}</p>
            </section>

            <section className="drawer-section">
              <h3>Stack</h3>
              <ul className="drawer-stack" aria-label={`${project.title} stack`}>
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <div className="drawer-footer">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <GitBranch size={15} aria-hidden="true" />
              <span>View GitHub Repository</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : (
            <span className="drawer-private-badge">
              <Lock size={13} aria-hidden="true" />
              <span>Private Repository</span>
            </span>
          )}

          {research?.paperUrl && (
            <a
              href={research.paperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <BookOpen size={15} aria-hidden="true" />
              <span>Read on IEEE Xplore</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
