import { EXPERIENCE_DATA } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import './Experience.css'

export function Experience() {
  const { ref, isVisible } = useReveal<HTMLElement>()

  return (
    <section
      id="experience"
      ref={ref}
      className={`section experience-section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="experience-heading"
    >
      <div className="container experience-layout">
        <div className="experience-rail">
          <span className="section-label">Experience</span>
          <h2 id="experience-heading" className="section-title">
            Industry Internships
          </h2>
          <p className="experience-note">
            Verified internship engagements across applied AI engineering and
            web design.
          </p>
        </div>

        <ol className="experience-ledger" aria-label="Internship timeline">
          {EXPERIENCE_DATA.map((item, index) => (
            <li key={item.id} className="experience-entry">
              <div className="experience-marker-col" aria-hidden="true">
                <span className="experience-node" />
                {index < EXPERIENCE_DATA.length - 1 && (
                  <span className="experience-stem" />
                )}
              </div>

              <div className="experience-entry-body">
                <div className="experience-meta-row">
                  <span className="experience-period">{item.period}</span>
                  <span className="experience-dot" aria-hidden="true">
                    ·
                  </span>
                  <span className="experience-type">{item.employmentType}</span>
                  {item.workMode && (
                    <>
                      <span className="experience-dot" aria-hidden="true">
                        ·
                      </span>
                      <span className="experience-mode">{item.workMode}</span>
                    </>
                  )}
                </div>

                <h3 className="experience-company">{item.organization}</h3>
                <p className="experience-role">{item.role}</p>

                {item.points.length > 0 && (
                  <ul className="experience-points">
                    {item.points.map((point, pointIndex) => (
                      <li key={pointIndex}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
