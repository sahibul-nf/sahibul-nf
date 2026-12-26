import type { CSSProperties } from 'react'
import { SoundToggle } from './SoundToggle'
import { ThemeToggle } from './ThemeToggle'
import { productOrder, products, type Product } from '../data/products'

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M3 11L11 3M11 3H5M11 3V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ProductPage({ product }: { product: Product }) {
  const style = {
    '--pa': product.accent,
    '--pa-strong': product.accentStrong,
    '--pa-surface': product.surface,
    '--pa-text': `light-dark(${product.accentStrong}, color-mix(in oklab, ${product.accent} 75%, white))`,
    '--pa-chip': `light-dark(${product.surface}, color-mix(in oklab, ${product.accent} 16%, transparent))`,
  } as CSSProperties

  const others = productOrder.filter((id) => id !== product.id).map((id) => products[id])

  return (
    <div style={style} className="min-h-screen bg-canvas font-body text-text antialiased">
      <header className="sticky top-3 z-40 px-3 pt-3">
        <div className="mx-auto flex w-full max-w-[880px] items-center justify-between gap-2 rounded-full border border-border bg-surface/80 p-1.5 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl">
          <a href="/" className="font-display inline-flex min-h-11 items-center gap-2.5 rounded-full pr-2 text-[16px] font-extrabold text-text" aria-label="Sahibul NF home">
            <img src="/images/avatar.png" alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
            Sahibul NF
          </a>
          <div className="flex items-center gap-1.5">
            <SoundToggle />
            <ThemeToggle />
            <a href="/#contact" className="inline-flex h-11 items-center rounded-full bg-surface-inverse px-5 text-[15px] font-semibold text-text-inverse transition-opacity hover:opacity-85">
              Hire me
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1180px] px-5 pb-16 md:px-12">
        <section className="pb-12 pt-14 text-center md:pb-16 md:pt-24">
          <p
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-semibold"
            style={{ background: 'var(--pa-chip)', color: 'var(--pa-text)' }}
          >
            <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--pa)' }} />
            {product.eyebrow}
          </p>

          <h1 className="font-display mt-5 text-[clamp(56px,11vw,128px)] leading-[0.95] font-black tracking-[-0.045em] text-text">
            {product.name}
          </h1>

          <p className="mx-auto mt-6 max-w-[34ch] text-balance text-[21px] font-medium leading-[1.3] text-text-soft md:text-[28px]">
            {product.promise}
          </p>

          <p className="mx-auto mt-5 max-w-[62ch] text-[17px] leading-[1.65] text-text-muted">{product.intro}</p>

          {product.quote ? (
            <figure className="mx-auto mt-7 max-w-[62ch]">
              <blockquote className="text-[17px] font-semibold leading-[1.45] text-text">“{product.quote.text}”</blockquote>
              <figcaption className="mt-1 text-sm text-text-muted">{product.quote.source}</figcaption>
            </figure>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {product.links.map((link) =>
              link.primary ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
                  style={{ background: 'var(--pa-strong)' }}
                >
                  {link.label}
                  <ArrowIcon />
                </a>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-text/8 px-6 text-sm font-semibold text-text transition-colors hover:bg-text/14"
                >
                  {link.label}
                  <ArrowIcon />
                </a>
              ),
            )}
          </div>

          <ul className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] font-medium text-text-muted">
            {product.proofs.map((proof) => (
              <li key={proof} className="flex items-center gap-2">
                <span aria-hidden className="h-1 w-1 rounded-full" style={{ background: 'var(--pa-text)' }} />
                {proof}
              </li>
            ))}
          </ul>
        </section>

        <section aria-label={`${product.name} preview`}>
          <div
            className="rounded-[32px] p-4 md:rounded-[44px] md:p-14"
            style={{ background: 'color-mix(in oklab, var(--pa) 14%, var(--color-surface-muted))' }}
          >
            <img
              src={product.image}
              alt={product.imageAlt}
              className="block h-auto w-full rounded-2xl shadow-[0_30px_60px_-24px_rgba(0,0,0,0.45)]"
            />
          </div>
        </section>

        <section className="pt-16 md:pt-24">
          <h2 className="font-display text-center text-[40px] leading-[1.02] font-extrabold tracking-[-0.035em] text-text md:text-[60px]">
            Three things it does well.
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
            {product.features.map((feature) => (
              <article key={feature.title} className="rounded-[28px] bg-surface-muted p-7">
                <h3 className="font-display text-[22px] leading-[1.2] font-extrabold text-text">{feature.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-text-muted">{feature.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            <span className="text-[13px] font-semibold text-text">Built with</span>
            {product.stack.map((item) => (
              <span
                key={item}
                className="rounded-full bg-surface-muted px-4 py-2 text-[13px] font-semibold text-text-soft"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-[32px] bg-surface-muted px-6 py-14 text-center md:mt-28 md:rounded-[44px] md:py-20">
          <h2 className="font-display text-[40px] leading-[1.02] font-extrabold tracking-[-0.035em] text-text md:text-[60px]">
            {product.cta?.title ?? 'Need an app like this?'}
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-[17px] leading-[1.6] text-text-muted">
            {product.cta?.text ??
              'I build Flutter apps for iOS and Android, written-first and async, with clear updates in writing. Usually reply within 24 hours.'}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="mailto:sahibulnuzulfirdaus13@gmail.com"
              className="inline-flex h-12 items-center rounded-full bg-surface-inverse px-6 text-sm font-semibold text-text-inverse transition-opacity hover:opacity-85"
            >
              Email me
            </a>
            <a
              href="https://www.upwork.com/freelancers/sahibuln"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center rounded-full bg-text/8 px-6 text-sm font-semibold text-text transition-colors hover:bg-text/14"
            >
              Upwork profile
            </a>
          </div>
        </section>

        <section aria-label="More products" className="mt-14 md:mt-20">
          <h2 className="font-display text-[24px] font-extrabold text-text">More products</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {others.map((other) => (
              <a
                key={other.id}
                href={`/${other.id}/`}
                className="group flex items-center justify-between gap-4 rounded-[24px] bg-surface-muted px-6 py-5 transition-colors hover:bg-surface-warm"
              >
                <span>
                  <span className="block text-[17px] font-semibold tracking-[-0.01em] text-text">{other.name}</span>
                  <span className="mt-0.5 block text-[13px] text-text-muted">{other.eyebrow}</span>
                </span>
                <span
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform group-hover:translate-x-0.5"
                  style={{ background: 'var(--pa-chip)', color: 'var(--pa-text)' }}
                >
                  <ArrowIcon />
                </span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-between gap-3 px-5 py-6 text-[13px] text-text-muted md:px-12">
          <span>© {new Date().getFullYear()} Sahibul Nuzul Firdaus · Aceh, Indonesia</span>
          <span className="flex gap-5">
            <a className="inline-flex min-h-11 items-center hover:text-text" href="/">Portfolio</a>
            <a className="inline-flex min-h-11 items-center hover:text-text" href="https://github.com/sahibul-nf" target="_blank" rel="noreferrer">GitHub</a>
            <a className="inline-flex min-h-11 items-center hover:text-text" href="https://www.linkedin.com/in/sahibul-nf" target="_blank" rel="noreferrer">LinkedIn</a>
          </span>
        </div>
      </footer>
    </div>
  )
}
