import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { spring } from '../lib/motion'
import { SoundToggle } from './SoundToggle'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#notes', label: 'Clients' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function Nav({ onOpenResume }: { onOpenResume: () => void }) {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      toggleRef.current?.focus()
      setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const item = 'inline-flex min-h-11 items-center rounded-full px-3.5 text-[15px] font-medium text-text-muted transition-colors hover:bg-text/6 hover:text-text'

  return (
    <header className="site-header pointer-events-none fixed inset-x-0 top-3 z-50 flex flex-col items-center px-3">
      {open ? (
        // Catches outside taps so they only close the menu.
        <div aria-hidden onClick={() => setOpen(false)} className="pointer-events-auto fixed inset-0 lg:hidden" />
      ) : null}

      <div className="pointer-events-auto relative flex w-full max-w-[880px] items-center justify-between gap-2 rounded-full border border-border bg-surface/80 p-1.5 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl backdrop-saturate-150">
        <a href="#top" className="font-display inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-full pr-2 text-[16px] font-extrabold text-text">
          <img src="/images/avatar.png" alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
          {profile.brand}
        </a>

        <nav aria-label="Main" className="hidden items-center lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className={item}>
              {link.label}
            </a>
          ))}
          <button type="button" onClick={onOpenResume} className={item}>
            Resume
          </button>
        </nav>

        <div className="flex items-center gap-1.5">
          <SoundToggle />
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden h-11 items-center rounded-full bg-surface-inverse px-5 text-[15px] font-semibold whitespace-nowrap text-text-inverse transition-opacity hover:opacity-85 sm:inline-flex"
          >
            Hire me
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-text/8 text-text lg:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 9h16M4 15h16'} />
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <motion.nav
          id="mobile-menu"
          aria-label="Mobile"
          initial={{ opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={spring}
          className="pointer-events-auto relative mt-2 flex max-h-[calc(100svh-5.5rem)] w-full max-w-[880px] flex-col overflow-y-auto rounded-[28px] border border-border bg-surface p-3 shadow-xl lg:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-display flex min-h-12 shrink-0 items-center rounded-2xl px-3 text-[22px] font-extrabold text-text"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              // the dialog returns focus to whatever had it when it opened
              toggleRef.current?.focus()
              setOpen(false)
              onOpenResume()
            }}
            className="font-display flex min-h-12 shrink-0 items-center rounded-2xl px-3 text-[22px] font-extrabold text-text-muted"
          >
            Resume / CV
          </button>
        </motion.nav>
      ) : null}
    </header>
  )
}
