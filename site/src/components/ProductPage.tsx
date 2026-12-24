import type { CSSProperties } from 'react'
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
      <header className="mx-auto flex w-full max-w-[1180px] items-center justify-between px-5 py-5 md:px-12">
        <a href="/" className="font-display text-[15px] font-bold tracking-[0.14em] text-text" aria-label="Sahibul NF home">
          SAHIBUL NF
        </a>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="/#contact"
            className="rounded-full bg-surface-inverse px-5 py-2.5 text-sm font-semibold text-text-inverse transition-opacity hover:opacity-85"
          >
            Hire me
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1180px] px-5 pb-16 md:px-12">
        <section className="pb-12 pt-6 md:pb-16 md:pt-12">
          <p
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em]"
            style={{ background: 'var(--pa-chip)', color: 'var(--pa-text)' }}
          >
            <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--pa)' }} />
            {product.eyebrow}
          </p>

          <h1 className="mt-5 font-display text-[48px] font-bold leading-[0.96] tracking-[-0.03em] text-text md:text-[84px]">
            {product.name}
          </h1>

          <p className="mt-6 max-w-[30ch] text-[22px] font-medium leading-[1.28] tracking-[-0.01em] text-text-soft md:max-w-[34ch] md:text-[30px]">
            {product.promise}
          </p>

          <p className="mt-5 max-w-[64ch] text-[17px] leading-[1.65] text-text-muted">{product.intro}</p>

          {product.quote ? (
            <figure className="mt-7 max-w-[62ch] border-l-2 pl-4" style={{ borderColor: 'var(--pa)' }}>
              <blockquote className="text-[17px] font-semibold leading-[1.45] text-text">“{product.quote.text}”</blockquote>
              <figcaption className="mt-1 text-sm text-text-muted">{product.quote.source}</figcaption>
            </figure>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-3">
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
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-surface px-6 text-sm font-semibold text-text transition-colors hover:border-border-strong"
                >
                  {link.label}
                  <ArrowIcon />
                </a>
              ),
            )}
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-medium text-text-muted">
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
            className="overflow-hidden rounded-[24px] border border-border p-2 shadow-lg md:rounded-[32px] md:p-3"
            style={{ background: product.imageBg }}
          >
            <img
              src={product.image}
              alt={product.imageAlt}
              className="block h-auto w-full rounded-[16px] object-cover md:rounded-[22px]"
            />
          </div>
        </section>

        <section className="pt-16 md:pt-24">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--pa-text)' }}>
            What it does
          </p>
          <h2 className="mt-3 max-w-[22ch] font-display text-[32px] font-bold leading-[1.06] tracking-[-0.02em] text-text md:text-[44px]">
            Three things it does well.
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
            {product.features.map((feature, index) => (
              <article key={feature.title} className="rounded-[20px] border border-border bg-surface p-6">
                <span
                  className="font-display text-[13px] font-bold tracking-[0.08em]"
                  style={{ color: 'var(--pa-text)' }}
                >
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-[19px] font-semibold leading-[1.25] tracking-[-0.01em] text-text">{feature.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-text-muted">{feature.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="text-[13px] font-semibold text-text">Built with</span>
            {product.stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-border bg-surface px-3 py-1 text-[12px] font-semibold text-text-soft"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-16 overflow-hidden rounded-[28px] border border-border bg-ink-900 px-6 py-11 text-foam md:mt-24 md:px-14 md:py-14">
          <h2 className="max-w-[20ch] font-display text-[32px] font-bold leading-[1.05] tracking-[-0.02em] md:text-[46px]">
            Need an app like this?
          </h2>
          <p className="mt-4 max-w-[56ch] text-[16px] leading-[1.65] text-foam/70">
            I build Flutter apps for iOS and Android, written-first and async, with clear updates in writing. Usually reply within 24 hours.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="mailto:sahibulnuzulfirdaus13@gmail.com"
              className="inline-flex h-12 items-center rounded-full bg-foam px-6 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
            >
              Email me
            </a>
            <a
              href="https://www.upwork.com/freelancers/sahibuln"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center rounded-full border border-foam/25 px-6 text-sm font-semibold text-foam transition-colors hover:border-foam/60"
            >
              Upwork profile
            </a>
          </div>
        </section>

        <section aria-label="More products" className="mt-14 md:mt-20">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.14em] text-text-muted">More products</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {others.map((other) => (
              <a
                key={other.id}
                href={`/${other.id}/`}
                className="group flex items-center justify-between gap-4 rounded-[18px] border border-border bg-surface px-5 py-4 transition-colors hover:border-border-strong"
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
            <a className="hover:text-text" href="/">Portfolio</a>
            <a className="hover:text-text" href="https://github.com/sahibul-nf" target="_blank" rel="noreferrer">GitHub</a>
            <a className="hover:text-text" href="https://www.linkedin.com/in/sahibul-nf" target="_blank" rel="noreferrer">LinkedIn</a>
          </span>
        </div>
      </footer>
    </div>
  )
}
