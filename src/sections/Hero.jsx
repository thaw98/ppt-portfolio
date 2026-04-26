import { motion } from 'framer-motion'
import { personalInfo } from '../utils/data'
import SectionWrapper from '../components/SectionWrapper'

export default function Hero() {
  const handleScroll = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <SectionWrapper id="home" className="min-h-screen flex items-center pt-16">
      <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium dark:bg-primary-500/10 dark:text-primary-400 bg-primary-500/10 text-primary-600 border dark:border-primary-500/20 border-primary-500/20"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Available for opportunities
          </motion.div>

          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight dark:text-white text-gray-900">
              Hi, I'm{' '}
              <span className="gradient-text">{personalInfo.name}</span>
            </h1>
            <p className="mt-3 text-lg sm:text-xl dark:text-gray-400 text-gray-600 font-medium">
              {personalInfo.subtitle}
            </p>
          </div>

          <p className="text-base sm:text-lg dark:text-gray-400 text-gray-600 max-w-lg leading-relaxed">
            {personalInfo.tagline}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleScroll('#projects')}
              className="blue-glow-btn px-6 py-3 rounded-xl text-white font-semibold text-sm"
            >
              <i className="fa-solid fa-rocket mr-2" />
              View Projects
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#"
              className="px-6 py-3 rounded-xl font-semibold text-sm border dark:border-white/20 dark:text-white dark:hover:bg-white/5 border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <i className="fa-solid fa-download mr-2" />
              Download CV
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleScroll('#contact')}
              className="px-6 py-3 rounded-xl font-semibold text-sm dark:text-gray-300 text-gray-600 hover:text-primary-500 transition-colors"
            >
              <i className="fa-solid fa-envelope mr-2" />
              Contact Me
            </motion.button>
          </div>

          <div className="flex items-center gap-4 pt-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition-all"
              aria-label="GitHub"
            >
              <i className="fa-brands fa-github text-xl" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition-all"
              aria-label="LinkedIn"
            >
              <i className="fa-brands fa-linkedin text-xl" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-lg dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition-all"
              aria-label="Email"
            >
              <i className="fa-solid fa-envelope text-xl" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
          className="flex justify-center lg:justify-end"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <div className="gradient-border photo-glow">
              <div className="w-64 h-64 sm:w-80 sm:h-80 bg-gradient-to-br from-primary-500/20 to-primary-600/20 flex items-center justify-center dark:bg-dark-bg bg-light-bg">
                <div className="text-center">
                  <i className="fa-solid fa-user text-5xl dark:text-gray-600 text-gray-400" />
                  <p className="mt-3 text-sm dark:text-gray-600 text-gray-400">Your Photo</p>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-500/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-600/10 rounded-full blur-3xl" />
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
