import { useEffect, useState } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './sections/Home'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experiences from './sections/Experiences'
import Services from './sections/Services'
import Contact from './sections/Contact'
import AiSection from './sections/AiSection'
import LegalPage from './pages/LegalPage'

const legalPages = new Set(['privacy-policy', 'terms-of-service'])

function getCurrentPage() {
  const hash = window.location.hash.slice(1)
  return legalPages.has(hash) ? hash : 'home'
}

function App() {
  const [currentPage, setCurrentPage] = useState(getCurrentPage)

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1)
      setCurrentPage(legalPages.has(hash) ? hash : 'home')
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (legalPages.has(currentPage)) {
      window.scrollTo(0, 0)
      return
    }

    if (!window.location.hash) return

    const sectionId = window.location.hash.slice(1)
    requestAnimationFrame(() => document.getElementById(sectionId)?.scrollIntoView())
  }, [currentPage])

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0F172A] dark:text-[#F1F5F9] transition-colors duration-300 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#2563EB]/10 dark:bg-[#38BDF8]/10 rounded-full blur-[120px] opacity-70 animate-pulse" />
        <div className="absolute top-[-5%] right-[-10%] w-[35%] h-[35%] bg-[#2563EB]/8 dark:bg-[#38BDF8]/10 rounded-full blur-[100px] opacity-60" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-[-10%] right-[-15%] w-[45%] h-[45%] bg-[#2563EB]/8 dark:bg-[#38BDF8]/8 rounded-full blur-[140px] opacity-50" style={{ animationDelay: '4s' }} />
        <div className="absolute bottom-[-20%] left-[-20%] w-[30%] h-[30%] bg-[#2563EB]/6 dark:bg-[#38BDF8]/6 rounded-full blur-[110px] opacity-40" style={{ animationDelay: '1s' }} />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(226,232,240,0.5)_1px,transparent_1px),linear-gradient(to_bottom,rgba(226,232,240,0.5)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(30,41,59,0.5)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,41,59,0.5)_1px,transparent_1px)] bg-[size:24px_24px] opacity-40 dark:opacity-25 pointer-events-none" />
      </div>

      <Navbar />
      <main className="flex-grow relative z-10">
        {currentPage === 'home' ? (
          <>
            <Home />
            <About />
            <Skills />
            <Projects />
            <Experiences />
            <Services />
            {/* <Testimonials /> */}
            <AiSection />
            <Contact />
          </>
        ) : (
          <LegalPage page={currentPage} />
        )}
      </main>
      <Footer />
    </div>
  )
}

export default App