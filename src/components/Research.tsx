import { ArrowUpRight, BookOpen } from 'lucide-react'
import { RESEARCH_DATA } from '../data/portfolio'
import './Research.css'

export function Research() {
  const [paper] = RESEARCH_DATA
  return (
    <section id="research" tabIndex={-1} className="section research" aria-labelledby="research-heading">
      <article className="container section-grid">
        <div>
          <h2 className="section-title" id="research-heading">Research</h2>
          <p className="label publication-kind"><BookOpen size={18} aria-hidden="true" /> IEEE conference paper</p>
        </div>
        <div>
          <p className="publication-reference">{paper.conference} <span>Article ID {paper.articleId}</span></p>
          <h3>{paper.title}</h3>
          <p className="publication-context">Peer-reviewed paper presented at {paper.presentationVenue} on {paper.presentationDate}.</p>
          <div className="publication-links">
            <a className="btn btn-primary" href={paper.paperUrl} target="_blank" rel="noopener noreferrer">
              Read on IEEE Xplore <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href={paper.githubUrl} target="_blank" rel="noopener noreferrer">
              View on GitHub <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </section>
  )
}
