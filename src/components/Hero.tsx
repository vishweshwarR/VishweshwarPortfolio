import { useId, useState } from 'react'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { CONTACT_DATA, HERO_DATA, RESEARCH_DATA } from '../data/portfolio'
import './Hero.css'

const layers = [
  {
    name: 'Software engineering',
    short: 'Software',
    tools: 'FastAPI · React · TypeScript',
    compact: 'React · FastAPI',
    detail: 'I connect FastAPI services to React and TypeScript interfaces.',
  },
  {
    name: 'Applied ML',
    short: 'Applied ML',
    tools: 'Scoring · Online learning',
    compact: 'Risk scoring',
    detail: 'I use risk scoring and online learning to explain priorities.',
  },
  {
    name: 'Data analytics',
    short: 'Analytics',
    tools: 'SQL · MySQL · Power BI',
    compact: 'SQL · Power BI',
    detail: 'I model records in MySQL and define DAX measures in Power BI.',
  },
]

function SoftwarePlane() {
  return (
    <g stroke="currentColor" strokeWidth="1" fill="var(--paper)">
      <rect x="19" y="19" width="110" height="104" fill="#a8c6ad" />
      <rect x="14" y="14" width="110" height="104" />
      <path d="M14 32H124 M39 32V118" />
      {[21, 27, 33].map(x => <circle key={x} cx={x} cy="23" r="1.7" fill="currentColor" />)}
      <path d="M22 45h9 M22 54h9 M22 63h9 M22 72h9 M22 81h9 M22 105h9" />
      <rect x="49" y="43" width="65" height="49" fill="var(--sage)" />
      <path d="m74 55-12 12 12 12m15-24 12 12-12 12m-4-27-7 30" strokeWidth="3" fill="none" />
      <path d="M49 102h32m4 0h29m-65 6h18" strokeWidth="2" />
    </g>
  )
}

function LearningPlane() {
  const columns = [[18, 3], [52, 4], [86, 4], [120, 2]]
  const points = columns.map(([x, count]) =>
    Array.from({ length: count }, (_, i) => [x, 69 + 28 * (i - (count - 1) / 2)]),
  )
  return (
    <g stroke="#d2e6d2">
      {points.slice(1).map((next, i) => points[i].map(([x, y]) =>
        next.map(([a, b]) => <line key={[x, y, a, b].join('-')} x1={x} y1={y} x2={a} y2={b} strokeOpacity=".74" />),
      ))}
      {points.flat().map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="5" fill="#eff4dc" />)}
    </g>
  )
}

function DataPlane() {
  return (
    <g stroke="currentColor" fill="var(--paper)">
      {[8, 25, 42, 59, 76, 93, 110].map((y, row) => (
        <g key={y}>
          <rect x="16" y={y} width="106" height="13" fill={row === 0 ? 'currentColor' : '#ecf0e0'} />
          {row > 0 && <path d={`M34 ${y}v13m35-13v13m25-13v13`} />}
          {row > 0 && <path d={`M21 ${y+6}h7m12 0h${13+row}m16 0h9m20 0h9`} strokeWidth="2" />}
        </g>
      ))}
    </g>
  )
}

const planes = [<SoftwarePlane />, <LearningPlane />, <DataPlane />]

function EngineeringSystemsDiagram() {
  const id = useId()
  const [selected, setSelected] = useState<number | null>(null)
  const [preview, setPreview] = useState<number | null>(null)
  const active = preview ?? selected
  function toggle(index: number) {
    setPreview(null)
    setSelected(selected === index ? null : index)
  }

  return (
    <figure className="systems" aria-label="Explore the layers of my engineering work">
      <div className="systems-visual">
        <svg className="systems-art" viewBox="0 0 510 374" aria-hidden="true">
          <defs>
            <pattern id={id} width="4" height="4" patternTransform="rotate(30)" patternUnits="userSpaceOnUse">
              <path d="M0 0v4" stroke="currentColor" strokeWidth="1.25" />
            </pattern>
          </defs>
          <g fill="none" stroke="currentColor" strokeWidth=".8" strokeDasharray="3 4" opacity=".65">
            <path d="M21 49v260M297 49v260M159 2v361M6 256l153 83 154-83M6 284l153-83 154 83" />
          </g>
          {[2, 1, 0].map(i => (
            <g key={i} transform={`translate(21 ${86 + 92 * i})`} className="system-surface"
              onPointerEnter={event => { if (event.pointerType === 'mouse') setPreview(i) }}
              onPointerLeave={() => setPreview(null)}
              onClick={() => toggle(i)}>
              <g className={`system-plane ${active === i ? 'highlighted' : ''}`}>
                <g stroke="currentColor" strokeLinejoin="round" strokeWidth="1.35">
                  <path d="M0 0 138 72 276 0v13L138 85 0 13Z" fill="#c2d7bf" />
                  <path d="M138 72 276 0v13L138 85Z" fill="currentColor" />
                  <path d="M0 0 138 72v13L0 13Z" fill={`url(#${id})`} />
                  <path d="M0 0 138-72 276 0 138 72Z" fill={i === 1 ? '#155747' : '#dce9d5'} />
                </g>
                <g transform="matrix(1 .522 -1 .522 138 -72)">{planes[i]}</g>
              </g>
              <path d="M265 -7 282 -21H317" stroke="currentColor" fill="none" />
              <circle cx="265" cy="-7" r="3.5" fill="var(--paper)" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="317" cy="-21" r="3" fill="currentColor" />
            </g>
          ))}
        </svg>
        {layers.map((layer, i) => (
          <button key={layer.name} className="system-layer" type="button"
            style={{ top: `${(65 + 92 * i) / 374 * 100}%` }}
            aria-pressed={selected === i}
            aria-controls={id+'-description'}
            onPointerEnter={event => { if (event.pointerType === 'mouse') setPreview(i) }}
            onPointerLeave={() => setPreview(null)}
            onFocus={event => { if (event.currentTarget.matches(':focus-visible')) setPreview(i) }}
            onBlur={() => setPreview(null)}
            onClick={() => toggle(i)}>
            <span className="layer-label">{layer.name}</span>
            <span className="layer-tools">{layer.tools}</span>
            <span className="layer-label compact">{layer.short}</span>
            <span className="layer-tools compact">{layer.compact}</span>
          </button>
        ))}
      </div>
      <figcaption id={id+'-description'} aria-live="polite">{active !== null && layers[active].detail}</figcaption>
    </figure>
  )
}

export function Hero() {
  const paper = RESEARCH_DATA[0].paperUrl
  return (
    <section id="home" className="container hero" tabIndex={-1} aria-labelledby="hero-heading">
      <div className="hero-content">
        <p className="hero-degree">{HERO_DATA.role} <span>{HERO_DATA.eyebrow}</span></p>
        <h1 id="hero-heading">{HERO_DATA.name}</h1>
        <p className="hero-intro">{HERO_DATA.introduction}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={HERO_DATA.primaryCta.href}>
            {HERO_DATA.primaryCta.label} <ArrowDown size={17} aria-hidden="true" />
          </a>
          {paper && <a className="btn" href={paper} target="_blank" rel="noopener noreferrer">
            <span>IEEE paper</span> <ArrowUpRight size={17} aria-hidden="true" />
          </a>}
        </div>
        <div className="hero-meta">
          <span><MapPin size={15} aria-hidden="true" />Chennai</span>
          {CONTACT_DATA.socials.map(({ label, url }) => url && (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer">
              {label} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <EngineeringSystemsDiagram />
    </section>
  )
}
