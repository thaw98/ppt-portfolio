import { motion } from 'framer-motion'

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group glass rounded-2xl transition-all duration-300 hover:border-primary-500/30 h-full min-h-0 flex flex-col ${
        project.featured ? 'md:col-span-2 lg:col-span-2' : ''
      }`}
    >
      {project.featured && (
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-2 rounded-t-2xl shrink-0">
          <span className="text-white text-sm font-semibold flex items-center gap-2">
            <i className="fa-solid fa-star" />
            Featured Project
          </span>
        </div>
      )}

      <div className="p-6 flex flex-col flex-1 min-h-0">
        <div className="flex items-start justify-between mb-3 shrink-0">
          <div>
            <h3 className="text-lg font-bold dark:text-white text-gray-900 group-hover:text-primary-500 transition-colors">
              {project.title}
            </h3>
            {(project.role || project.secondaryRole) && (
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {project.role && (
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      project.role === 'Team Project'
                        ? 'dark:bg-blue-500/15 dark:text-blue-400 bg-blue-500/10 text-blue-600'
                        : 'dark:bg-emerald-500/15 dark:text-emerald-400 bg-emerald-500/10 text-emerald-600'
                    }`}
                  >
                    <i className={project.role === 'Team Project' ? 'fa-solid fa-users' : 'fa-solid fa-user'} />
                    {project.role}
                  </span>
                )}
                {project.secondaryRole && (
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      project.secondaryRoleTone === 'amber'
                        ? 'dark:bg-amber-500/15 dark:text-amber-400 bg-amber-500/10 text-amber-600'
                        : 'dark:bg-violet-500/15 dark:text-violet-400 bg-violet-500/10 text-violet-600'
                    }`}
                  >
                    <i
                      className={
                        project.secondaryRoleTone === 'amber'
                          ? 'fa-solid fa-id-badge'
                          : 'fa-solid fa-briefcase'
                      }
                    />
                    {project.secondaryRole}
                  </span>
                )}
              </div>
            )}
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="dark:text-gray-400 text-gray-500 hover:text-primary-500 transition-colors shrink-0 ml-3"
            aria-label="View on GitHub"
          >
            <i className="fa-brands fa-github text-xl" />
          </a>
        </div>

        <p className="text-sm dark:text-gray-400 text-gray-600 mb-4 leading-relaxed shrink-0">
          {project.description}
        </p>

        <ul className="space-y-1.5 mb-4 min-h-0">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm dark:text-gray-300 text-gray-600">
              <i className="fa-solid fa-chevron-right text-primary-500 text-[10px] mt-1.5 shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t dark:border-white/10 border-black/10 shrink-0">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-medium rounded-full dark:bg-primary-500/10 dark:text-primary-400 bg-primary-500/10 text-primary-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
