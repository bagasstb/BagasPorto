import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

export type Theme = 'light' | 'dark'

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="relative min-h-screen font-sans selection:bg-primary-500/25">
      {/* Subtle Ambient Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-[48vw] h-[48vw] max-w-[680px] max-h-[680px] rounded-full bg-accent-500/[0.08] dark:bg-accent-500/[0.12] blur-[120px] animate-float" />
        <div
          className="absolute top-[28%] -right-24 w-[45vw] h-[45vw] max-w-[640px] max-h-[640px] rounded-full bg-primary-500/[0.07] dark:bg-primary-500/[0.10] blur-[130px] animate-float"
          style={{ animationDelay: '2.5s' }}
        />
        <div
          className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] max-w-[540px] max-h-[540px] rounded-full bg-accent-400/[0.05] dark:bg-accent-400/[0.07] blur-[120px] animate-float"
          style={{ animationDelay: '5s' }}
        />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <main className="flex-grow space-y-20 sm:space-y-24 pb-20">
          <Hero />
          <About />
          <Projects />
          <Experience />
          <section className="section-padding">
            <div className="container-max grid md:grid-cols-2 gap-5 items-stretch">
              <Education />
              <Certifications />
            </div>
          </section>
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
