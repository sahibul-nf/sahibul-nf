import { profile } from '../data/profile'

export function Footer({ onOpenResume }: { onOpenResume?: () => void }) {
  return (
    <footer className="border-t border-border bg-canvas">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="font-display text-sm font-bold tracking-[0.14em] uppercase text-text">
          {profile.brand}
        </p>
        <p className="text-sm text-text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with intention in {profile.location}.
        </p>
        <div className="flex flex-wrap items-center gap-5 text-sm text-text-muted">
          {onOpenResume && (
            <button
              type="button"
              onClick={onOpenResume}
              className="font-medium text-accent-text hover:text-text transition-colors"
            >
              Resume / CV
            </button>
          )}
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="hover:text-text">
            GitHub
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-text">
            LinkedIn
          </a>
          <a href={profile.links.upwork} target="_blank" rel="noreferrer" className="hover:text-text">
            Upwork
          </a>
        </div>
      </div>
    </footer>
  )
}
