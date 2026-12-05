import { motion } from 'framer-motion'
import { journey } from '../data/portfolioData'
import { SectionHeading } from './Reveal'

export default function Journey() {
  return (
    <section id="journey" className="mx-auto max-w-4xl overflow-x-clip px-5 py-24">
      <SectionHeading title="My Journey" subtitle="The steps that shape how I learn and build." />

      <ol className="relative">
        <li className="absolute bottom-2 left-4 top-2 w-px list-none bg-gradient-to-b from-accent via-violet to-transparent md:left-1/2" aria-hidden="true" />
        {journey.map((step, i) => {
          const left = i % 2 === 0
          return (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, x: left ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="relative mb-10 pl-12 md:grid md:grid-cols-2 md:gap-14 md:pl-0"
            >
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', delay: 0.15 }}
                className="absolute left-4 top-6 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-accent bg-bg shadow-[0_0_14px_#66B5FF] md:left-1/2"
                aria-hidden="true"
              />
              <div className={`glass glass-hover rounded-2xl p-6 ${left ? '' : 'md:col-start-2'}`}>
                <span className="text-sm text-accent">Step {i + 1}</span>
                <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.description}</p>
              </div>
            </motion.li>
          )
        })}
      </ol>
    </section>
  )
}
