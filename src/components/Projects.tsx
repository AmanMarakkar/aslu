import { Reveal } from './Reveal'
import { ProjectCard } from './ProjectCard'
import { websiteProjects } from '../data/projects'

export function Projects() {
  return (
    <section id="projects" className="relative bg-ink px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-violet-soft">
            Website Projects
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mb-12 text-3xl font-semibold text-white md:text-5xl">Recent Builds</h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {websiteProjects.map((project, i) => (
            <Reveal key={project.id} delay={Math.min(i * 0.08, 0.3)} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
