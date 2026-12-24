import { useState } from 'react'
import { Layout } from './components/Layout'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Research } from './components/Research'
import { Experience } from './components/Experience'
import { Contact } from './components/Contact'
import { CaseStudyDrawer } from './components/CaseStudyDrawer'
import type { ProjectId } from './data/portfolio'
import './App.css'

function App() {
  const [study, setStudy] = useState<ProjectId | null>(null)

  return (
    <Layout drawerOpen={study !== null}>
      <Hero />
      <Projects onOpenCaseStudy={setStudy} />
      <Research />
      <About />
      <Skills />
      <Experience />
      <Contact />
      {study && <CaseStudyDrawer projectId={study} onClose={() => setStudy(null)} />}
    </Layout>
  )
}

export default App
