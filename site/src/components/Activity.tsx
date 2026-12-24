import { useState } from 'react'
import { profile } from '../data/profile'
import {
  buildHeatmapMonthLabels,
  formatContributionTooltip,
  formatStat,
  liveMetrics,
  normalizeHeatmap,
  type HeatmapCell,
} from '../data/live-metrics'
import { Tooltip } from './Tooltip'

const heatmapLevels = [
  'bg-text/8',
  'bg-accent/30',
  'bg-accent/50',
  'bg-accent/75',
  'bg-accent',
] as const

const currentYear = new Date().getFullYear()

function ContributionHeatmap() {
  const weeks = normalizeHeatmap(liveMetrics.github.heatmap)
  const monthLabels = buildHeatmapMonthLabels(weeks)
  const [hovered, setHovered] = useState<HeatmapCell | null>(null)

  if (weeks.length === 0) {
    return (
      <div className="mt-3 rounded-xl border border-border bg-surface p-2.5">
        <p className="text-[11px] font-medium text-text-muted">Contribution heatmap</p>
        <p className="mt-1 text-[11px] text-text-muted">No contribution data yet</p>
      </div>
    )
  }

  return (
    <div className="mt-3 overflow-visible rounded-xl border border-border bg-surface p-2.5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-medium text-text-muted">Contribution heatmap</p>
        <p className="text-[11px] text-text-muted">{currentYear} YTD</p>
      </div>

      <div className="mt-1 overflow-x-auto overflow-y-hidden pb-0.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="inline-flex min-w-0 flex-col gap-0.5">
          <div className="flex h-3 gap-px">
            {monthLabels.map((month, idx) => (
              <div key={`month-${idx}`} className="relative w-1.5 shrink-0">
                {month.show ? (
                  <span className="absolute left-0 top-0 whitespace-nowrap text-[8px] leading-none text-text-muted">
                    {month.label}
                  </span>
                ) : null}
              </div>
            ))}
          </div>

          <div className="flex gap-px">
            {weeks.map((week, wIdx) => (
              <div key={`week-${wIdx}`} className="flex flex-col gap-px">
                {week.map((cell, dIdx) => {
                  const level = Math.min(cell.level, 4)
                  const tip = formatContributionTooltip(cell.date, cell.count)
                  const isActive = hovered?.date === cell.date
                  const tooltipSide: 'top' | 'bottom' = dIdx < 3 ? 'bottom' : 'top'
                  const tooltipAlign: 'center' | 'start' | 'end' =
                    wIdx < 3 ? 'start' : wIdx >= weeks.length - 3 ? 'end' : 'center'

                  return (
                    <Tooltip
                      key={cell.date || `cell-${wIdx}-${dIdx}`}
                      content={tip}
                      side={tooltipSide}
                      align={tooltipAlign}
                    >
                      <button
                        type="button"
                        className="group/cell relative inline-flex h-1.5 w-1.5 shrink-0 items-center justify-center border-0 bg-transparent p-0 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus before:absolute before:-inset-2 before:content-['']"
                        aria-label={tip}
                        onMouseEnter={() => setHovered(cell)}
                        onMouseLeave={() => setHovered(null)}
                        onFocus={() => setHovered(cell)}
                        onBlur={() => setHovered(null)}
                      >
                        <span
                          aria-hidden="true"
                          className={`block h-full w-full rounded-[1px] transition-shadow group-hover/cell:ring-1 group-hover/cell:ring-accent ${heatmapLevels[level]} ${isActive ? 'ring-1 ring-accent' : ''}`}
                        />
                      </button>
                    </Tooltip>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-1.5 min-h-[1.1rem] text-[11px] text-text-muted" aria-live="polite">
        {hovered
          ? formatContributionTooltip(hovered.date, hovered.count)
          : 'Hover a square for contribution details'}
      </p>
    </div>
  )
}

export function Activity() {
  const { github, wakatime, languages, aiAssistedPercent } = liveMetrics
  const stats = [
    { value: `${formatStat(github.contributionsYtd)}+`, label: `Contributions in ${currentYear}` },
    { value: `${github.hiQuranStars}★`, label: 'hiQuran stars' },
    { value: `${github.publicRepos}`, label: 'Public repos' },
    { value: wakatime.totalLabel, label: 'Wakatime tracked' },
    { value: aiAssistedPercent != null ? `${aiAssistedPercent}%` : '—', label: 'AI-assisted, last 12 months' },
  ]

  return (
    <div className="min-w-0">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold tracking-[0.16em] text-accent-text uppercase">Activity</p>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-medium text-accent-text hover:underline"
        >
          GitHub ↗
        </a>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse">
            <dt className="text-xs text-text-muted">{stat.label}</dt>
            <dd className="font-display text-xl font-bold text-text">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <ContributionHeatmap />

      <p className="mt-3 text-sm text-text-muted">
        Top languages, last 12 months:{' '}
        {languages.map((lang) => `${lang.name} ${lang.percent}%`).join(' · ')}
      </p>
    </div>
  )
}
