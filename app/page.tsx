import HeroTerminal from "@/components/HeroTerminal";
import HeroGlow from "@/components/HeroGlow";
import IdCard from "@/components/IdCard";
import MobileNavigation from "@/components/MobileNavigation";
import ProfilePhoto from "@/components/ProfilePhoto";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import ThemeToggle from "@/components/ThemeToggle";
import { projects } from "@/data/projects";

const name = "Cheron Patrick A. Lisondra";
const skills = [
  "JavaScript",
  "TypeScript",
  "Python",
  "React",
  "Next.js",
  "Node.js",
  "SQL",
  "Git",
  "Tailwind CSS",
];
const wrap = "mx-auto w-full max-w-[1280px] px-4 sm:px-7";
const btn =
  "inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line/80 bg-bg/90 backdrop-blur-md">
        <div className={`${wrap} relative flex h-[68px] items-center justify-between gap-3`}>
          <a
            href="#top"
            className="flex min-w-0 items-center gap-2.5 font-semibold tracking-tight"
            aria-label={`${name} — home`}
          >
            <ProfilePhoto
              className="h-9 w-9 shrink-0 rounded-full"
              fallbackClassName="text-[11px]"
              sizes="40px"
              loading="eager"
            />
            <span className="truncate text-[15px] sm:text-base">
              <span className="sm:hidden">Cheron</span>
              <span className="hidden sm:inline lg:hidden">Cheron Lisondra</span>
              <span className="hidden lg:inline">{name}</span>
            </span>
          </a>
          <div className="flex shrink-0 items-center gap-2 sm:gap-6">
            <nav aria-label="Main" className="hidden items-center gap-6 text-sm sm:flex">
              <a href="#about" className="text-muted transition-colors hover:text-ink">About</a>
              <a href="#projects" className="text-muted transition-colors hover:text-ink">Projects</a>
              <a href="#skills" className="text-muted transition-colors hover:text-ink">Skills</a>
              <a href="#contact" className="text-muted transition-colors hover:text-ink">Contact</a>
            </nav>
            <ThemeToggle />
            <MobileNavigation />
          </div>
        </div>
      </header>

      <main id="top" className={wrap}>
        <HeroGlow
          labelledBy="hero-title"
          className="relative grid min-w-0 items-center gap-8 overflow-hidden py-12 sm:gap-10 sm:py-20 md:grid-cols-[1.05fr_0.95fr] md:gap-12 md:py-28"
        >
          <div className="relative z-[1] min-w-0">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-muted shadow-sm">
              <span aria-hidden className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-40 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600 dark:bg-green-400" />
              </span>
              Open to internships
            </div>
            <p className="mb-3 font-mono text-sm text-accent">Hello, I’m Cheron.</p>
            <h1
              id="hero-title"
              className="max-w-[12ch] text-[clamp(2.15rem,9.5vw,2.9rem)] font-semibold leading-[0.98] tracking-[-0.065em] sm:text-[clamp(2.9rem,8vw,5.25rem)]"
            >
              Learning by building.{" "}
              <span className="text-accent">One project at a time.</span>
            </h1>
            <p className="mt-6 max-w-[38em] text-base leading-relaxed text-muted sm:text-lg">
              I’m a BS Computer Science student making my first steps into web development. Right now,
              I’m turning what I learn into small projects—and learning something new with every bug.
            </p>
            <div className="mt-7 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap sm:mt-8">
              <a
                href="#projects"
                className={`${btn} w-full border-accent bg-accent text-accent-ink shadow-[0_8px_24px_rgba(181,74,45,0.18)] hover:brightness-110 min-[480px]:w-auto`}
              >
                See what I’m making <span aria-hidden className="ml-2">↘</span>
              </a>
              <a href="mailto:cheronlisondra@gmail.com" className={`${btn} w-full border-line bg-surface/70 hover:border-accent min-[480px]:w-auto`}>
                Say hello
              </a>
            </div>
          </div>

          <div className="relative z-[1] min-w-0">
            <HeroTerminal />
          </div>
        </HeroGlow>

        <Reveal>
          <section id="about" aria-labelledby="about-title" className="section-rule py-12 sm:py-20">
            <div className="grid items-center gap-8 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)] md:gap-12">
              <IdCard />
              <div>
                <p className="mb-2 font-mono text-sm text-accent">A little about me</p>
                <h2 id="about-title" className="mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Student first. Builder always.
                </h2>
                <p className="max-w-[50em] text-muted">
                  I’m studying BS Computer Science and learning frontend and full-stack basics by doing.
                  This portfolio is one of my first projects; a simple task tracker is next on my list.
                  I’m still figuring things out, but I enjoy the moment a new idea finally works.
                </p>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section id="projects" aria-labelledby="projects-title" className="section-rule py-12 sm:py-20">
            <div className="mb-7 flex flex-col items-start justify-between gap-3 sm:mb-9 sm:flex-row sm:items-end sm:gap-4">
              <div>
                <p className="mb-2 font-mono text-sm text-accent">In the works</p>
                <h2 id="projects-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">Projects</h2>
              </div>
              <p className="max-w-[30em] text-sm text-muted sm:text-right">
                I’m just getting started. These are honest snapshots of what I’m building and what’s coming next.
              </p>
            </div>
            <div className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section id="skills" aria-labelledby="skills-title" className="section-rule py-12 sm:py-20">
            <p className="mb-2 font-mono text-sm text-accent">Currently learning</p>
            <h2 id="skills-title" className="mb-3 text-3xl font-semibold tracking-tight sm:text-4xl">My toolkit, so far</h2>
            <p className="mb-8 max-w-[38em] text-muted">
              The languages and tools I’m learning through coursework and personal projects—no expert claims, just steady practice.
            </p>
            <ul className="grid min-w-0 grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5" aria-label="Technologies I am learning">
              {skills.map((skill, index) => (
                <li
                  key={skill}
                  className={`min-w-0 rounded-xl border border-line bg-surface px-3 py-3 text-center font-mono text-sm shadow-sm ${
                    index % 3 === 0 ? "text-accent" : "text-ink"
                  }`}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section id="contact" aria-labelledby="contact-title" className="section-rule py-12 sm:py-20">
            <div className="rounded-3xl border border-line bg-surface p-5 shadow-[0_16px_50px_rgba(26,35,43,0.05)] sm:p-10">
              <p className="mb-2 font-mono text-sm text-accent">The next chapter</p>
              <h2 id="contact-title" className="mb-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Have a first opportunity in mind?
              </h2>
              <p className="mb-7 max-w-[40em] text-muted">
                I’m open to internship opportunities where I can learn, contribute, and keep building. I’d be glad to hear from you.
              </p>
              <div className="flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
                <a
                  href="mailto:cheronlisondra@gmail.com"
                  className={`${btn} w-full border-accent bg-accent text-accent-ink hover:brightness-110 min-[480px]:w-auto`}
                >
                  Email me
                </a>
                <a
                  href="https://github.com/Patpat-li"
                  target="_blank"
                  rel="noreferrer"
                  className={`${btn} w-full border-line hover:border-accent min-[480px]:w-auto`}
                >
                  GitHub <span aria-hidden className="ml-2">↗</span>
                </a>
              </div>
            </div>
          </section>
        </Reveal>
      </main>

      <footer className="border-t border-line py-6 text-sm text-muted">
        <div className={`${wrap} flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center`}>
          <span>© 2026 {name}</span>
          <span>Made while learning, with Next.js and Tailwind CSS.</span>
        </div>
      </footer>
    </>
  );
}
