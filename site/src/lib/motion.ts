export const easeOut = [0.22, 1, 0.36, 1] as const

export const spring = { type: 'spring', stiffness: 240, damping: 30, mass: 0.9 } as const

/**
 * `amount: 'some'` on purpose: a fraction threshold never fires for blocks taller
 * than the viewport, which left them invisible on phones.
 */
export const viewportOnce = { once: true, amount: 'some', margin: '0px 0px -48px 0px' } as const

export const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: viewportOnce,
  transition: spring,
} as const

export const staggerChildren = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
}

export const childFadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: spring },
}
