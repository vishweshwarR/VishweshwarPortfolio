import { SKILL_GROUPS } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import './Skills.css'

export function Skills() {
  const { ref, isVisible } = useReveal<HTMLElement>()

  return (
    <section
      id="skills"
      ref={ref}
      className={`section skills-section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="skills-header-grid">
          <div>
            <span className="section-label">Skills</span>
            <h2 id="skills-heading" className="section-title">
              Technical Capabilities
            </h2>
          </div>
          <p className="skills-caption">
            Languages, analytical tooling, and frameworks applied across
            software engineering, data analytics, and research projects.
          </p>
        </div>

        <div className="skills-ledger">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="skills-ledger-row">
              <h3 className="skills-category-title">{group.category}</h3>

              <ul
                className="skills-items-list"
                aria-label={`${group.category} technologies`}
              >
                {group.items.map((skill, index) => (
                  <li key={skill} className="skills-item">
                    <span className="skills-item-name">{skill}</span>
                    {index < group.items.length - 1 && (
                      <span className="skills-sep" aria-hidden="true">
                        /
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
