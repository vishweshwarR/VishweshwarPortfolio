import { ABOUT_DATA } from '../data/portfolio'
import './About.css'

export function About() {
  const [lead, ...paragraphs] = ABOUT_DATA.paragraphs
  return (
    <section id="about" tabIndex={-1} className="container section section-grid about" aria-labelledby="about-heading">
      <h2 className="section-title" id="about-heading">{ABOUT_DATA.heading}</h2>
      <div className="about-content">
        <p className="about-lead">{lead}</p>
        {paragraphs.map(text => <p key={text}>{text}</p>)}
        <dl aria-label="Academic background">
          {ABOUT_DATA.highlights.map(({ label, value }) => (
            <div key={label}><dt className="label">{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}
