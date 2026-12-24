import { ArrowUpRight, LockKeyhole, X } from 'lucide-react'
import { PROJECTS_DATA, RESEARCH_DATA, type ProjectId } from '../data/portfolio'
import { Modal } from './Modal'
import { ProjectDiagram } from './ProjectDiagram'
import './CaseStudyDrawer.css'

interface CaseStudyNarrative {
  index: string
  category: string
  problem: string
  architecture: string
  decisions: string[]
  outcomes: string
}

const CASE_STUDY_CONTENT: Record<ProjectId, CaseStudyNarrative> = {
  paypulse: {
    index: '01',
    category: 'Accounts receivable',
    problem:
      'Collections teams need to decide which overdue invoices to follow up on immediately and which can wait for a scheduled review.',
    architecture:
      'FastAPI validates invoice records from MySQL and extracts features for the risk model. The React interface then groups the ranked invoices into three follow-up tiers.',
    decisions: [
      'Separated MySQL invoice ledger modeling from FastAPI scoring services so feature extraction remains decoupled and testable.',
      'Displayed the factors behind each risk score so the collections team can see why an invoice received its priority.',
      'Organized the React frontend around prioritized collection tiers (P1, P2, P3) for clear operational triage.',
    ],
    outcomes:
      'The platform connects the invoice ledger, scoring service and collections queue in one workflow. The repository is private.',
  },
  enterprisepulse: {
    index: '02',
    category: 'Business Analytics · ASUSE 2025',
    problem:
      'Comparing how businesses use digital tools requires consistent definitions across survey records. The analysis starts with preparing those records for comparison.',
    architecture:
      'ASUSE 2025 survey records are queried and aggregated in MySQL/SQL, then structured into a Power BI semantic model powered by DAX measures across four adoption dimensions.',
    decisions: [
      'Pushed structural grouping and relational joins down to SQL/MySQL queries to keep the BI semantic layer clean.',
      'Modeled DAX measures consistently across Digital Tools, Online Presence, Digital Payments, and Record Systems.',
    ],
    outcomes:
      'The public repository documents the SQL modeling and Power BI workflow for analyzing digital adoption in ASUSE 2025.',
  },
  cabp: {
    index: '03',
    category: 'Research Engineering Framework',
    problem:
      'A fixed bug ranking can become outdated as a repository changes. Engineers also need to understand why one issue takes priority over another.',
    architecture:
      'Bug context features feed an interpretable decision-scoring model producing a ranked triage queue, while an online no-regret learning loop calibrates criteria weights sequentially from observed feedback.',
    decisions: [
      'Used online no-regret learning to update weights as new feedback arrives without waiting for batch retraining.',
      'Maintained transparent decision scoring weights so prioritization rationale stays inspectable alongside triage outputs.',
    ],
    outcomes:
      'Peer-reviewed conference framework presented at ICoSICS 2026 (Article ID: ICOSICS-788) at RVCE Bengaluru on 23 September 2026, with companion implementation on GitHub and paper indexed on IEEE Xplore.',
  },
}

interface CaseStudyDrawerProps {
  projectId: ProjectId
  onClose: () => void
}

export function CaseStudyDrawer({ projectId, onClose }: CaseStudyDrawerProps) {
  const project = PROJECTS_DATA.find(item => item.id === projectId)
  if (!project) return null

  const narrative = CASE_STUDY_CONTENT[projectId]
  const paper = projectId === 'cabp' ? RESEARCH_DATA[0].paperUrl : undefined

  return (
    <Modal className="drawer-panel" labelledBy="drawer-title" onClose={onClose}>
      <div className="drawer-header">
        <span className="label">Case study {narrative.index}</span>
        <span>{narrative.category}</span>
        <button type="button" className="drawer-close-btn" onClick={onClose} aria-label="Close case study drawer">
          <X size={22} aria-hidden="true" />
        </button>
      </div>
      <div className="drawer-body" tabIndex={0} data-initial-focus role="region" aria-label={project.title+' case study details'}>
        <h2 id="drawer-title">{project.title}</h2>
        <p className="drawer-subtitle">{project.subtitle}</p>
        <h3>{project.question}</h3>
        <p>{narrative.problem}</p>
        <div className="drawer-visual">
          <ProjectDiagram id={projectId} />
        </div>
        <h3>System design</h3>
        <p>{narrative.architecture}</p>
        <h3>Engineering decisions</h3>
        <ol>
          {narrative.decisions.map(decision => <li key={decision}>{decision}</li>)}
        </ol>
        <h3>{paper ? 'Publication' : 'Implementation'}</h3>
        <p>{narrative.outcomes}</p>
        <ul className="tool-list" aria-label="Technologies and methods">
          {project.tags.map(tag => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
      <div className="drawer-footer">
        {project.githubUrl ? (
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            GitHub <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ) : (
          <span><LockKeyhole size={15} aria-hidden="true" /> Private repository</span>
        )}
        {paper && <a href={paper} target="_blank" rel="noopener noreferrer" className="btn">
          IEEE Xplore <ArrowUpRight size={16} aria-hidden="true" />
        </a>}
        <button type="button" onClick={onClose} className="text-link drawer-done">Close</button>
      </div>
    </Modal>
  )
}
