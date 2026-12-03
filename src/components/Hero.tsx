import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Mail } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { GithubIcon } from './icons'
import ProfilePhoto from './ProfilePhoto'

const phrases = ['Software Development', 'Data Analysis', 'Problem Solving']

function TypingText() {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(phrases[0])
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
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
  }, [text, deleting, index])

  return <span className="caret gradient-text">{text}</span>
}

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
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
            className="mt-6 font-heading text-sm tracking-widest text-accent sm:text-base"
          >
            HELLO, I'M {profile.name.toUpperCase()}
          </motion.p>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
            className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            Building Digital Experiences Through Code and Creativity.
          </motion.h1>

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
              className="btn-primary inline-flex min-h-11 items-center rounded-full px-6 font-semibold"
            >
              View My Projects
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="glass glass-hover inline-flex min-h-11 items-center rounded-full px-6 font-semibold"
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
          <div className="relative">
            <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-accent to-violet opacity-60 blur-2xl" aria-hidden="true" />
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-white/15 p-1.5 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
              <div className="h-full w-full overflow-hidden rounded-full">
                <ProfilePhoto />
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
