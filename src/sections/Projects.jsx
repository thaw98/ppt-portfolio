import { projects } from '../utils/data'
import SectionWrapper, { SectionTitle } from '../components/SectionWrapper'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <SectionTitle subtitle="A selection of projects that showcase my skills and experience">
        Featured <span className="gradient-text">Projects</span>
      </SectionTitle>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
      </SectionWrapper>
  )
}
