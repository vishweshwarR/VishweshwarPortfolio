import { ArrowDownRight, ArrowRight, ArrowUpRight, LockKeyhole } from 'lucide-react'
import { PROJECTS_DATA, RESEARCH_DATA, type ProjectId } from '../data/portfolio'
import { ProjectDiagram } from './ProjectDiagram'
import './Projects.css'

interface ProjectsProps {
  onOpenCaseStudy: (id: ProjectId) => void
}

export function Projects({ onOpenCaseStudy }: ProjectsProps) {
  const paper = RESEARCH_DATA[0]
  return (
    <section id="projects" className="container projects" tabIndex={-1} aria-labelledby="projects-heading">
      <div className="project-directory">
        <h2 className="section-title" id="projects-heading">Selected projects</h2>
        <nav aria-label="Jump to a project">
          {PROJECTS_DATA.map(({ id, title }) => (
            <a href={'#' + id} key={id}>{title} <ArrowDownRight size={15} aria-hidden="true" /></a>
          ))}
        </nav>
      </div>
      {PROJECTS_DATA.map((project, index) => {
        const { id, title, question, description, tags, githubUrl } = project
        const last = question.lastIndexOf(' ')
        return (
          <article className="project" id={id} key={id} aria-labelledby={id+'-title'} tabIndex={-1}>
            <div className="project-story">
              <div className="project-byline">
                <h3 id={id+'-title'}>
                  <button type="button" className="case-title-trigger" aria-haspopup="dialog"
                    onClick={() => onOpenCaseStudy(id)}>
                    <span className="project-number" aria-hidden="true">0{index+1}</span>
                    {title}
                  </button>
                </h3>
                {id === 'paypulse' && <span><LockKeyhole size={14} aria-hidden="true" /> Private repository</span>}
                {id === 'enterprisepulse' && <span>ASUSE 2025</span>}
                {id === 'cabp' && <span>{paper.conference}</span>}
              </div>
              <p className="project-question">{question.slice(0,last)} <em>{question.slice(last + 1)}</em></p>
              <p className="project-summary">{description}</p>
              <ul className="tool-list" aria-label={title+' technologies and methods'}>
                {tags.map(tag => <li key={tag}>{tag}</li>)}
              </ul>
              <div className="project-links">
                <button type="button" className="text-link case-link" aria-label={'Read case study for '+title}
                  aria-haspopup="dialog" onClick={() => onOpenCaseStudy(id)}>
                  Read case study <ArrowRight size={18} aria-hidden="true" />
                </button>
                {githubUrl && <a className="text-link" href={githubUrl} target="_blank" rel="noopener noreferrer"
                  aria-label={title+' on GitHub'}>GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>}
              </div>
            </div>
            <ProjectDiagram id={id} />
          </article>
        )
      })}
    </section>
  )
}
