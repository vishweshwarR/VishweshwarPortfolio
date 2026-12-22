import { useId, useState } from 'react'

export function PayPulseArchitectureSvg() {
  const gridId = useId()

  return (
    <figure
      className="case-visual-frame"
      aria-label="PayPulse conceptual architecture showing MySQL financial records flowing through FastAPI services and an ML risk scoring engine into a prioritized collection workflow"
    >
      <div className="visual-frame-bar">
        <span className="visual-frame-code">
          ARCHITECTURE // AR PRIORITIZATION PIPELINE
        </span>
        <span className="visual-frame-meta">Conceptual Flow</span>
      </div>

      <svg
        viewBox="0 0 640 362"
        className="case-svg"
        role="img"
        aria-label="Flowchart from MySQL Financial Records to FastAPI Services, ML Risk Scoring and Explainable Priority Engine, and Prioritized Collection Workflow"
      >
        <defs>
          <pattern
            id={gridId}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="640" height="362" fill={`url(#${gridId})`} />

        <line x1="274" y1="75" x2="366" y2="75" className="svg-flow-line" />
        <circle cx="320" cy="75" r="3.5" className="svg-flow-pin" />

        <line x1="491" y1="112" x2="491" y2="156" className="svg-flow-line" />
        <circle cx="491" cy="134" r="3.5" className="svg-flow-pin" />

        <line x1="320" y1="228" x2="320" y2="268" className="svg-flow-accent" />
        <circle cx="320" cy="248" r="3.5" className="svg-flow-pin-active" />

        <g>
          <rect
            x="24"
            y="38"
            width="250"
            height="74"
            rx="4"
            className="svg-node-box"
          />
          <text x="40" y="61" className="svg-node-kicker">
            01 · DATA STORE
          </text>
          <text x="40" y="82" className="svg-node-heading">
            MySQL Financial Records
          </text>
          <text x="40" y="100" className="svg-node-caption">
            Invoices · Ledger &amp; Payment History
          </text>
        </g>

        <g>
          <rect
            x="366"
            y="38"
            width="250"
            height="74"
            rx="4"
            className="svg-node-box"
          />
          <text x="382" y="61" className="svg-node-kicker">
            02 · API LAYER
          </text>
          <text x="382" y="82" className="svg-node-heading">
            FastAPI Services
          </text>
          <text x="382" y="100" className="svg-node-caption">
            Validation · Feature Extraction
          </text>
        </g>

        <g>
          <rect
            x="24"
            y="156"
            width="592"
            height="72"
            rx="4"
            className="svg-node-box svg-node-emphasis"
          />
          <line
            x1="24"
            y1="156"
            x2="616"
            y2="156"
            className="svg-node-top-rule"
          />
          <text x="40" y="179" className="svg-node-kicker">
            03 · INTELLIGENCE ENGINE
          </text>
          <text x="40" y="201" className="svg-node-heading">
            ML Risk Scoring &amp; Explainable Priority Engine
          </text>
          <text x="40" y="218" className="svg-node-caption">
            Risk Evaluation · Transparent Priority Drivers · Scoring Weights
          </text>
        </g>

        <g>
          <rect
            x="24"
            y="268"
            width="592"
            height="76"
            rx="4"
            className="svg-node-box"
          />
          <text x="40" y="289" className="svg-node-kicker">
            04 · REACT WORKFLOW
          </text>
          <text x="200" y="289" className="svg-node-caption">
            Prioritized Collection Workflow
          </text>

          <rect
            x="40"
            y="300"
            width="176"
            height="32"
            rx="3"
            className="svg-tier-high"
          />
          <text x="52" y="320" className="svg-tier-text-active">
            P1 · Immediate Action
          </text>

          <rect
            x="232"
            y="300"
            width="176"
            height="32"
            rx="3"
            className="svg-tier-mid"
          />
          <text x="244" y="320" className="svg-tier-text">
            P2 · Scheduled Review
          </text>

          <rect
            x="424"
            y="300"
            width="176"
            height="32"
            rx="3"
            className="svg-tier-low"
          />
          <text x="436" y="320" className="svg-tier-text">
            P3 · Standard Follow-up
          </text>
        </g>
      </svg>
    </figure>
  )
}

export function EnterprisePulseAnalyticsSvg({
  animateBars,
}: {
  animateBars: boolean
}) {
  const [hoveredTip, setHoveredTip] = useState<string | null>(null)

  const dimensions = [
    {
      x: 366,
      title: 'Digital Tools',
      sub: 'Adoption Scope',
      bars: [40, 64, 52],
      segments: ['Basic Utilities', 'Core Tooling', 'Integrated Ops'],
    },
    {
      x: 508,
      title: 'Online Presence',
      sub: 'Web & Platforms',
      bars: [54, 72, 44],
      segments: ['Web Listing', 'Platform Store', 'Direct Portal'],
    },
    {
      x: 650,
      title: 'Digital Payments',
      sub: 'Payment Mode',
      bars: [68, 50, 60],
      segments: ['UPI / Mobile', 'Bank Transfer', 'Gateway Settlement'],
    },
    {
      x: 792,
      title: 'Record Systems',
      sub: 'Digitization',
      bars: [46, 66, 70],
      segments: ['Spreadsheets', 'SQL Ledger', 'Cloud Reporting'],
    },
  ]

  return (
    <figure
      className="case-visual-frame enterprise-visual-frame"
      aria-label="EnterprisePulse analytical schema linking ASUSE 2025 data, SQL and MySQL modeling, and DAX measures to Power BI digital adoption dimensions"
    >
      <div className="visual-frame-bar">
        <span className="visual-frame-code">
          ASUSE 2025 DATASET // SQL &amp; POWER BI ANALYTICAL MODEL
        </span>
        <span className="visual-frame-meta" aria-live="polite">
          {hoveredTip ?? 'Hover bars to inspect dimension tiers'}
        </span>
      </div>

      <svg
        viewBox="0 0 960 264"
        className={`case-svg${animateBars ? ' is-animated' : ''}`}
        role="img"
        aria-label="Diagram connecting ASUSE 2025 dataset through SQL and MySQL modeling and Power BI DAX measures to four analytical adoption dimensions"
      >
        <line x1="164" y1="84" x2="164" y2="106" className="svg-flow-line" />
        <line x1="164" y1="160" x2="164" y2="182" className="svg-flow-line" />

        <path d="M 304 133 L 352 133" className="svg-flow-line" />
        <path d="M 304 209 L 328 209 L 328 133" className="svg-flow-accent" />
        <circle cx="328" cy="133" r="3.5" className="svg-flow-pin-active" />

        <g>
          <rect
            x="24"
            y="28"
            width="280"
            height="56"
            rx="4"
            className="svg-node-box"
          />
          <text x="40" y="51" className="svg-node-kicker">
            SOURCE CONTEXT
          </text>
          <text x="40" y="71" className="svg-node-heading">
            ASUSE 2025 Survey Dataset
          </text>
        </g>

        <g>
          <rect
            x="24"
            y="106"
            width="280"
            height="54"
            rx="4"
            className="svg-node-box"
          />
          <text x="40" y="128" className="svg-node-kicker">
            RELATIONAL QUERYING
          </text>
          <text x="40" y="148" className="svg-node-heading">
            SQL &amp; MySQL Aggregation
          </text>
        </g>

        <g>
          <rect
            x="24"
            y="182"
            width="280"
            height="54"
            rx="4"
            className="svg-node-box svg-node-emphasis"
          />
          <text x="40" y="204" className="svg-node-kicker">
            SEMANTIC LAYER
          </text>
          <text x="40" y="224" className="svg-node-heading">
            Power BI Model &amp; DAX
          </text>
        </g>

        <rect
          x="352"
          y="28"
          width="584"
          height="214"
          rx="4"
          className="svg-panel-bg"
        />
        <text x="368" y="52" className="svg-node-kicker">
          ANALYTICAL DIMENSIONS · DIGITAL ADOPTION BREAKDOWN
        </text>
        <line
          x1="352"
          y1="64"
          x2="936"
          y2="64"
          className="svg-panel-divider"
        />

        {dimensions.map((dim) => (
          <g key={dim.title} className="svg-dim-group">
            <rect
              x={dim.x}
              y="76"
              width="130"
              height="152"
              rx="3"
              className="svg-dim-card"
            />
            <text x={dim.x + 11} y="97" className="svg-dim-title">
              {dim.title}
            </text>
            <text x={dim.x + 11} y="113" className="svg-dim-sub">
              {dim.sub}
            </text>

            <line
              x1={dim.x + 12}
              y1="146"
              x2={dim.x + 118}
              y2="146"
              className="svg-chart-guide"
            />
            <line
              x1={dim.x + 12}
              y1="174"
              x2={dim.x + 118}
              y2="174"
              className="svg-chart-guide"
            />
            <line
              x1={dim.x + 12}
              y1="126"
              x2={dim.x + 12}
              y2="202"
              className="svg-chart-axis"
            />
            <line
              x1={dim.x + 12}
              y1="202"
              x2={dim.x + 118}
              y2="202"
              className="svg-chart-axis"
            />

            {[0, 1, 2].map((barIdx) => {
              const barX = dim.x + 18 + barIdx * 35
              const barH = dim.bars[barIdx]
              const variantClass =
                barIdx === 0
                  ? 'svg-dim-bar-muted'
                  : barIdx === 1
                    ? 'svg-dim-bar-accent'
                    : 'svg-dim-bar-soft'
              const tipText = `${dim.title} · S${barIdx + 1}: ${dim.segments[barIdx]}`

              return (
                <rect
                  key={barIdx}
                  x={barX}
                  y={202 - barH}
                  width="24"
                  height={barH}
                  rx="2"
                  className={`svg-dim-bar ${variantClass} bar-delay-${barIdx + 1}`}
                  tabIndex={0}
                  role="img"
                  aria-label={tipText}
                  onMouseEnter={() => setHoveredTip(tipText)}
                  onMouseLeave={() => setHoveredTip(null)}
                  onFocus={() => setHoveredTip(tipText)}
                  onBlur={() => setHoveredTip(null)}
                />
              )
            })}

            <text x={dim.x + 24} y="216" className="svg-axis-label">
              S1
            </text>
            <text x={dim.x + 59} y="216" className="svg-axis-label">
              S2
            </text>
            <text x={dim.x + 94} y="216" className="svg-axis-label">
              S3
            </text>
          </g>
        ))}
      </svg>
    </figure>
  )
}

export function CabpFrameworkSvg() {
  return (
    <figure
      className="case-visual-frame"
      aria-label="CABP research schematic illustrating context features feeding transparent decision scoring, prioritized bug output, and an online no-regret learning feedback loop"
    >
      <div className="visual-frame-bar">
        <span className="visual-frame-code">
          RESEARCH FRAMEWORK // ONLINE NO-REGRET LOOP
        </span>
        <span className="visual-frame-meta">ICoSICS 2026</span>
      </div>

      <svg
        viewBox="0 0 540 358"
        className="case-svg"
        role="img"
        aria-label="Closed-loop diagram showing Bug Context Features, Transparent Decision Scoring, Adaptive Priority Queue, and Online No-Regret Learning Feedback"
      >
        <line x1="238" y1="75" x2="298" y2="75" className="svg-flow-line" />
        <circle cx="268" cy="75" r="3.5" className="svg-flow-pin" />

        <line x1="405" y1="112" x2="405" y2="158" className="svg-flow-line" />
        <circle cx="405" cy="135" r="3.5" className="svg-flow-pin" />

        <line x1="405" y1="224" x2="405" y2="268" className="svg-flow-accent" />
        <path
          d="M 164 268 L 164 191 L 268 191 L 268 96 L 298 96"
          className="svg-flow-accent-dashed"
        />
        <circle cx="164" cy="246" r="3.5" className="svg-flow-pin-active" />
        <text x="174" y="207" className="svg-loop-label">
          Weight Adaptation
        </text>

        <g>
          <rect
            x="28"
            y="38"
            width="210"
            height="74"
            rx="4"
            className="svg-node-box"
          />
          <text x="44" y="61" className="svg-node-kicker">
            INPUT CONTEXT
          </text>
          <text x="44" y="82" className="svg-node-heading">
            Bug Context Features
          </text>
          <text x="44" y="100" className="svg-node-caption">
            Metadata · Signals · Context
          </text>
        </g>

        <g>
          <rect
            x="298"
            y="38"
            width="214"
            height="74"
            rx="4"
            className="svg-node-box svg-node-emphasis"
          />
          <line
            x1="298"
            y1="38"
            x2="512"
            y2="38"
            className="svg-node-top-rule"
          />
          <text x="314" y="61" className="svg-node-kicker">
            SCORING MODEL
          </text>
          <text x="314" y="82" className="svg-node-heading">
            Transparent Scoring
          </text>
          <text x="314" y="100" className="svg-node-caption">
            Interpretable Decision Weights
          </text>
        </g>

        <g>
          <rect
            x="298"
            y="158"
            width="214"
            height="66"
            rx="4"
            className="svg-node-box"
          />
          <text x="314" y="181" className="svg-node-kicker">
            TRIAGE OUTPUT
          </text>
          <text x="314" y="203" className="svg-node-heading">
            Bug Priority Queue
          </text>
        </g>

        <g>
          <rect
            x="28"
            y="268"
            width="484"
            height="66"
            rx="4"
            className="svg-node-box svg-node-emphasis"
          />
          <text x="44" y="291" className="svg-node-kicker">
            SELF-ADAPTING FEEDBACK
          </text>
          <text x="44" y="313" className="svg-node-heading">
            Online No-Regret Learning Update
          </text>
          <text x="320" y="313" className="svg-node-caption">
            Sequential Weight Calibration
          </text>
        </g>
      </svg>
    </figure>
  )
}
