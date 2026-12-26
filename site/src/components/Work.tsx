import { cueDisclosure } from '../lib/sound'
import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { caseStudies, gggDelivery, projects } from '../data/profile'
import { demoActionLabel, type DemoClip } from '../lib/demo'
import { reveal } from '../lib/motion'
import { container, h2, pillSoft, pillSolid, textLink } from '../lib/ui'
import { Carousel } from './Carousel'
import { BeforeAfter } from './BeforeAfter'
import { Browser, Phone } from './Device'
import { LoopVideo } from './LoopVideo'
import type { DemoSession } from './DemoModal'

type Open = (session: DemoSession) => void
type Study = (typeof caseStudies)[number]

const study = (id: Study['id']) => caseStudies.find((item) => item.id === id)!

function Showcase({
  id,
  tint,
  kicker,
  title,
  line,
  actions,
  details,
  visual,
}: {
  id: string
  tint: string
  kicker: string
  title: string
  line: string
  actions: ReactNode
  details?: Study
  visual: ReactNode
}) {
  return (
    <li
      id={id}
      className="w-[min(86vw,1000px)] shrink-0 snap-center scroll-mt-44 overflow-hidden rounded-[32px] text-center md:rounded-[44px]"
      style={{ background: `color-mix(in oklab, ${tint} 13%, var(--color-surface-muted))` }}
    >
      <article>
        <header className="px-5 pt-10 md:pt-12">
          <p className="text-[15px] font-semibold text-text-soft">{kicker}</p>
          <h3 className="font-display mt-3 text-balance text-[42px] leading-[1] font-black tracking-[-0.035em] text-text md:text-[60px]">
            {title}
          </h3>
          <p className="mx-auto mt-4 max-w-[38ch] text-balance text-[17px] leading-[1.5] text-text-soft md:text-[21px]">
            {line}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">{actions}</div>
        </header>

        <div className="mt-8">{visual}</div>

        {details ? (
          <details className="group/details border-t border-text/10 bg-surface/60 text-left">
            <summary onClick={cueDisclosure} className="flex min-h-14 cursor-pointer list-none items-center justify-center gap-2 text-[15px] font-semibold text-text [&::-webkit-details-marker]:hidden">
              How it was built
              <span aria-hidden className="text-xl transition-transform duration-200 group-open/details:rotate-45">
                +
              </span>
            </summary>
            <div className="mx-auto max-w-[760px] px-5 pt-2 pb-8 text-center text-[15px] leading-relaxed">
              <p className="text-sm font-semibold text-text-muted">
                {details.role} · {details.period}
              </p>
              <h4 className="font-display mx-auto mt-2 max-w-[24ch] text-balance text-2xl font-extrabold leading-tight text-text md:text-[28px]">
                {details.outcome}
              </h4>
              <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                {details.highlights.map((item) => (
                  <li key={item.label} className="rounded-2xl bg-surface-muted px-4 py-4">
                    <strong className="block font-bold text-text">{item.label}</strong>
                    <p className="mx-auto mt-1 max-w-[32ch] text-balance text-text-soft first-letter:uppercase">{item.text}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm font-medium text-text-muted">{details.stack.join(' · ')}</p>
            </div>
          </details>
        ) : null}
      </article>
    </li>
  )
}

function External({ href, children, solid }: { href: string; children: ReactNode; solid?: boolean }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={solid ? pillSolid : pillSoft}>
      {children}
    </a>
  )
}

function DemoButton({ clips, onClick, solid }: { clips: readonly DemoClip[]; onClick: () => void; solid?: boolean }) {
  return (
    <button type="button" onClick={onClick} className={solid ? pillSolid : pillSoft}>
      {demoActionLabel(clips)}
    </button>
  )
}

function Phones({ shots, width = 560, height = 1106 }: { shots: [string, string][]; width?: number; height?: number }) {
  const layout = [
    '-mr-[3%] w-[32%] max-w-[250px] translate-y-10 sm:mr-0 sm:w-[28%]',
    'z-10 w-[46%] max-w-[290px] shrink-0 sm:w-[36%]',
    '-ml-[3%] w-[32%] max-w-[250px] translate-y-10 sm:ml-0 sm:w-[28%]',
  ]
  return (
    <div className="flex h-[clamp(300px,74vw,420px)] items-start justify-center gap-0 overflow-hidden sm:gap-6">
      {shots.map(([src, alt], i) => (
        <span key={src} className={layout[i]}>
          <Phone src={`/images/screens/${src}.webp`} alt={alt} width={width} height={height} />
        </span>
      ))}
    </div>
  )
}

const tiles = [
  { id: 'hiquran', line: 'Quran reading with prayer times and tafsir.', tint: '#1f9d6b' },
  { id: 'nourdaily', line: 'Articles, video and audio for Muslims.', tint: '#4c7dff' },
  { id: 'pukatflow', line: 'A cash book for fishing boat operators.', tint: '#0f9fb0' },
  { id: 'quot', line: 'Browse, save and share quotes.', tint: '#e8684a' },
  { id: 'otonom-agents-media', line: 'Turns long videos into short clips, built to replace paid clipping tools with my own pipeline. AI agents plug in over MCP.', tint: '#22b8c4' },
] as const

const tileShadow = 'shadow-[0_24px_50px_-20px_rgba(0,0,0,0.4)]'

/** The arrow steps forward when its link is hovered or focused. */
function Nudge() {
  return (
    <span aria-hidden className="inline-block motion-safe:transition-[translate] motion-safe:duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1">
      →
    </span>
  )
}

function Tile({ id, line, tint, onOpenDemo }: (typeof tiles)[number] & { onOpenDemo: Open }) {
  const project = projects.find((item) => item.id === id)!
  const href: string = project.href
  const live: string | null = project.live
  const wide = id === 'otonom-agents-media'

  return (
    <motion.li {...reveal} className={`group/tile min-w-0 ${wide ? 'md:col-span-2' : ''}`}>
      <div
        className={`flex aspect-[4/3] ${wide ? 'md:aspect-[2/1]' : ''} items-center justify-center overflow-hidden rounded-[32px] *:motion-safe:transition-[scale] *:motion-safe:duration-500 motion-safe:group-hover/tile:*:scale-[1.04]`}
        style={{ background: `color-mix(in oklab, ${tint} 16%, var(--color-surface-muted))` }}
      >
        {id === 'nourdaily' ? (
          <LoopVideo name={id} label="Nourdaily web app recording" className={`aspect-[96/55] w-[86%] rounded-2xl ${tileShadow}`} />
        ) : id === 'quot' ? (
          <LoopVideo name={id} label="Quot app preview" className={`aspect-[3/4] h-[90%] rounded-2xl ${tileShadow}`} />
        ) : id === 'pukatflow' ? (
          <span className="mt-6 w-[44%] max-w-[205px] self-start">
            <Phone video={id} alt="PukatFlow profit share calculator with example amounts" />
          </span>
        ) : wide ? (
          <LoopVideo
            name={id}
            label="Otonom Agents Media dashboard running locally with real data"
            buttonAt="bottom-0"
            className={`aspect-[16/10] w-[90%] rounded-xl md:h-[88%] md:w-auto ${tileShadow}`}
          />
        ) : (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            className={`h-auto max-h-[84%] w-[86%] rounded-2xl object-cover ${tileShadow}`}
          />
        )}
      </div>
      <h3 className="font-display mt-5 text-[30px] font-extrabold tracking-[-0.02em] text-text">{project.title}</h3>
      <p className="mt-1 text-[17px] text-text-muted">
        {line}
        {project.stars ? ` ${project.stars}★ on GitHub.` : ''}
      </p>
      <div className="mt-1 flex flex-wrap gap-x-5 text-text">
        {href.startsWith('/') ? (
          <a href={href} className={textLink}>
            Product page <Nudge />
          </a>
        ) : (
          <a href={href} target="_blank" rel="noreferrer" className={textLink}>
            Repo <Nudge />
          </a>
        )}
        {project.demos.length > 0 ? (
          <button
            type="button"
            onClick={() => onOpenDemo({ id: project.id, title: project.title, clips: project.demos })}
            className={textLink}
          >
            {demoActionLabel(project.demos)}
          </button>
        ) : null}
        {wide && !live ? <span className="self-center text-text-muted">Live demo coming soon</span> : null}
        {live ? (
          <a href={live} target="_blank" rel="noreferrer" className={textLink}>
            Live
          </a>
        ) : null}
      </div>
    </motion.li>
  )
}

export function Work({ onOpenDemo }: { onOpenDemo: Open }) {
  const musopen = study('musopen')
  const canvas = study('bonkbytes-canvas')
  const cardx = study('cardx')
  const ggg = study('ggg-delivery')
  const kit = projects.find((item) => item.id === 'solo-dev-ai-kit')!
  const demo = (item: { id: string; title: string; demos: readonly DemoClip[] }) => () =>
    onOpenDemo({ id: item.id, title: item.title, clips: item.demos })

  return (
    <section id="work" className="scroll-mt-24">
      <div className={container}>
        <motion.h2 {...reveal} className={`${h2} mb-6 text-center`}>
          Real apps, in real hands.
        </motion.h2>

      </div>

        <Carousel id="cases" label="Client work" tabs={['Musopen', 'GGG Delivery', 'Canvas', 'Cardx']}>
          <Showcase
            id="case-musopen"
            tint="#3ba7db"
            kicker={`Client · ${musopen.client}`}
            title="Practice by Musopen"
            line="A practice companion for classical musicians. 10K+ downloads on the App Store and Play Store."
            details={musopen}
            actions={
              <>
                <External href="https://apps.apple.com/us/app/practice-by-musopen/id1447342480" solid>
                  App Store
                </External>
                <External href={musopen.liveUrl!}>Play Store</External>
                <DemoButton clips={musopen.demos} onClick={demo(musopen)} />
              </>
            }
            visual={
              <Phones
                width={524}
                height={1139}
                shots={[
                  ['musopen-timer', 'Timer and metronome'],
                  ['musopen-home', 'Home with weekly practice time and streak'],
                  ['musopen-piece', 'Piece details with 12 weeks of practice'],
                ]}
              />
            }
          />
          <Showcase
            id="case-ggg-delivery"
            tint="#ff7a00"
            kicker="Client · GoGetGig"
            title="GGG Delivery"
            line="Gigs, stops and proof of delivery for couriers. Redesigned from an MVP, with offline sync."
            details={ggg}
            actions={
              <>
                <External href="https://apps.apple.com/us/app/ggg-delivery/id6758558237" solid>
                  App Store
                </External>
                <External href="https://play.google.com/store/apps/details?id=com.ggg.offer">Play Store</External>
                <DemoButton clips={gggDelivery.demos} onClick={demo(gggDelivery)} />
                <BeforeAfter />
              </>
            }
            visual={
              <Phones
                shots={[
                  ['ggg-available', 'List of available gigs'],
                  ['ggg-proof', 'Proof of delivery with photos and signature'],
                  ['ggg-gig', 'Stop list for one gig'],
                ]}
              />
            }
          />
          <Showcase
            id="case-bonkbytes-canvas"
            tint="#7c5cff"
            kicker={`Client · ${canvas.client}`}
            title="Workflow canvas"
            line="Design, run and share workflows together, right in the browser."
            details={canvas}
            actions={
              <>
                <DemoButton clips={canvas.demos} onClick={demo(canvas)} solid />
                <a href="#walkthrough" className={pillSoft}>
                  Ask for a walkthrough
                </a>
              </>
            }
            visual={
              <div className="h-[clamp(300px,74vw,420px)] overflow-hidden px-4 pt-4 md:px-16 md:pt-0">
                <Browser src="/images/canvas-workflow.jpg" alt="Workflow canvas with connected nodes" url="Flutter Web studio" />
              </div>
            }
          />
          <Showcase
            id="case-cardx"
            tint="#0e93b8"
            kicker={`Client · ${cardx.client}`}
            title="Cardx"
            line="Catalog sports cards, follow their value and browse the market. Flutter and Go."
            details={cardx}
            actions={
              <>
                <External href={cardx.liveUrl!} solid>
                  Open appcardx.com
                </External>
                <DemoButton clips={cardx.demos} onClick={demo(cardx)} />
              </>
            }
            visual={
              <div className="flex h-[clamp(300px,74vw,420px)] items-start justify-center overflow-hidden px-4">
                <Browser src="/images/screens/cardx-web.webp" alt="Cardx on the web" url="appcardx.com" className="mt-10 w-[78%] max-w-[760px]" />
                <span className="z-10 -ml-[10%] w-[30%] max-w-[240px]">
                  <Phone src="/images/screens/cardx-search.webp" alt="Cardx marketplace search on iOS" width={512} height={1110} />
                </span>
              </div>
            }
          />
        </Carousel>

      <div className={container}>
        <motion.h2 {...reveal} className={`${h2} mt-20 mb-10 text-center md:mt-24`}>
          Side projects.
        </motion.h2>
        <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2">
          {tiles.map((tile) => (
            <Tile key={tile.id} {...tile} onOpenDemo={onOpenDemo} />
          ))}
        </ul>
        <motion.a
          {...reveal}
          href={kit.href}
          target="_blank"
          rel="noreferrer"
          className="group mt-12 flex min-h-20 flex-wrap items-center justify-between gap-3 rounded-[28px] bg-surface-muted px-6 py-5 transition-colors hover:bg-surface-warm"
        >
          <span>
            <span className="font-display block text-[22px] font-extrabold text-text">{kit.title}</span>
            <span className="text-text-muted">My starter kit for building solo with AI.</span>
          </span>
          <span className="text-sm font-semibold text-text">
            Repo <Nudge />
          </span>
        </motion.a>
      </div>
    </section>
  )
}
