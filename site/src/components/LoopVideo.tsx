import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/** Muted product clip that plays only while on screen. Reduced motion starts on the poster. */
export function LoopVideo({ name, label, className = '', buttonAt = 'top-0' }: { name: string; label: string; className?: string; buttonAt?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduce = useReducedMotion()
  const [choice, setChoice] = useState<boolean | null>(null)
  const [visible, setVisible] = useState(false)
  const playing = choice ?? !reduce

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '80px' })
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = ref.current!
    if (visible && playing) void video.play().catch(() => {})
    else video.pause()
  }, [visible, playing])

  return (
    <span className={`relative block ${className}`}>
      <video
        ref={ref}
        src={`/videos/${name}.mp4`}
        poster={`/videos/${name}.jpg`}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        className="block h-full w-full rounded-[inherit] object-cover"
      />
      <button
        type="button"
        onClick={() => setChoice(!playing)}
        aria-label={`${playing ? 'Pause' : 'Play'} ${label}`}
        className={`absolute right-0 ${buttonAt} flex h-11 w-11 cursor-pointer items-center justify-center`}
      >
        <span aria-hidden className="flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white">
          <svg viewBox="0 0 12 12" width="10" height="10" fill="currentColor">
            {playing ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M3 1l8 5-8 5z" />}
          </svg>
        </span>
      </button>
    </span>
  )
}
