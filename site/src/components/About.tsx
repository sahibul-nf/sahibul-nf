import { motion } from 'framer-motion'
import { coreStack, profile } from '../data/profile'
import { reveal } from '../lib/motion'
import { container, h2, lead, pillSoft, section } from '../lib/ui'

export function About({ onOpenResume }: { onOpenResume?: () => void }) {
  return (
    <section id="about" className={`${section} scroll-mt-24`}>
      <motion.div {...reveal} className={`${container} text-center`}>
        <img
          src="/images/avatar.png"
          alt={profile.name}
          width={176}
          height={176}
          loading="lazy"
          className="mx-auto h-36 w-36 rounded-full object-cover md:h-44 md:w-44"
        />
        <h2 className={`${h2} mt-8`}>Hi, I’m Sahibul.</h2>
        <p className={lead}>
          I help founders and product teams ship Flutter apps end to end, from widgets to Go APIs. I use
          Cursor, Claude and Codex to move faster, then tests to keep the code maintainable.
        </p>
        <ul className="mx-auto mt-8 flex max-w-[640px] flex-wrap justify-center gap-2">
          {coreStack.map((item) => (
            <li key={item} className="rounded-full bg-surface-muted px-4 py-2 text-[15px] font-semibold text-text">
              {item}
            </li>
          ))}
        </ul>
        {onOpenResume ? (
          <button type="button" onClick={onOpenResume} className={`${pillSoft} mt-8`}>
            Resume / CV
          </button>
        ) : null}
      </motion.div>
    </section>
  )
}
