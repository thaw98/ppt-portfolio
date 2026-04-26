import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks, personalInfo } from '../utils/data'

const underlineBase =
  'pointer-events-none absolute h-0.5 origin-left rounded-full bg-primary-500 transition-transform duration-300 ease-out'

export default function Navbar({ darkMode, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const offset = 100
    const updateActive = () => {
      const y = window.scrollY
      let current = navLinks[0].href
      for (const link of navLinks) {
        const id = link.href.slice(1)
        const el = document.getElementById(id)
        if (el) {
          const top = el.getBoundingClientRect().top + y
          if (y + offset >= top) {
            current = link.href
          }
        }
      }
      setActiveSection(current)
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('hashchange', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('hashchange', updateActive)
    }
  }, [])

  const handleNavClick = (href) => {
    setMobileOpen(false)
    setActiveSection(href)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}
            className="text-2xl font-bold"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-gray-900 dark:text-white">
              {personalInfo.logoText}
            </span>
            <span className="text-primary-500">.</span>
          </motion.a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                  className={`group relative inline-flex items-center justify-center px-3 py-2 text-base font-medium rounded-lg transition-colors duration-200
                    ${isActive
                      ? 'text-primary-600 dark:text-primary-400'
                      : 'text-gray-600 hover:text-primary-500 dark:text-gray-300 dark:hover:text-primary-400'
                    }`}
                >
                  {link.label}
                  <span
                    aria-hidden
                    className={`${underlineBase} bottom-1.5 left-3 right-3 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              )
            })}
            <button
              onClick={toggleTheme}
              className="ml-3 p-2 rounded-lg transition-colors duration-200 dark:text-gray-300 dark:hover:bg-white/10 text-gray-600 hover:bg-gray-200"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                <motion.i
                  key={darkMode ? 'moon' : 'sun'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className={darkMode ? 'fa-solid fa-moon' : 'fa-solid fa-sun'}
                />
              </AnimatePresence>
            </button>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg dark:text-gray-300 text-gray-600"
              aria-label="Toggle theme"
            >
              <i className={darkMode ? 'fa-solid fa-moon' : 'fa-solid fa-sun'} />
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg dark:text-gray-300 text-gray-600"
              aria-label="Toggle menu"
            >
              <i className={mobileOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t dark:border-white/10 border-black/10"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                    className={`group block px-3 py-2 text-base font-medium rounded-lg dark:hover:bg-white/5 hover:bg-gray-100
                      ${isActive
                        ? 'text-primary-600 dark:text-primary-400'
                        : 'text-gray-600 dark:text-gray-300 hover:text-primary-500'
                      }`}
                  >
                    <span className="relative inline-block">
                      {link.label}
                      <span
                        aria-hidden
                        className={`${underlineBase} -bottom-0.5 left-0 w-full ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </span>
                  </a>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
