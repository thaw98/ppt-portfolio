import { useState } from 'react'
import { motion } from 'framer-motion'
import { personalInfo } from '../utils/data'
import SectionWrapper, { SectionTitle } from '../components/SectionWrapper'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <SectionWrapper id="contact">
      <SectionTitle subtitle="Let's build something great together">
        Get In <span className="gradient-text">Touch</span>
      </SectionTitle>

      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="glass rounded-2xl p-8 space-y-6">
            <h3 className="text-xl font-bold dark:text-white text-gray-900">
              Contact Information
            </h3>
            <p className="dark:text-gray-400 text-gray-600 text-sm leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>

            <div className="space-y-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 p-3 rounded-xl dark:hover:bg-white/5 hover:bg-gray-100 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                  <i className="fa-solid fa-envelope text-white text-sm" />
                </div>
                <div>
                  <p className="text-xs dark:text-gray-500 text-gray-400">Email</p>
                  <p className="text-sm font-medium dark:text-gray-300 text-gray-700 group-hover:text-primary-500 transition-colors">
                    {personalInfo.email}
                  </p>
                </div>
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-3 rounded-xl dark:hover:bg-white/5 hover:bg-gray-100 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                  <i className="fa-brands fa-github text-white text-sm" />
                </div>
                <div>
                  <p className="text-xs dark:text-gray-500 text-gray-400">GitHub</p>
                  <p className="text-sm font-medium dark:text-gray-300 text-gray-700 group-hover:text-primary-500 transition-colors">
                    github.com/thaw98
                  </p>
                </div>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-3 rounded-xl dark:hover:bg-white/5 hover:bg-gray-100 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                  <i className="fa-brands fa-linkedin text-white text-sm" />
                </div>
                <div>
                  <p className="text-xs dark:text-gray-500 text-gray-400">LinkedIn</p>
                  <p className="text-sm font-medium dark:text-gray-300 text-gray-700 group-hover:text-primary-500 transition-colors">
                    {personalInfo.name}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                  <i className="fa-solid fa-location-dot text-white text-sm" />
                </div>
                <div>
                  <p className="text-xs dark:text-gray-500 text-gray-400">Location</p>
                  <p className="text-sm font-medium dark:text-gray-300 text-gray-700">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
            <h3 className="text-xl font-bold dark:text-white text-gray-900">
              Send a Message
            </h3>

            <div>
              <label htmlFor="name" className="block text-sm font-medium dark:text-gray-300 text-gray-700 mb-1.5">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl text-sm dark:bg-white/5 dark:text-white dark:border-white/10 bg-gray-100 text-gray-900 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium dark:text-gray-300 text-gray-700 mb-1.5">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl text-sm dark:bg-white/5 dark:text-white dark:border-white/10 bg-gray-100 text-gray-900 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium dark:text-gray-300 text-gray-700 mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 rounded-xl text-sm dark:bg-white/5 dark:text-white dark:border-white/10 bg-gray-100 text-gray-900 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full blue-glow-btn px-6 py-3 rounded-xl text-white font-semibold text-sm"
            >
              {submitted ? (
                <span className="flex items-center justify-center gap-2">
                  <i className="fa-solid fa-check" />
                  Message Sent!
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <i className="fa-solid fa-paper-plane" />
                  Send Message
                </span>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
