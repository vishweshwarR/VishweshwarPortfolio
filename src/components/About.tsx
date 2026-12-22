import { ABOUT_DATA } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import './About.css'

export function About() {
  const { ref, isVisible } = useReveal<HTMLElement>()
  const [leadParagraph, ...restParagraphs] = ABOUT_DATA.paragraphs

  return (
    <section
      id="about"
      ref={ref}
      className={`section about-section reveal${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container about-grid">
        <div className="about-rail">
          <span className="section-label">About</span>
          <h2 id="about-heading" className="section-title about-heading">
            {ABOUT_DATA.heading}
          </h2>
        </div>

        <div className="about-content">
          {leadParagraph && <p className="about-lead">{leadParagraph}</p>}
          {restParagraphs.map((paragraph, index) => (
            <p key={index} className="about-body">
              {paragraph}
            </p>
          ))}

          <dl className="about-credentials" aria-label="Academic background">
            <div className="about-credential-row">
              <dt>Degree</dt>
              <dd>B.Tech Artificial Intelligence &amp; Data Science</dd>
            </div>
            <div className="about-credential-row">
              <dt>Institution</dt>
              <dd>St. Joseph&apos;s Institute of Technology, Chennai</dd>
            </div>
            <div className="about-credential-row">
              <dt>Expected Graduation</dt>
              <dd>2027</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
