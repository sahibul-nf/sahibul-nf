import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { container } from '../lib/ui'
import { Marker } from './Marker'

const text =
  'I work written-first and async. No calls needed: clear updates in writing, so you can review on your own time.'
const words = text.split(' ')
// The one promise in the paragraph gets the highlighter.
const first = words.indexOf('No')
const marked = 3

function Word({ children, progress, at, space }: { children: string; progress: MotionValue<number>; at: number; space: string }) {
  // Starts at a grey that still passes large-text contrast.
  const color = useTransform(progress, [at, at + 0.12], ['var(--statement-from)', 'var(--statement-to)'])
  return (
    <motion.span style={{ color }}>
      {children}
      {space}
    </motion.span>
  )
}

/** Text that inks in as it is scrolled past. */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.5'] })
  const word = (i: number) => {
    const space = i === first + marked - 1 ? '' : ' '
    return still ? (
      words[i] + space
    ) : (
      <Word key={i} progress={scrollYProgress} at={(i / words.length) * 0.88} space={space}>
        {words[i]}
      </Word>
    )
  }

  return (
    <section className={`${container} py-16 md:py-24`}>
      <p
        ref={ref}
        className="statement font-display mx-auto max-w-[20ch] text-center text-[34px] leading-[1.12] font-extrabold tracking-[-0.025em] text-text md:text-[60px]"
      >
        {words.slice(0, first).map((_, i) => word(i))}
        <Marker delay={0.1}>
          {words.slice(first, first + marked).map((_, i) => word(first + i))}
        </Marker>{' '}
        {words.slice(first + marked).map((_, i) => word(first + marked + i))}
      </p>
    </section>
  )
}
