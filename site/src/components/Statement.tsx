import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { container } from '../lib/ui'

const text =
  'I work written-first and async. No calls needed: clear updates in writing, so you can review on your own time.'
const words = text.split(' ')

function Word({ children, progress, at }: { children: string; progress: MotionValue<number>; at: number }) {
  // Starts at a grey that still passes large-text contrast.
  const color = useTransform(progress, [at, at + 0.12], ['var(--statement-from)', 'var(--statement-to)'])
  return <motion.span style={{ color }}>{children} </motion.span>
}

/** Text that inks in as it is scrolled past. */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.5'] })

  return (
    <section className={`${container} py-16 md:py-24`}>
      <p
        ref={ref}
        className="statement font-display mx-auto max-w-[20ch] text-center text-[34px] leading-[1.12] font-extrabold tracking-[-0.025em] text-text md:text-[60px]"
      >
        {still
          ? text
          : words.map((word, i) => (
              <Word key={i} progress={scrollYProgress} at={(i / words.length) * 0.88}>
                {word}
              </Word>
            ))}
      </p>
    </section>
  )
}
