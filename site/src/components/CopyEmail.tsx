import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { cue } from '../lib/sound'
import { pillSoft } from '../lib/ui'

const address = profile.links.email.replace('mailto:', '').split('?')[0]

export function CopyEmail() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copied])

  return (
    <button
      type="button"
      onClick={() => navigator.clipboard?.writeText(address).then(() => {
        setCopied(true)
        cue('success')
      }, () => {})}
      aria-label="Copy email address"
      className={`${pillSoft} relative w-12 !px-0`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={copied ? 'M5 12.5l4.5 4.5L19 7.5' : 'M9 9h10v11H9zM15 9V4H5v11h4'} />
      </svg>
      <span
        role="status"
        className={`pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-full bg-surface-inverse px-3 py-1 text-xs font-semibold text-text-inverse transition-opacity duration-200 ${copied ? 'opacity-100' : 'opacity-0'}`}
      >
        {copied ? 'Copied' : ''}
      </span>
    </button>
  )
}
