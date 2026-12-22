import { useState } from 'react'
import { Layout } from './components/Layout'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Research } from './components/Research'
import { Experience } from './components/Experience'
import { Contact } from './components/Contact'
import { CaseStudyDrawer, type CaseStudyId } from './components/CaseStudyDrawer'

function App() {
  const [activeDrawerId, setActiveDrawerId] = useState<CaseStudyId | null>(null)

  return (
    <Layout drawerOpen={activeDrawerId !== null}>
      <Hero />
      <About />
      <Skills />
      <Projects onOpenCaseStudy={setActiveDrawerId} />
      <Research />
      <Experience />
      <Contact />
      <CaseStudyDrawer
        projectId={activeDrawerId}
        onClose={() => setActiveDrawerId(null)}
      />
    </Layout>
  )
}

export default App
