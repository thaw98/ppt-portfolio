import { useTheme } from './hooks/useTheme'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Contact from './sections/Contact'
import { personalInfo } from './utils/data'

function Footer() {
  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t dark:border-white/10 border-black/10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm dark:text-gray-500 text-gray-400">
          &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="dark:text-gray-500 dark:hover:text-white text-gray-400 hover:text-gray-900 transition-colors"
            aria-label="GitHub"
          >
            <i className="fa-brands fa-github text-lg" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="dark:text-gray-500 dark:hover:text-white text-gray-400 hover:text-gray-900 transition-colors"
            aria-label="LinkedIn"
          >
            <i className="fa-brands fa-linkedin text-lg" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="dark:text-gray-500 dark:hover:text-white text-gray-400 hover:text-gray-900 transition-colors"
            aria-label="Email"
          >
            <i className="fa-solid fa-envelope text-lg" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const { darkMode, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen dark:bg-dark-bg bg-light-bg transition-colors duration-300">
      <ScrollProgress />
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
