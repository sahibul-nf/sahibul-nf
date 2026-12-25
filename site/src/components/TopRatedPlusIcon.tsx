type TopRatedPlusIconProps = {
  className?: string
  size?: number
}

/** Official-style Upwork Top Rated Plus hexagon badge */
export function TopRatedPlusIcon({ className = '', size = 14 }: TopRatedPlusIconProps) {
  return (
    <img
      src="/images/top-rated-plus.png"
      alt=""
      className={`shrink-0 [clip-path:polygon(50%_0,93%_25%,93%_75%,50%_100%,7%_75%,7%_25%)] ${className}`}
      width={size}
      height={size}
      aria-hidden
    />
  )
}
