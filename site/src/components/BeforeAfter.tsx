import { useRef, useState, type PointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useDialog } from '../hooks/useDialog'
import { spring } from '../lib/motion'
import { cue } from '../lib/sound'
import { pillSoft } from '../lib/ui'
import { Phone } from './Device'

const pairs = [
  { key: 'home', tab: 'Home', after: 'ggg-available.webp', note: 'A blue header and a bare list became gig cards showing stops, packages and areas.' },
  { key: 'stop', tab: 'Stop', after: 'ggg-after-stop.jpg', note: 'Loose labels became one card per detail, with requirements and delivery photos grouped.' },
  { key: 'pickup', tab: 'Pickup', after: 'ggg-after-pickup.jpg', note: 'Plain text counts became a package summary with clear actions.' },
]

/** Button that opens a popup comparing the old MVP with the redesign by dragging a divider. */
export function BeforeAfter() {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const [split, setSplit] = useState(50)
  const dialogRef = useRef<HTMLDivElement>(null)
  const pair = pairs[index]
  const close = () => {
    cue('close')
    setOpen(false)
  }

  useDialog(dialogRef, open, close)

  const drag = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    setSplit(Math.round(Math.min(100, Math.max(0, ((event.clientX - box.left) / box.width) * 100))))
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className={pillSoft}
        onClick={() => {
          cue('open')
          setIndex(0)
          setSplit(50)
          setOpen(true)
        }}
      >
        Before and after
      </button>
      {createPortal(
        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[110] overflow-y-auto overscroll-contain bg-black/80"
            >
              <div
                className="flex min-h-full items-center justify-center p-4"
                onClick={(event) => {
                  if (event.target === event.currentTarget) close()
                }}
              >
                <motion.div
                  ref={dialogRef}
                  tabIndex={-1}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="before-after-title"
                  initial={{ y: 16 }}
                  animate={{ y: 0 }}
                  exit={{ y: 16 }}
                  transition={spring}
                  className="relative w-full max-w-[420px] rounded-[32px] bg-surface-muted px-5 py-6 text-center outline-none"
                >
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close before and after"
                    className="absolute top-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-text/8 text-xl text-text hover:bg-text/14"
                  >
                    ×
                  </button>
                  <h3 id="before-after-title" className="font-display mt-10 text-balance text-2xl font-extrabold leading-tight text-text">
                    GGG Delivery, before and after.
                  </h3>
                  <div className="mt-4 flex justify-center gap-1">
                    {pairs.map((item, i) => (
                      <button
                        key={item.key}
                        type="button"
                        aria-pressed={i === index}
                        onClick={() => {
                          cue('select')
                          setIndex(i)
                          setSplit(50)
                        }}
                        className={`h-11 rounded-full px-4 text-sm font-semibold transition-colors ${i === index ? 'bg-surface-inverse text-text-inverse' : 'text-text-muted hover:text-text'}`}
                      >
                        {item.tab}
                      </button>
                    ))}
                  </div>

                  <div className="mx-auto mt-4 w-full max-w-[min(280px,max(180px,calc((100svh-310px)*0.49)))]">
                    <div
                      className="relative cursor-ew-resize touch-pan-y select-none"
                      onDragStart={(event) => event.preventDefault()}
                      onPointerDown={(event) => {
                        event.currentTarget.setPointerCapture(event.pointerId)
                        drag(event)
                      }}
                      onPointerMove={(event) => {
                        if (event.currentTarget.hasPointerCapture(event.pointerId)) drag(event)
                      }}
                    >
                      <Phone
                        src={`/images/screens/ggg-before-${pair.key}.jpg`}
                        alt={`${pair.tab} screen before the redesign`}
                        overlay={
                          <>
                            <img
                              src={`/images/screens/${pair.after}`}
                              alt={`${pair.tab} screen after the redesign`}
                              loading="lazy"
                              decoding="async"
                              className="absolute inset-0 h-full w-full object-cover"
                              style={{ clipPath: `inset(0 0 0 ${split}%)` }}
                            />
                            <input
                              type="range"
                              min={0}
                              max={100}
                              step={5}
                              value={split}
                              onChange={(event) => setSplit(Number(event.target.value))}
                              aria-label="Compare before and after"
                              aria-valuetext={`${split}% before, ${100 - split}% after`}
                              className="peer sr-only"
                            />
                            <span aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-[#ff7a00]" style={{ left: `${split}%` }} />
                            <span
                              aria-hidden
                              className="pointer-events-none absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#ff7a00] font-bold text-[#111] shadow-lg peer-focus-visible:ring-4 peer-focus-visible:ring-[#111]"
                              style={{ left: `${split}%` }}
                            >
                              ↔
                            </span>
                          </>
                        }
                      />
                    </div>
                    <div className="mt-3 flex justify-between px-2 font-semibold text-text">
                      <span>Before</span>
                      <span>After</span>
                    </div>
                  </div>
                  <p aria-live="polite" className="mx-auto mt-3 max-w-[44ch] text-balance text-text-soft">
                    {pair.note}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
