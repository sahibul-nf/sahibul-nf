import { motion } from 'framer-motion'
import { education, experience } from '../data/profile'
import { reveal } from '../lib/motion'
import { container, h2 } from '../lib/ui'

const row = 'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-4 md:grid-cols-[1.2fr_1.4fr_auto_1.5rem]'

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-12 md:py-20">
      <div className={`${container} !max-w-[960px]`}>
        <motion.h2 {...reveal} className={`${h2} mb-10 text-center`}>
          Experience.
        </motion.h2>

        <motion.ol {...reveal}>
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="border-t border-border">
              <details className="group">
                <summary className={`${row} min-h-16 cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
                  <span className="font-display text-[20px] font-extrabold text-text">{job.company}</span>
                  <span className="order-3 col-span-2 text-text-muted md:order-none md:col-span-1">{job.role}</span>
                  <span className="text-right text-sm text-text-muted tabular-nums">{job.period}</span>
                  <span aria-hidden className="hidden justify-self-end text-xl text-text-muted transition-transform group-open:rotate-45 md:block">
                    +
                  </span>
                </summary>
                <ul className="max-w-[68ch] space-y-2 pb-6 leading-relaxed text-text-muted">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
          <li className={`${row} border-y border-border`}>
            <span className="font-display text-[20px] font-extrabold text-text">{education.school}</span>
            <span className="order-3 col-span-2 text-text-muted md:order-none md:col-span-1">
              {education.degree} · {education.grade}
            </span>
            <span className="text-right text-sm text-text-muted tabular-nums">{education.period}</span>
          </li>
        </motion.ol>
      </div>
    </section>
  )
}
