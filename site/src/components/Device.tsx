import type { ReactNode } from 'react'
import { LoopVideo } from './LoopVideo'

/** Device frames for real product screenshots. Inner screen matches each asset's natural aspect ratio so nothing gets letterboxed or clipped. */
export function Phone({
  src,
  alt,
  className = '',
  priority = false,
  width = 560,
  height = 1106,
  video,
  overlay,
}: {
  src?: string
  video?: string
  overlay?: ReactNode
  alt: string
  className?: string
  priority?: boolean
  width?: number
  height?: number
}) {
  return (
    <span
      className={`block shrink-0 rounded-[13.5%/6.4%] bg-[#111] p-[0.4rem] shadow-[0_28px_58px_-18px_rgba(0,0,0,0.38)] ring-1 ring-black/10 dark:ring-white/15 max-sm:p-[0.28rem] ${className}`}
    >
      <span className="relative block overflow-hidden rounded-[11%/5.2%] bg-surface ring-1 ring-inset ring-black/5">
        {video ? (
          <LoopVideo name={video} label={alt} className="aspect-[603/1311]" buttonAt="top-[7%]" />
        ) : (
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="block h-auto w-full"
          />
        )}
        {overlay}
      </span>
    </span>
  )
}

export function Browser({
  src,
  alt,
  url,
  className = '',
}: {
  src: string
  alt: string
  url: string
  className?: string
}) {
  return (
    <span className={`block overflow-hidden rounded-2xl border border-black/10 bg-[#fff] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.35)] ${className}`}>
      <span aria-hidden className="flex items-center gap-1.5 bg-[#ececec] px-3.5 py-2.5">
        <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="mx-auto pr-10 text-[11px] font-medium text-[#555]">{url}</span>
      </span>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="block h-auto w-full" />
    </span>
  )
}
