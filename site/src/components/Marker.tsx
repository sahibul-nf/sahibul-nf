import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

/** A hand-drawn highlighter stroke that draws itself behind a phrase when it is seen. */
export function Marker({ children, delay = 0.35 }: { children: ReactNode; delay?: number }) {
  return (
    <span className="relative isolate inline-block whitespace-nowrap">
      <svg
        aria-hidden
        viewBox="0 0 300 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-[0.08em] top-[0.2em] -z-10 h-[calc(100%-0.2em)] w-[calc(100%+0.16em)] max-w-none overflow-visible text-highlight"
      >
        <motion.path
          d="M16 56C70 44 160 40 286 46C220 54 110 58 22 68C100 62 200 62 280 66"
          fill="none"
          stroke="currentColor"
          strokeWidth="34"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ pathLength: { duration: 0.6, delay, ease: [0.65, 0.05, 0.36, 1] }, opacity: { duration: 0.01, delay } }}
        />
      </svg>
      {children}
    </span>
  )
}
