import { motion } from 'framer-motion'
import { education } from '../utils/data'
import SectionWrapper, { SectionTitle } from '../components/SectionWrapper'

export default function Education() {
  return (
    <SectionWrapper id="education">
      <SectionTitle subtitle="My academic background and qualifications">
        <span className="gradient-text">Education</span>
      </SectionTitle>

      <div className="max-w-3xl mx-auto space-y-6">
        {education.map((item, index) => (
          <motion.div
            key={item.degree}
            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="glass rounded-2xl p-8 blue-glow group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary-500/10 to-transparent rounded-bl-full" />
            <div className="relative flex items-start gap-5">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shrink-0">
                <i className={`${item.icon} text-white text-xl`} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <h3 className="text-lg font-bold dark:text-white text-gray-900 group-hover:text-primary-500 transition-colors">
                    {item.degree}
                  </h3>
                  <div
                    className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/20 bg-slate-900/90 px-3 py-1.5 text-sm text-white dark:border-white/25 dark:bg-white/10"
                    aria-label={`${item.startYear} to ${item.endYear}`}
                  >
                    <i
                      className="fa-regular fa-calendar text-white/85 text-xs"
                      aria-hidden
                    />
                    <span className="font-semibold tabular-nums text-white">
                      {item.startYear}
                    </span>
                    <span className="text-white/40 text-xs" aria-hidden>
                      →
                    </span>
                    <span className="font-semibold tabular-nums text-white">
                      {item.endYear}
                    </span>
                  </div>
                </div>
                <div className="mt-1">
                  <p className="dark:text-gray-400 text-gray-600 font-medium">
                    {item.institution}
                  </p>
                  {item.location && (
                    <p className="text-sm mt-0.5 flex items-center gap-2 dark:text-gray-300 text-gray-600">
                      <i
                        className="fa-solid fa-location-dot text-primary-600 dark:text-primary-400 shrink-0"
                        aria-hidden
                      />
                      <span>{item.location}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
