import { useState, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { DemoModal, type DemoSession } from './components/DemoModal'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Notes } from './components/Notes'
import { Statement } from './components/Statement'
import { ResumeModal } from './components/ResumeModal'
import { SeoJsonLd } from './components/SeoJsonLd'
import { Work } from './components/Work'
import { caseStudies, gggDelivery, projects } from './data/profile'

function demoSessionFromHash(hash: string): DemoSession | null {
  const match = hash.match(/^#demo-(.+)$/)
  if (!match) return null
  const id = match[1]
  if (id === gggDelivery.id) return { id, title: gggDelivery.title, clips: gggDelivery.demos }
  const project = projects.find((item) => item.id === id && item.demos.length > 0)
  if (project) return { id: project.id, title: project.title, clips: project.demos }
  const study = caseStudies.find((item) => item.id === id && item.demos.length > 0)
  if (study) return { id: study.id, title: study.title, clips: study.demos }
  return null
}

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false)
  const [demo, setDemo] = useState<DemoSession | null>(null)

  useEffect(() => {
    const handleHash = () => {
      // also closes a modal when Back leaves its hash
      setIsResumeOpen(window.location.hash === '#resume')
      setDemo(demoSessionFromHash(window.location.hash))
    }

    handleHash()
    window.addEventListener('hashchange', handleHash)

    // Content renders after the browser's own anchor jump, so repeat it once.
    const anchor = window.location.hash.slice(1)
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' })

    return () => {
      window.removeEventListener('hashchange', handleHash)
    }
  }, [])

  const handleOpenResume = () => {
    setIsResumeOpen(true)
  }

  const handleCloseResume = () => {
    setIsResumeOpen(false)
    if (window.location.hash === '#resume') {
      window.history.replaceState(null, '', window.location.pathname)
    }
  }

  const handleOpenDemo = (session: DemoSession) => {
    setDemo(session)
    window.history.replaceState(null, '', `${window.location.pathname}#demo-${session.id}`)
  }

  const handleCloseDemo = () => {
    setDemo(null)
    if (window.location.hash.startsWith('#demo-')) {
      window.history.replaceState(null, '', window.location.pathname)
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <SeoJsonLd />
      <div className="min-h-svh">
        <Nav onOpenResume={handleOpenResume} />
        <main>
          <Hero />
          <Statement />
          <Work onOpenDemo={handleOpenDemo} />
          <Notes />
          <Experience />
          <About onOpenResume={handleOpenResume} />
          <Contact />
        </main>
        <Footer onOpenResume={handleOpenResume} />

        <ResumeModal isOpen={isResumeOpen} onClose={handleCloseResume} />
        <DemoModal session={demo} onClose={handleCloseDemo} />
      </div>
    </MotionConfig>
  )
}
