import type { WebsiteProject } from '../types'

interface ProjectCardProps {
  project: WebsiteProject
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-charcoal-soft">
      <div className="relative aspect-video w-full overflow-hidden bg-ink">
        <img
          src={project.screenshotSrc}
          alt={`Screenshot of the ${project.name} website`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="mb-1 text-xs font-medium uppercase tracking-[0.2em] text-violet-soft">
          {project.category}
        </p>
        <h3 className="mb-2 text-lg font-semibold text-white">{project.name}</h3>
        <p className="mb-4 text-sm leading-relaxed text-mist">{project.description}</p>

        <ul className="mb-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/10 bg-ink px-3 py-1 text-xs text-mist-dim"
            >
              {tag}
            </li>
          ))}
        </ul>

        <a
          href={project.url}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-soft"
        >
          Visit website
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-3.5 w-3.5">
            <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  )
}
