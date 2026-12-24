import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

const DEMO_HREF = 'mailto:hello@quelogs.com?subject=Book%20a%20demo'

const PIPELINE_COLUMNS = [
  { title: 'New', person: 'Asha Rai', detail: '2-bed home' },
  { title: 'Visit', person: 'Mina Park', detail: 'Friday, 11:00' },
  { title: 'Offer', person: 'Zoe Hart', detail: 'Awaiting reply' },
]

function SproutPreview() {
  return (
    <div
      role="img"
      aria-label="Concept preview of a Sprout property sales pipeline"
      className="rounded-[1.75rem] border border-brand-line bg-brand-surface p-3 shadow-[0_24px_60px_rgba(32,54,50,0.12)] motion-safe:animate-[fade-up_650ms_cubic-bezier(0.22,1,0.36,1)_both] motion-safe:[animation-delay:120ms] sm:p-4"
    >
      <div className="flex items-center justify-between gap-3 px-1 pb-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-product-marketmint" />
          <span className="size-2 rounded-full bg-brand-gold" />
          <span className="size-2 rounded-full bg-product-callback" />
        </div>
        <span className="text-[11px] font-medium text-brand-muted">Sprout concept preview</span>
      </div>

      <div className="rounded-2xl bg-product-sprout-soft p-3 sm:p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-product-sprout">Sprout</p>
            <p className="mt-1 text-lg font-semibold tracking-[-0.03em] text-brand-ink">Sales pipeline</p>
          </div>
          <span className="rounded-full bg-brand-surface px-2.5 py-1 text-[10px] font-medium text-brand-body">
            Sample data
          </span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {PIPELINE_COLUMNS.map(({ title, person, detail }) => (
            <div key={title} className="min-w-0 rounded-xl bg-brand-surface/75 p-2">
              <div className="flex items-center justify-between gap-1">
                <span className="truncate text-[10px] font-semibold text-brand-ink">{title}</span>
                <span className="text-[9px] text-brand-muted">1</span>
              </div>
              <div className="mt-2 rounded-lg bg-brand-surface p-2 shadow-sm shadow-brand-ink/5">
                <span className="grid size-6 place-items-center rounded-full bg-brand-green text-[9px] font-semibold text-white">
                  {person
                    .split(' ')
                    .map(part => part[0])
                    .join('')}
                </span>
                <p className="mt-2 truncate text-[9px] font-semibold text-brand-ink">{person}</p>
                <p className="mt-0.5 truncate text-[8px] text-brand-muted">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="bg-brand-paper">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:py-20">
        <div className="max-w-xl motion-safe:animate-[fade-up_650ms_cubic-bezier(0.22,1,0.36,1)_both]">
          <h1
            id="hero-title"
            className="text-4xl font-semibold leading-[1.03] tracking-[-0.06em] text-brand-ink sm:text-5xl lg:text-6xl"
          >
            Real problems.
            <br />
            Working software.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-brand-body sm:text-lg sm:leading-8">
            Quelogs builds focused products for marketing, job search, and real estate. Each does its job, with nothing
            extra.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={DEMO_HREF}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-green px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus"
            >
              Book a demo
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="#products"
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold text-brand-ink-soft transition-colors hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus"
            >
              Explore our products
              <ArrowDown aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>

        <SproutPreview />
      </div>
    </section>
  )
}
