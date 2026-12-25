/** Shared layout and control styles. Values come from design/tokens.json. */
export const container = 'mx-auto w-full max-w-[1200px] px-4 sm:px-6 md:px-10'
export const section = 'py-16 md:py-24'
export const h2 = 'font-display text-balance text-[44px] leading-[1] font-extrabold tracking-[-0.035em] text-text md:text-[72px]'
export const lead = 'mx-auto mt-5 max-w-[40ch] text-balance text-[18px] leading-[1.5] text-text-muted md:text-[21px]'
export const textLink = 'group inline-flex min-h-11 min-w-11 items-center gap-1.5 text-sm font-semibold hover:underline underline-offset-4'
const pill = 'inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-semibold whitespace-nowrap transition-[translate,scale,opacity,background-color] duration-200 motion-safe:hover:-translate-y-0.5 active:scale-[0.97]'
export const pillSolid = `${pill} bg-surface-inverse text-text-inverse hover:opacity-85`
export const pillSoft = `${pill} bg-text/8 text-text hover:bg-text/14`
