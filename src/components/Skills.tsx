import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Code, Database, Sparkles, Wrench, type LucideIcon } from 'lucide-react'
import { skillGroups } from '../data/portfolioData'
import { Reveal, SectionHeading } from './Reveal'

const groupIcons: Record<string, LucideIcon> = {
  programming: Code,
  database: Database,
  tools: Wrench,
  other: Sparkles,
}

export default function Skills() {
  const [selected, setSelected] = useState<string>('all')
  const tabs = [{ id: 'all', title: 'All' }, ...skillGroups.map(({ id, title }) => ({ id, title }))]
  const visible = selected === 'all' ? skillGroups : skillGroups.filter((g) => g.id === selected)

  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading title="My Technical Skills" subtitle="Languages, tools, and practices I use to build and ship applications." />

      <Reveal>
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={selected === tab.id}
              onClick={() => setSelected(tab.id)}
              className={`min-h-11 rounded-full border px-5 text-sm transition-colors ${
                selected === tab.id
                  ? 'btn-primary border-transparent font-semibold'
                  : 'glass glass-hover text-muted hover:text-white'
              }`}
            >
              {tab.title}
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((group) => {
            const Icon = groupIcons[group.id] ?? Code
            return (
              <motion.article
                key={group.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className={`glass glass-hover rounded-3xl p-6 ${visible.length === 1 ? 'md:col-span-2' : ''}`}
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-xl font-semibold">{group.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <motion.li
                      key={skill}
                      whileHover={{ y: -3 }}
                      className="rounded-xl border border-white/10 bg-white/4 px-4 py-2 text-sm hover:border-violet/50 hover:text-violet"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
