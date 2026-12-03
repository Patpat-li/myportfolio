import { ArrowUp, Mail } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { GithubIcon } from './icons'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-heading text-lg font-semibold">{profile.name}</p>
          <p className="mt-1 max-w-sm text-sm text-muted">
            Computer Science graduate focused on software development and data analysis.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a href={`mailto:${profile.email}`} aria-label="Email" className="glass glass-hover flex h-11 w-11 items-center justify-center rounded-full hover:text-accent">
            <Mail size={18} />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className="glass glass-hover flex h-11 w-11 items-center justify-center rounded-full hover:text-accent">
            <GithubIcon size={18} />
          </a>
          <a href="#home" className="glass glass-hover inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm">
            <ArrowUp size={16} /> Back to top
          </a>
        </div>
      </div>
      <div className="flex flex-col items-center justify-between gap-4 border-t border-white/5 px-5 pr-20 py-5 text-center text-sm text-muted sm:flex-row sm:pr-24 sm:text-left">
        <p>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <a
          href="https://visitor-badge.laobi.icu"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-3 py-2 transition-colors hover:border-accent/40 hover:text-white"
          aria-label="Portfolio visitor count, provided by Visitor Badge"
        >
          <span>Portfolio visits</span>
          <img
            src="https://visitor-badge.laobi.icu/badge?page_id=patpat-li.myportfolio"
            alt="Total portfolio visits"
            className="h-5"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </a>
      </div>
    </footer>
  )
}
