import { motion } from 'framer-motion'
import {
  FaBootstrap,
  FaCss3Alt,
  FaGithub,
  FaGitAlt,
  FaHtml5,
  FaJava,
  FaJs,
  FaReact,
} from 'react-icons/fa'
import {
  SiApachetomcat,
  SiMysql,
  SiPostman,
  SiSpring,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import { skillCategories } from '../utils/data'
import SectionWrapper, { SectionTitle } from '../components/SectionWrapper'

const skillIconMap = {
  Java: { Icon: FaJava, color: '#f89820' },
  JavaScript: { Icon: FaJs, color: '#f7df1e' },
  TypeScript: { Icon: SiTypescript, color: '#3178c6' },
  MySQL: { Icon: SiMysql, color: '#4479a1' },
  HTML: { Icon: FaHtml5, color: '#e34f26' },
  CSS: { Icon: FaCss3Alt, color: '#1572b6' },
  React: { Icon: FaReact, color: '#61dafb' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#06b6d4' },
  Bootstrap: { Icon: FaBootstrap, color: '#7952b3' },
  'Spring Boot': { Icon: SiSpringboot, color: '#6db33f' },
  'Spring MVC': { Icon: SiSpring, color: '#6db33f' },
  Git: { Icon: FaGitAlt, color: '#f05032' },
  GitHub: { Icon: FaGithub, color: '#d1d5db' },
  Postman: { Icon: SiPostman, color: '#ff6c37' },
  'Apache Tomcat': { Icon: SiApachetomcat, color: '#f8dc75' },
}

function CloudTag({ skill, index, catIndex }) {
  const mappedIcon = skillIconMap[skill.name]

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.3,
        delay: index * 0.05 + catIndex * 0.1,
      }}
      className="skill-tag"
    >
      {mappedIcon ? (
        <span className="skill-tag-icon-wrap">
          <mappedIcon.Icon className="skill-tag-icon" style={{ color: mappedIcon.color }} />
        </span>
      ) : (
        <span className="skill-tag-icon-wrap">
          <i className={`${skill.icon} skill-tag-icon dark:text-gray-400 text-gray-500 transition-colors duration-300`} />
        </span>
      )}
      <span className="skill-tag-name dark:text-gray-200 text-gray-700 transition-colors duration-300">
        {skill.name}
      </span>
    </motion.span>
  )
}

function SkillCloud({ category, catIndex }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: catIndex * 0.1 }}
      className="flex flex-col gap-4"
    >
      <div className="flex items-center gap-2.5">
        {category.icon ? (
          <i
            className={`${category.icon} text-lg w-5 text-center shrink-0 dark:text-primary-300 text-primary-600`}
            aria-hidden
          />
        ) : null}
        <h3 className="text-sm font-extrabold tracking-[0.18em] uppercase dark:text-primary-300 text-primary-600">
          {category.title}
        </h3>
        <span className="flex-1 h-px dark:bg-white/5 bg-black/5" />
      </div>

      <div className="flex flex-wrap gap-4">
        {category.skills.map((skill, i) => (
          <CloudTag
            key={skill.name}
            skill={skill}
            index={i}
            catIndex={catIndex}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <SectionTitle subtitle="Technologies and tools I work with">
        My <span className="gradient-text">Skills</span>
      </SectionTitle>

      <div className="flex flex-col gap-10">
        {skillCategories.map((category, i) => (
          <SkillCloud key={category.title} category={category} catIndex={i} />
        ))}
      </div>
    </SectionWrapper>
  )
}
