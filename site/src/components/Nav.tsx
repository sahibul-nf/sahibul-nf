import { motion, useScroll, useTransform } from 'framer-motion'
import { profile } from '../data/profile'
import { easeOut } from '../lib/motion'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#cases', label: 'Cases' },
  { href: '#notes', label: 'Notes' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function Nav({ onOpenResume }: { onOpenResume: () => void }) {
  const { scrollY } = useScroll()
  const backdrop = useTransform(scrollY, [0, 72], [0, 1])

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: easeOut }}
      className="site-header fixed inset-x-0 top-0 z-50"
    >
      <motion.div
        aria-hidden
        style={{ opacity: backdrop }}
        className="absolute inset-0 border-b border-border bg-canvas/85 backdrop-blur-md"
      />
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 md:px-8">
        <a
          href="#top"
          className="font-display shrink-0 text-sm font-bold tracking-[0.14em] uppercase text-text md:text-base"
        >
          {profile.brand}
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-text-muted transition-colors duration-300 hover:text-text"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onOpenResume}
            className="shrink-0 text-xs font-medium text-text-muted transition-colors hover:text-text sm:text-sm"
          >
            Resume
          </button>
          <ThemeToggle />
          <a
            href="#contact"
            className="shrink-0 rounded-full bg-surface-inverse px-3.5 py-1.5 text-xs font-medium whitespace-nowrap text-text-inverse transition-opacity hover:opacity-85 sm:px-4 sm:py-2 sm:text-sm"
          >
            Hire me
          </a>
        </div>
      </div>
    </motion.header>
  )
}
