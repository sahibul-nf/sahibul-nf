import { motion } from 'framer-motion'
import { caseStudies } from '../data/profile'
import { demoActionLabel } from '../lib/demo'
import { easeOut, viewportOnce } from '../lib/motion'
import type { DemoSession } from './DemoModal'

function liveCaseLabel(url: string) {
  if (url.includes('contra.com')) return 'View on Contra'
  if (url.includes('play.google.com')) return 'Play Store'
  if (url.includes('apps.apple.com')) return 'App Store'
  return 'Open live app'
}

export function CaseStudies({ onOpenDemo }: { onOpenDemo: (session: DemoSession) => void }) {
  return (
    <section id="cases" className="relative scroll-mt-20 bg-surface-muted py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: easeOut }}
        >
          <p className="text-sm font-semibold tracking-[0.18em] text-accent-text uppercase">
            Case studies
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-text md:text-5xl">
            How these engagements shipped
          </h2>
        </motion.div>

        <ol className="mt-12 list-none space-y-5 p-0">
          {caseStudies.map((study) => (
            <motion.li
              key={study.id}
              id={`case-${study.id}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: easeOut }}
              className="scroll-mt-24 rounded-[24px] border border-border bg-surface p-6 md:p-10"
            >
              <article className="grid gap-6 md:grid-cols-12 md:gap-10">
                <header className="md:col-span-4">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-text">
                    {study.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-muted">
                    {study.client} · {study.period}
                  </p>
                  <p className="mt-4 text-sm text-text-muted">{study.stack.join(' · ')}</p>
                </header>

                <div className="md:col-span-8">
                  <p className="max-w-[56ch] text-xl leading-snug font-medium text-text md:text-2xl">
                    {study.result}
                  </p>

                  <dl className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-2 sm:gap-8">
                    {[
                      ['Problem', study.problem],
                      ['Approach', study.approach],
                    ].map(([label, body]) => (
                      <div key={label}>
                        <dt className="text-sm font-semibold text-text">{label}</dt>
                        <dd className="mt-2 text-sm leading-relaxed text-text-muted">{body}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-semibold text-accent-text">
                    {study.demos.length > 0 ? (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenDemo({ id: study.id, title: study.title, clips: study.demos })
                        }
                        className="hover:underline"
                      >
                        {demoActionLabel(study.demos)} →
                      </button>
                    ) : null}
                    {study.liveUrl ? (
                      <a href={study.liveUrl} target="_blank" rel="noreferrer" className="hover:underline">
                        {liveCaseLabel(study.liveUrl)} →
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
