import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { spring } from '../lib/motion'
import { cue } from '../lib/sound'

const arrow =
  'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-text/8 text-text transition-[background-color,opacity,scale] duration-200 hover:bg-text/14 active:scale-90 disabled:opacity-30 disabled:active:scale-100'

/** Native scroll-snap row: swipe, trackpad and arrow keys work without JS. */
export function Carousel({ id, label, tabs, children }: { id: string; label: string; tabs: string[]; children: ReactNode }) {
  const track = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      const middle = el.scrollLeft + el.clientWidth / 2
      const distances = [...el.children].map((card) => {
        const item = card as HTMLElement
        return Math.abs(item.offsetLeft + item.offsetWidth / 2 - middle)
      })
      setActive(distances.indexOf(Math.min(...distances)))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  // A link such as #case-cardx only scrolls until the card is visible; centre it.
  useEffect(() => {
    let timer = 0
    const centre = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        const el = track.current
        const card = [...(el?.children ?? [])].find((item) => `#${item.id}` === window.location.hash) as HTMLElement | undefined
        if (el && card) el.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2, behavior: 'instant' })
      }, 300)
    }
    centre()
    window.addEventListener('hashchange', centre)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('hashchange', centre)
    }
  }, [])

  const go = (index: number) => {
    const el = track.current
    const card = el?.children[index] as HTMLElement | undefined
    if (!el || !card) return
    cue('select')
    el.scrollTo({
      left: card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2,
      behavior: reduce ? 'instant' : 'smooth',
    })
  }

  return (
    <div id={id} className="scroll-mt-24">
      <div className="mx-auto mb-6 flex max-w-[1000px] items-center gap-2 px-4">
        <button type="button" className={arrow} onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous project">
          <span aria-hidden>←</span>
        </button>
        <div className="flex min-w-0 flex-1 justify-center">
          {tabs.map((tab, index) => (
            <button
              key={tab}
              type="button"
              onClick={() => go(index)}
              aria-current={index === active ? 'true' : undefined}
              aria-label={tab}
              className={`relative inline-flex h-11 min-w-8 items-center justify-center rounded-full text-[15px] font-semibold whitespace-nowrap transition-colors sm:px-4 ${index === active ? 'text-text-inverse' : 'text-text-muted hover:text-text'}`}
            >
              {index === active ? (
                <motion.span
                  layoutId={`${id}-tab`}
                  transition={spring}
                  className="absolute inset-x-1 top-1/2 h-2 -translate-y-1/2 rounded-full bg-surface-inverse sm:inset-0 sm:h-auto sm:translate-y-0"
                />
              ) : (
                <span aria-hidden className="h-2 w-2 rounded-full bg-text/25 sm:hidden" />
              )}
              <span className="relative hidden sm:inline">{tab}</span>
            </button>
          ))}
        </div>
        <button type="button" className={arrow} onClick={() => go(active + 1)} disabled={active === tabs.length - 1} aria-label="Next project">
          <span aria-hidden>→</span>
        </button>
      </div>

      <ol
        ref={track}
        tabIndex={0}
        aria-label={label}
        className="relative flex snap-x snap-mandatory list-none items-start gap-3 overflow-x-auto overscroll-x-contain px-[calc(50%-min(43vw,500px))] pb-2 md:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ol>
    </div>
  )
}
