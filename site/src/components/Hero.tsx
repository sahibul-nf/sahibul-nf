import { motion } from 'framer-motion'
import { profile, projects } from '../data/profile'
import { demoActionLabel } from '../lib/demo'
import { childFadeUp, staggerChildren } from '../lib/motion'
import type { DemoSession } from './DemoModal'
import { TopRatedPlusIcon } from './TopRatedPlusIcon'

const flagship = projects.find((project) => project.id === 'musopen')!

export function Hero({ onOpenDemo }: { onOpenDemo: (session: DemoSession) => void }) {
  return (
    <section id="top" className="relative overflow-x-clip pt-28 pb-6 md:pt-40 md:pb-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(70%_100%_at_15%_0%,color-mix(in_oklab,var(--color-accent)_14%,transparent),transparent_70%)]"
      />

      <motion.div
        className="relative mx-auto max-w-6xl px-5 md:px-8"
        variants={staggerChildren}
        initial="hidden"
        animate="show"
      >
        <motion.p variants={childFadeUp} className="text-sm font-semibold text-accent-text">
          {profile.name} · {profile.location}
        </motion.p>

        <motion.h1
          variants={childFadeUp}
          className="font-display mt-4 max-w-[17ch] text-balance text-[clamp(2.5rem,7vw,5rem)] leading-[1] font-extrabold tracking-[-0.035em] text-text"
        >
          Flutter mobile apps for iOS and Android
        </motion.h1>

        <motion.p
          variants={childFadeUp}
          className="mt-6 max-w-2xl text-xl leading-snug text-text-soft md:text-2xl"
        >
          Built new, finished when stalled, and shipped to the App Store and Play Store. Written-first
          and async, no calls needed.
        </motion.p>

        <motion.div variants={childFadeUp} className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex h-12 items-center rounded-full bg-accent-text px-6 text-sm font-semibold text-canvas transition-opacity hover:opacity-90"
          >
            View selected work
          </a>
          <a
            href={profile.links.email}
            className="inline-flex h-12 items-center rounded-full border border-border-strong px-6 text-sm font-semibold text-text transition-colors hover:border-text"
          >
            Email me
          </a>
        </motion.div>

        <motion.ul
          variants={childFadeUp}
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-text-muted"
        >
          <li>
            <a
              href={profile.links.upwork}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-text hover:underline"
            >
              <TopRatedPlusIcon size={16} className="h-4 w-4" />
              Top Rated Plus on Upwork
            </a>
          </li>
          <li>5.0 ★ · 100% Job Success</li>
          <li>{profile.availability}</li>
        </motion.ul>

        {/* Flagship product */}
        <motion.figure variants={childFadeUp} className="mt-14 md:mt-20">
          <button
            type="button"
            onClick={() =>
              onOpenDemo({ id: flagship.id, title: flagship.title, clips: flagship.demos })
            }
            aria-label={`${flagship.title}, ${demoActionLabel(flagship.demos)}`}
            className="group block w-full overflow-hidden rounded-[20px] border border-border bg-white md:rounded-[32px]"
          >
            <img
              src={flagship.image}
              alt="Musopen Practice screens: practice level, weekly stats, session timer and community feed"
              width={679}
              height={345}
              className="mx-auto block w-full max-w-4xl py-3 transition-transform duration-700 ease-out group-hover:scale-[1.02] md:py-8"
            />
          </button>
          <figcaption className="mt-5 grid gap-4 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <h2 className="font-display text-2xl font-bold tracking-tight text-text">
                {flagship.title}
              </h2>
              <p className="mt-1 text-sm text-text-muted">{flagship.year}</p>
            </div>
            <div className="md:col-span-8">
              <p className="max-w-[62ch] text-base leading-relaxed text-text-muted">
                {flagship.blurb}
              </p>
              <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold">
                <a href="#case-musopen" className="text-accent-text hover:underline">
                  Case study →
                </a>
                <a
                  href={flagship.live!}
                  target="_blank"
                  rel="noreferrer"
                  className="text-text-muted hover:text-text"
                >
                  Play Store
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onOpenDemo({ id: flagship.id, title: flagship.title, clips: flagship.demos })
                  }
                  className="text-text-muted hover:text-text"
                >
                  {demoActionLabel(flagship.demos)}
                </button>
              </div>
            </div>
          </figcaption>
        </motion.figure>
      </motion.div>
    </section>
  )
}
