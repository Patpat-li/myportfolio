import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

interface SectionHeadingProps {
  title: string
  subtitle?: string
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <h2 className="section-title text-3xl font-bold sm:text-4xl md:text-5xl">{title}</h2>
      <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-accent to-violet" />
      {subtitle && <p className="mt-5 text-muted">{subtitle}</p>}
    </Reveal>
  )
}
