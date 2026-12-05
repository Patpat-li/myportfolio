import { useMemo, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { Layers } from 'lucide-react'
import { projects, type Project } from '../data/portfolioData'
import { GithubIcon } from './icons'
import ProjectModal from './ProjectModal'
import { Reveal, SectionHeading } from './Reveal'

export function ProjectImage({ project, className = '' }: { project: Project; className?: string }) {
  if (project.image) {
    return <img src={project.image} alt={`${project.title} screenshot`} className={`project-image object-cover ${className}`} />
  }
  return (
    <div
      role="img"
      aria-label={`${project.title} screenshot placeholder`}
      className={`flex items-center justify-center bg-gradient-to-br from-accent/20 via-surface to-violet/20 text-muted ${className}`}
    >
      <Layers size={40} />
    </div>
  )
}

function ProjectCard({
  project,
  onSelect,
  index,
}: {
  project: Project
  onSelect: (project: Project) => void
  index: number
}) {
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [5, -5]), { stiffness: 180, damping: 20 })
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-5, 5]), { stiffness: 180, damping: 20 })

  const onMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reduceMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5)
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5)
  }

  const resetTilt = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      onMouseMove={onMouseMove}
      onMouseLeave={resetTilt}
      style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      className="gradient-card glass glass-hover flex flex-col overflow-hidden rounded-3xl"
    >
      <div className="project-image-wrap overflow-hidden">
        <ProjectImage project={project} className="h-44 w-full" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="w-fit rounded-full bg-violet/15 px-3 py-1 text-xs text-violet">{project.category}</span>
        <h3 className="mt-3 text-xl font-semibold">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.technologies.length > 0 ? (
            project.technologies.map((technology) => (
              <li key={technology} className="rounded-lg border border-white/10 px-2.5 py-1 text-xs text-muted">
                {technology}
              </li>
            ))
          ) : (
            <li className="text-xs text-muted">Technologies to be added</li>
          )}
        </ul>

        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="btn-primary magnetic-button min-h-11 rounded-full px-5 text-sm font-semibold"
          >
            View Details
          </button>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub (opens in a new tab)`}
              className="glass glass-hover flex h-11 w-11 items-center justify-center rounded-full"
            >
              <GithubIcon size={18} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const categories = useMemo(() => ['All', ...Array.from(new Set(projects.map((p) => p.category)))], [])
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading title="Featured Projects" subtitle="Example projects shown as editable placeholders. Update them in src/data/portfolioData.ts." />

      <Reveal>
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`min-h-11 rounded-full border px-5 text-sm transition-colors ${
                filter === c ? 'btn-primary border-transparent font-semibold' : 'glass glass-hover text-muted hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelected}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
