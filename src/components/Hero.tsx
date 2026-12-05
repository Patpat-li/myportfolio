import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Mail, Terminal } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { GithubIcon } from './icons'
import ProfilePhoto from './ProfilePhoto'

const phrases = ['Software Development', 'Data Analysis', 'Problem Solving']

function TypingText() {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(phrases[0])
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduceMotion) return
    const full = phrases[index]
    let delay = deleting ? 45 : 85
    if (!deleting && text === full) delay = 1800
    if (deleting && text === '') delay = 300

    const t = window.setTimeout(() => {
      if (!deleting && text === full) return setDeleting(true)
      if (deleting && text === '') {
        setDeleting(false)
        return setIndex((i) => (i + 1) % phrases.length)
      }
      setText(deleting ? text.slice(0, -1) : full.slice(0, text.length + 1))
    }, delay)
    return () => window.clearTimeout(t)
  }, [text, deleting, index, reduceMotion])

  if (reduceMotion) return <span className="gradient-text">{phrases[0]}</span>
  return <span className="caret gradient-text">{text}</span>
}

export default function Hero() {
  const [helloWorld, setHelloWorld] = useState(false)

  return (
    <section id="home" className="hero-section relative flex min-h-screen items-center overflow-hidden pt-24 pb-20">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-stars pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="orb pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
      <div className="orb orb-slow pointer-events-none absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-violet/20 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.25fr_1fr]">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          className="order-2 lg:order-1"
        >
          <motion.span
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-muted"
          >
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_#66B5FF]" />
            BS Computer Science
          </motion.span>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="mt-6 font-heading text-sm uppercase tracking-[0.24em] text-accent sm:text-base"
          >
            Hello, I’m
          </motion.p>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="mt-2 max-w-3xl text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="gradient-text block">{profile.name.split(' ')[0]}</span>
            <span className="block">{profile.name.split(' ').slice(1).join(' ')}</span>
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="mt-5 max-w-lg text-lg font-medium text-white/85 sm:text-xl"
          >
            Building digital experiences <span className="text-muted">through code and creativity.</span>
          </motion.p>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="mt-5 font-heading text-lg sm:text-xl"
            aria-label="Interests: Software Development, Data Analysis, Problem Solving"
          >
            <span className="text-muted">Focused on </span>
            <TypingText />
          </motion.p>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="mt-5 max-w-xl text-muted"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <motion.a
              href="#projects"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary magnetic-button inline-flex min-h-11 items-center rounded-full px-6 font-semibold"
            >
              View My Projects
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="glass glass-hover magnetic-button inline-flex min-h-11 items-center rounded-full px-6 font-semibold"
            >
              Contact Me
            </motion.a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="glass glass-hover flex h-11 w-11 items-center justify-center rounded-full"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send an email"
              className="glass glass-hover flex h-11 w-11 items-center justify-center rounded-full"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="order-1 mx-auto lg:order-2"
        >
          <div className="relative mb-20 lg:mb-0">
            <motion.div
              className="portrait-halo absolute -inset-5 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            />
            <div className="portrait-glow absolute -inset-3 rounded-full blur-2xl" aria-hidden="true" />
            <div className="portrait-frame relative h-64 w-64 rounded-full p-1.5 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
              <div className="h-full w-full overflow-hidden rounded-full">
                <ProfilePhoto />
              </div>
            </div>
            <motion.span
              className="glass absolute -right-3 top-8 rounded-xl px-3 py-2 font-mono text-sm text-accent shadow-lg sm:-right-8"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            >
              {'<code />'}
            </motion.span>
            <motion.span
              className="glass absolute -left-3 top-1/2 rounded-xl px-3 py-2 font-mono text-sm text-violet shadow-lg sm:-left-8"
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            >
              {'{ ideas }'}
            </motion.span>
            <div className="terminal-card glass absolute -bottom-20 left-1/2 z-10 w-[min(19rem,85vw)] -translate-x-1/2 overflow-hidden rounded-2xl p-4 shadow-2xl sm:-bottom-16 sm:left-4 sm:translate-x-0">
              <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                  <Terminal size={14} className="text-accent" /> cheron.dev
                </span>
                <span className="flex gap-1.5" aria-hidden="true">
                  <i className="h-2 w-2 rounded-full bg-red-400/80" />
                  <i className="h-2 w-2 rounded-full bg-amber-300/80" />
                  <i className="h-2 w-2 rounded-full bg-emerald-300/80" />
                </span>
              </div>
              <div className="flex min-h-10 items-center justify-between gap-3 font-mono text-xs sm:text-sm">
                <div aria-live="polite">
                  <span className="text-accent">&gt; </span>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={helloWorld ? 'hello' : 'prompt'}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className={helloWorld ? 'text-emerald-300' : 'text-white/75'}
                    >
                      {helloWorld ? 'Hello, World!' : 'run a little magic'}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <button
                  type="button"
                  onClick={() => setHelloWorld((value) => !value)}
                  aria-label={helloWorld ? 'Reset Hello, World interaction' : 'Run Hello, World interaction'}
                  className="rounded-lg border border-accent/30 px-2.5 py-1 text-[11px] text-accent transition-colors hover:bg-accent/10 focus-visible:outline-offset-2"
                >
                  {helloWorld ? 'reset' : 'run'}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted hover:text-white md:block"
      >
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }} className="block">
          <ArrowDown size={22} />
        </motion.span>
      </a>
    </section>
  )
}
