import { motion } from 'framer-motion'
import { AppStickers } from './AppStickers'
import { CopyEmail } from './CopyEmail'
import { Marker } from './Marker'
import { profile } from '../data/profile'
import { childFadeUp, spring, staggerChildren } from '../lib/motion'
import { container, lead, pillSoft, pillSolid } from '../lib/ui'
import { Phone } from './Device'
import { TopRatedPlusIcon } from './TopRatedPlusIcon'

const fan = [
  { src: 'cardx-home', alt: 'Cardx home with portfolio value', width: 512, height: 1110, className: 'hidden w-[190px] translate-y-20 -rotate-6 lg:block' },
  { src: 'ggg-summary', alt: 'GGG Delivery gig summary with a route map', width: 560, height: 1106, className: '-mr-[7vw] w-[36vw] max-w-[230px] translate-y-10 -rotate-6 sm:-mr-4' },
  { src: 'musopen-home', alt: 'Practice by Musopen home: weekly practice chart and streak', width: 524, height: 1139, className: 'z-10 w-[52vw] max-w-[280px]' },
  { src: 'musopen-timer', alt: 'Practice by Musopen timer with metronome', width: 524, height: 1139, className: '-ml-[7vw] w-[36vw] max-w-[230px] translate-y-10 rotate-6 sm:-ml-4' },
  { src: 'ggg-gig', alt: 'GGG Delivery stop list', width: 560, height: 1106, className: 'hidden w-[190px] translate-y-20 rotate-6 lg:block' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip pt-24 md:pt-28">
      <motion.div className={`${container} text-center`} variants={staggerChildren} initial="hidden" animate="show">
        <motion.div variants={childFadeUp} className="mb-4">
          <AppStickers />
        </motion.div>
        <motion.p variants={childFadeUp} className="text-balance text-sm font-medium text-text-muted">
          <span aria-hidden className="relative mr-2 inline-flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-[#28c840] opacity-60 motion-safe:animate-ping" />
            <span className="relative h-2 w-2 rounded-full bg-[#28c840]" />
          </span>
          {profile.availability} · {profile.location}
        </motion.p>
        <motion.h1
          variants={childFadeUp}
          className="font-display mx-auto mt-4 max-w-[11ch] text-balance text-[clamp(52px,8vw,104px)] leading-[0.96] lg:max-w-none font-black tracking-[-0.045em] text-text"
        >
          Flutter apps, <Marker delay={0.7}>shipped.</Marker>
        </motion.h1>
        <motion.p variants={childFadeUp} className={`${lead} !mt-4`}>
          I build mobile apps for iOS and Android, new or stalled, all the way to the App Store and
          Play Store.
        </motion.p>
        <motion.div variants={childFadeUp} className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-3">
          <a href={profile.links.email} className={`${pillSolid} max-sm:!px-5`}>
            Email me
          </a>
          <a href="#work" className={`${pillSoft} group gap-2 max-sm:!px-5`}>
            See the work
            <span aria-hidden className="motion-safe:transition-[translate] motion-safe:duration-200 group-hover:translate-y-0.5">↓</span>
          </a>
          <CopyEmail />
        </motion.div>
        <motion.p variants={childFadeUp} className="mt-2 text-sm text-text-muted">
          <a
            href={profile.links.upwork}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 font-medium hover:text-text"
          >
            <TopRatedPlusIcon size={16} className="h-4 w-4" />
            Top Rated Plus on Upwork · 5.0 ★
          </a>
        </motion.p>
      </motion.div>

      {/* The phones run off the bottom edge on purpose. */}
      <div className="mt-4 flex h-[clamp(330px,88vw,500px)] items-start justify-center overflow-hidden pt-4 md:mt-4">
        {fan.map((shot, index) => (
          <motion.div
            key={shot.src}
            className="contents"
            initial="hidden"
            animate="show"
          >
            <motion.span
              variants={{
                hidden: { opacity: 0, translate: '0px 120px' },
                show: { opacity: 1, translate: '0px 0px', transition: { ...spring, delay: 0.15 + Math.abs(index - 2) * 0.09 } },
              }}
              className={shot.className}
            >
              <span className="block motion-safe:transition-[translate,scale] motion-safe:duration-300 motion-safe:hover:-translate-y-3 motion-safe:hover:scale-[1.03]">
                <Phone
                  src={`/images/screens/${shot.src}.webp`}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  priority
                />
              </span>
            </motion.span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
