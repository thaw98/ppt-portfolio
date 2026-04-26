import { motion } from 'framer-motion'
import { aboutBio, aboutPoints, personalInfo } from '../utils/data'
import SectionWrapper, { SectionTitle } from '../components/SectionWrapper'

export default function About() {
  return (
    <SectionWrapper id="about">
      <SectionTitle subtitle="Get to know me and my professional journey">
        About <span className="gradient-text">Me</span>
      </SectionTitle>

      <div className="grid lg:grid-cols-5 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="glass rounded-2xl p-8 text-center blue-glow">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-4">
              <i className="fa-solid fa-code text-3xl text-white" />
            </div>
            <h3 className="text-xl font-bold dark:text-white text-gray-900">
              {personalInfo.name}
            </h3>
            <p className="dark:text-primary-400 text-primary-600 font-medium mt-1">
              {personalInfo.title}
            </p>
            <p className="dark:text-gray-400 text-gray-500 text-sm mt-2 flex items-center justify-center gap-2">
              <i className="fa-solid fa-location-dot" />
              {personalInfo.location}
            </p>
          </div>

          <div className="glass rounded-2xl p-6 blue-glow space-y-4">
            {aboutBio.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                className="dark:text-gray-300 text-gray-600 leading-relaxed text-sm"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-3 grid sm:grid-cols-2 gap-4"
        >
          {aboutPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass rounded-2xl p-5 blue-glow h-full flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-4 shrink-0">
                <i className={`${point.icon} text-white text-lg`} />
              </div>
              <h3 className="text-lg font-bold leading-snug tracking-tight mb-2.5">
                <span className="dark:text-white text-gray-900">{point.title}</span>
              </h3>
              <ul className="dark:text-gray-300 text-gray-600 text-sm grow list-disc pl-4 space-y-1.5 leading-relaxed">
                {point.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
