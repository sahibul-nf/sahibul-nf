const apps = [
  { name: 'Practice by Musopen', src: '/images/apps/musopen.png', href: '#case-musopen', tilt: '-rotate-6' },
  { name: 'GGG Delivery', src: '/images/apps/ggg-delivery.png', href: '#case-ggg-delivery', tilt: 'rotate-3' },
  { name: 'Nourdaily', src: '/images/apps/nourdaily.svg', href: '/nourdaily/', tilt: '-rotate-3' },
  { name: 'PukatFlow', src: '/images/apps/pukatflow.png', href: '/pukatflow/', tilt: 'rotate-6' },
]

/** The apps themselves, as stickers. Each one is a shortcut to its project. */
export function AppStickers() {
  return (
    <ul className="flex list-none justify-center gap-2.5">
      {apps.map((app) => (
        <li key={app.name}>
          <a
            href={app.href}
            aria-label={app.name}
            title={app.name}
            className={`block ${app.tilt} rounded-[18px] motion-safe:transition-[rotate,translate,scale] motion-safe:duration-300 hover:-translate-y-1 hover:scale-110 hover:rotate-0 active:scale-95`}
          >
            <img src={app.src} alt="" width={54} height={54} className="sticker h-[54px] w-[54px] rounded-[18px] bg-white object-cover" />
          </a>
        </li>
      ))}
    </ul>
  )
}
