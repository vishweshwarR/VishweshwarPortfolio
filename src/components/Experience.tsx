import { EXPERIENCE_DATA } from '../data/portfolio'
import './Experience.css'

export function Experience() {
  return (
    <section id="experience" tabIndex={-1} className="container section section-grid experience" aria-labelledby="experience-heading">
      <h2 className="section-title" id="experience-heading">Experience</h2>
      <ol aria-label="Internship timeline" className="internships">
        {EXPERIENCE_DATA.map(item => (
          <li key={item.id}>
            <div>
              <h3>{item.role}</h3>
              <p>{item.organization}{item.workMode && ' · ' + item.workMode}</p>
            </div>
            <span>{item.period}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
