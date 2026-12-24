import { SKILL_GROUPS } from '../data/portfolio'
import './Skills.css'

export function Skills() {
  return (
    <section id="skills" tabIndex={-1} className="container section section-grid skills" aria-labelledby="skills-heading">
      <h2 className="section-title" id="skills-heading">Skills</h2>
      <div>
        {SKILL_GROUPS.map(group => (
          <div key={group.category} className="skill-group">
            <div>
              <h3>{group.category}</h3>
              <ul aria-label={group.category+' technologies'} className="tool-list">
                {group.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <p>{group.application}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
