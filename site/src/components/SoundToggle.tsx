import { useState } from 'react'
import { setSound, soundIsOn } from '../lib/sound'

export function SoundToggle() {
  const [on, setOn] = useState(soundIsOn)

  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label="Interface sounds"
      title={on ? 'Sound on' : 'Sound off'}
      onClick={() => {
        setOn(!on)
        void setSound(!on)
      }}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-text-muted transition-[border-color,color,scale] hover:border-border-strong hover:text-text active:scale-95"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M11 5 6.5 9H3v6h3.5L11 19V5Z" />
        <path d={on ? 'M15.5 8.5a5 5 0 0 1 0 7M18.5 6a9 9 0 0 1 0 12' : 'm16 9.5 5 5m0-5-5 5'} />
      </svg>
    </button>
  )
}
