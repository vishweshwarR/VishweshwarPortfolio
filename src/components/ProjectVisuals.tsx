import { useId, useState } from 'react'
import './ProjectVisuals.css'

type Annotation = [title: string, description: string]

function useDiagram(notes: Annotation[], initial = 0) {
  const captionId = useId()
  const [selected, select] = useState(initial)

  function control(index: number) {
    return {
      'aria-controls': captionId,
      'aria-pressed': selected === index,
      onClick: () => select(index),
      onFocus: () => select(index),
      onMouseEnter: () => select(index),
    }
  }

  // Share one grid cell so long annotations can't shift the page on selection.
  const caption = (
    <figcaption id={captionId} aria-live="polite" aria-atomic="true">
      {notes.map(([title, text], index) => (
        <span key={title} aria-hidden={selected !== index}>
          <strong>{title}</strong> {text}
        </span>
      ))}
    </figcaption>
  )
  return { control, caption }
}

const priorities = ['Immediate action', 'Scheduled review', 'Standard follow-up']

export function PayPulseArchitectureSvg() {
  const { control, caption } = useDiagram([
    ['Invoice ledger', 'MySQL stores invoices and their payment history.'],
    ['FastAPI', 'The API validates records and extracts features for scoring.'],
    ['Risk scoring', 'The model ranks invoices and shows which factors drive each priority.'],
    ['Immediate action', 'The React queue surfaces P1 invoices for immediate follow-up.'],
    ['Scheduled review', 'P2 marks invoices for a scheduled review in the React queue.'],
    ['Standard follow-up', 'P3 keeps invoices in the standard collections workflow.'],
  ], 2)

  return (
    <figure className="project-figure figure-paypulse" aria-label="PayPulse invoice prioritization. Select a stage to explore the workflow.">
      <div className="diagram-body pay-flow">
        <div className="stage-row">
          <button type="button" {...control(0)}>
            <svg className="stage-art" viewBox="0 0 94 94" aria-hidden="true">
              <g fill="var(--paper)">
                <path d="M6 4h53v68H6zM16 13h53v68H16z" />
                <path d="M26 22h43l13 13v55H26z" />
              </g>
              <path d="M69 22v13h13M33 33h17M33 41h41M33 50h20m9 0h12M33 57h16m13 0h12M33 64h22m7 0h12M33 71h41M59 78h15" />
            </svg>
            <span className="stage-label">Invoices</span>
          </button>
          <button type="button" {...control(1)}>
            <svg className="stage-art" viewBox="0 0 94 94" aria-hidden="true">
              <circle cx="47" cy="47" r="20" fill="var(--sage)" />
              <path d="M42 40l-7 7 7 7m10-14 7 7-7 7m-3-17-4 20" strokeWidth="2" />
            </svg>
            <span className="stage-label">FastAPI</span>
          </button>
          <button type="button" {...control(2)}>
            <span className="score-engine" aria-hidden="true">
              <svg className="stage-art" viewBox="0 0 94 94">
                <path d="M47 1l46 46-46 46L1 47Z" fill="currentColor" />
                <path d="M47 8l39 39-39 39L8 47Z" stroke="var(--sage)" strokeWidth="1" />
              </svg>
              <b>ML</b>
            </span>
            <span className="stage-label">Risk scoring</span>
          </button>
        </div>
        <svg className="priority-split" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 150H100 M15 150Q45 150 45 130V70Q45 50 75 50H100 M15 150Q45 150 45 170V230Q45 250 75 250H100" />
        </svg>
        <svg className="priority-fan" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M250 0V40 M250 4Q250 18 236 18H64Q50 18 50 32V40 M164 18Q150 18 150 32V40" />
        </svg>
        <div className="priority-list">
          {priorities.map((title, index) => (
            <button type="button" key={title} {...control(index + 3)}>
              <span className="priority-code">P{index + 1}</span>
              <span className="stage-label">{title}</span>
            </button>
          ))}
        </div>
      </div>
      {caption}
    </figure>
  )
}

const dimensions: Annotation[] = [
  ['Digital tools', 'Basic utilities, core tooling and integrated operations.'],
  ['Online presence', 'Web listings, platform stores and direct portals.'],
  ['Digital payments', 'UPI and mobile payments, bank transfers and gateway settlement.'],
  ['Record systems', 'Spreadsheets, SQL ledgers and cloud reporting.'],
]

export function EnterprisePulseAnalyticsSvg() {
  const { control, caption } = useDiagram(dimensions)
  return (
    <figure className="project-figure figure-enterprise" aria-label="EnterprisePulse data model. Select an adoption dimension to see its categories.">
      <div className="diagram-body">
        <div className="stage-row">
          <div>
            <svg className="stage-art" viewBox="0 0 80 80" aria-hidden="true">
              <rect x="6" y="14" width="68" height="52" rx="3" fill="var(--paper)" />
              <path d="M6 26H74M6 36H74M6 46H74M6 56H74M30 26V66M52 26V66" />
              <path d="M6 26V17Q6 14 9 14H71Q74 14 74 17V26Z" fill="currentColor" />
              <path d="M12 20H24" stroke="var(--paper)" />
            </svg>
            <span>ASUSE 2025</span>
          </div>
          <div>
            <svg className="stage-art" viewBox="0 0 80 80" aria-hidden="true">
              <path d="M12 19V61a28 10 0 0 0 56 0V19" fill="var(--paper)" />
              <ellipse cx="40" cy="19" rx="28" ry="10" fill="var(--sage)" />
              <path d="M12 33a28 10 0 0 0 56 0M12 47a28 10 0 0 0 56 0" />
              <path d="M19 32l4 2m-4 12 4 2m-4 12 4 2" strokeWidth="2.5" />
            </svg>
            <span>SQL joins</span>
          </div>
          <div>
            <svg className="stage-art" viewBox="0 0 80 80" aria-hidden="true">
              <path d="M40 4 71 22V58L40 76 9 58V22Z" fill="var(--paper)" />
              <path d="M40 40 71 22V58L40 76Z" fill="currentColor" />
              <path d="M9 22 40 4 71 22 40 40Z" fill="var(--sage)" />
              <path d="M24.5 13 55.5 31M55.5 13 24.5 31V67M9 40 40 58" />
              <path d="M55.5 32V66M41 58 70 41" stroke="var(--sage)" />
            </svg>
            <span>Power BI &amp; DAX</span>
          </div>
        </div>
        <svg className="dimension-split" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M333.33 0V11Q333.33 20 321 20H62Q50 20 50 32V40 M333.33 10Q333.33 20 342 20Q350 20 350 32V40 M162 20Q150 20 150 32V40 M262 20Q250 20 250 32V40" />
        </svg>
        <div className="dimension-list">
          {dimensions.map(([dimension], index) => (
            <button type="button" key={dimension} {...control(index)}>
              <span className="stage-label">{dimension}</span>
            </button>
          ))}
        </div>
      </div>
      {caption}
    </figure>
  )
}

export function CabpFrameworkSvg() {
  const { control, caption } = useDiagram([
    ['Bug context', 'The framework extracts signals from issue metadata and repository context.'],
    ['Transparent scoring', 'Explicit weights show how each criterion affects the priority score.'],
    ['Priority queue', 'The scores determine the order in which bugs enter triage.'],
    ['Online learning', 'No-regret learning updates the weights as new triage feedback arrives.'],
  ], 3)

  return (
    <figure className="project-figure figure-cabp" aria-label="CABP adaptive bug prioritization. Select a stage to explore the feedback loop.">
      <div className="diagram-body">
        <div className="stage-row">
          <button type="button" {...control(0)}>
            <svg className="stage-art" viewBox="0 0 86 86" aria-hidden="true">
              <path d="M8 20H30C53 20 38 43 68 43H86 M8 66H30C53 66 38 43 68 43 M8 43H65" />
              <circle cx="8" cy="20" r="5" fill="var(--plate)" />
              <circle cx="8" cy="43" r="5" fill="currentColor" />
              <circle cx="8" cy="66" r="5" fill="var(--plate)" />
              <circle cx="62" cy="43" r="5" fill="currentColor" />
            </svg>
            <span className="stage-label">Bug context</span>
          </button>
          <button type="button" {...control(1)}>
            <svg className="stage-art" viewBox="0 0 86 86" aria-hidden="true">
              <circle cx="43" cy="43" r="39" fill="var(--plate)" strokeDasharray="1 4" />
              <circle cx="43" cy="43" r="32" />
              <circle cx="43" cy="43" r="24" />
              <path d="M13 28H73M13 58H73M9 43H77" />
              <g fill="currentColor">
                <circle cx="30" cy="28" r="4" />
                <circle cx="53" cy="43" r="4" />
                <circle cx="42" cy="58" r="4" />
              </g>
            </svg>
            <span className="stage-label">Transparent scoring</span>
          </button>
          <button type="button" {...control(2)}>
            <svg className="stage-art" viewBox="0 0 86 86" aria-hidden="true">
              <g fill="var(--plate)">
                <rect x="10" y="11" width="66" height="16" rx="2" fill="currentColor" />
                <rect x="10" y="35" width="66" height="16" rx="2" />
                <rect x="10" y="59" width="66" height="16" rx="2" />
              </g>
              <path d="M17 19H21M29 19H65" stroke="var(--plate)" />
              <path d="M17 43H21M29 43H65M17 67H21M29 67H65" />
            </svg>
            <span className="stage-label">Priority queue</span>
          </button>
        </div>
        <button className="feedback-path" type="button" {...control(3)}>
          <span className="stage-label">Online learning</span>
        </button>
      </div>
      {caption}
    </figure>
  )
}
