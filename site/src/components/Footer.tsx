import { profile } from '../data/profile'
import { container, textLink } from '../lib/ui'

export function Footer({ onOpenResume }: { onOpenResume?: () => void }) {
  return (
    <footer className="border-t border-border bg-canvas">
      <div className={`${container} flex flex-col items-center gap-3 py-8 md:flex-row md:justify-between`}>
        <p className="text-center text-sm text-text-muted">
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 text-text">
          {onOpenResume && (
            <button type="button" onClick={onOpenResume} className={textLink}>
              Resume / CV
            </button>
          )}
          {(['github', 'linkedin', 'upwork', 'contra'] as const).map((key) => (
            <a key={key} href={profile.links[key]} target="_blank" rel="noreferrer" className={textLink}>
              {{ github: 'GitHub', linkedin: 'LinkedIn', upwork: 'Upwork', contra: 'Contra' }[key]}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
