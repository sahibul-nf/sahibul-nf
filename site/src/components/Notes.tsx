import { motion } from 'framer-motion'
import { testimonials } from '../data/profile'
import { reveal } from '../lib/motion'
import { container, section } from '../lib/ui'

export function Notes() {
  const [main, ...rest] = testimonials

  return (
    <section id="notes" className={`${section} scroll-mt-24`}>
      <div className={`${container} text-center`}>
        <h2 className="sr-only">From clients</h2>
        <motion.figure {...reveal}>
          <p aria-label={`${main.rating} out of 5 stars`} role="img" className="text-[22px] tracking-[0.2em] text-highlight">
            ★★★★★
          </p>
          <blockquote className="font-display mt-4 text-[clamp(56px,11vw,128px)] leading-[1] font-black tracking-[-0.045em] text-text">
            “{main.quote}”
          </blockquote>
          <figcaption className="mt-5 text-[15px] text-text-muted">
            <span className="block font-semibold text-text">{main.role}</span>
            {main.context}
          </figcaption>
        </motion.figure>

        <div className="mx-auto mt-14 grid max-w-[800px] gap-4 sm:grid-cols-2">
          {rest.map((item) => (
            <motion.figure key={item.id} {...reveal} className="rounded-[28px] bg-surface-muted p-7">
              {item.quote ? (
                <blockquote className="font-display text-[21px] leading-[1.25] font-extrabold text-text">“{item.quote}”</blockquote>
              ) : (
                <p className="font-display text-[21px] leading-[1.25] font-extrabold text-text">
                  {item.rating} ★ on Upwork
                </p>
              )}
              <figcaption className="mt-3 text-sm text-text-muted">
                <span className="block font-semibold text-text">{item.role}</span>
                {item.context}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
