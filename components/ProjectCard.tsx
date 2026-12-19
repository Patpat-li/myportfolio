import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <div aria-hidden className="relative flex aspect-[16/10] flex-col gap-2 overflow-hidden border-b border-line bg-code p-4">
        <div className="flex gap-1.5">
          <i className="h-2 w-2 rounded-full bg-[#F08A65]" />
          <i className="h-2 w-2 rounded-full bg-[#E3C06A]" />
          <i className="h-2 w-2 rounded-full bg-[#85B78F]" />
        </div>
        <div className="mt-2 h-2 w-1/3 rounded bg-white/25" />
        <div className="h-2 w-3/5 rounded bg-white/10" />
        <div className="mt-2 grid flex-1 grid-cols-2 gap-2">
          <div className="rounded-md border border-white/10 bg-white/5" />
          <div className="rounded-md border border-white/10 bg-white/5" />
        </div>
        <span className="absolute bottom-3 right-4 font-mono text-xs text-white/45">project / preview</span>
      </div>
      <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-5">
        <div className="flex min-w-0 items-start justify-between gap-2">
          <h3 className="min-w-0 break-words text-lg font-semibold tracking-tight">{project.title}</h3>
          {!project.demo && (
            <span className="shrink-0 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wide text-accent">
              In progress
            </span>
          )}
        </div>
        <p className="break-words text-[15.5px] leading-relaxed text-muted">{project.description}</p>
        <div className="project-card-links flex flex-wrap gap-x-5 gap-y-1 text-[15px] font-medium text-accent">
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="hover:underline">Live demo</a>}
          <a href={project.repo} target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
        </div>
        <ul className="mt-auto flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <li key={t} className="rounded-md border border-line px-2 py-0.5 font-mono text-[12px] text-muted">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
