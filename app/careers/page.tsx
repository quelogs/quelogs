import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight, BriefcaseBusiness, Code2, Megaphone, Palette } from 'lucide-react'
import SiteLayout from '@/components/partial/SiteLayout'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Careers',
  description:
    'Learn about careers at Quelogs. The roles shown are examples only; there are no active job openings right now.',
  path: '/careers',
})

const SAMPLE_ROLES = [
  {
    title: 'Product Designer',
    team: 'Product',
    summary: 'Shape clear, thoughtful experiences for people doing everyday work.',
    focus: ['Product thinking', 'Interaction design', 'Prototyping'],
    icon: Palette,
  },
  {
    title: 'Full-stack Engineer',
    team: 'Engineering',
    summary: 'Build reliable product features from the interface down to the data layer.',
    focus: ['TypeScript', 'Product engineering', 'Quality'],
    icon: Code2,
  },
  {
    title: 'Product Marketing Associate',
    team: 'Marketing',
    summary: 'Help explain useful products with clear stories, campaigns, and customer insight.',
    focus: ['Campaigns', 'Writing', 'Customer research'],
    icon: Megaphone,
  },
]

export default function CareersPage() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-brand-night text-white">
        <div
          aria-hidden="true"
          className="absolute -right-32 -top-40 size-[26rem] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-24 size-[18rem] rounded-full border border-brand-green-contrast/20"
        />
        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
          <nav aria-label="Breadcrumb" className="text-sm text-white/55">
            <Link
              className="rounded-sm transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-brand-focus"
              href="/"
            >
              Home
            </Link>
            <span aria-hidden="true" className="px-2">
              /
            </span>
            <span aria-current="page" className="font-medium text-white/85">
              Careers
            </span>
          </nav>

          <div className="mt-12 max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-green-contrast/20 bg-white/5 px-3 py-1.5 text-xs font-semibold tracking-[0.12em] text-brand-green-contrast">
              <BriefcaseBusiness aria-hidden="true" className="size-3.5" />
              CAREERS AT QUELOGS
            </p>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-6xl">
              Build tools that make real work simpler.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              We’re interested in people who care about solving real problems with thoughtful software, clear
              communication, and a bias toward keeping things useful.
            </p>
            <Link
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-surface px-5 py-3 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-green-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-focus"
              href="#sample-roles"
            >
              Explore example roles
              <ArrowDownRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="sample-roles-title" className="bg-brand-paper py-14 sm:py-20" id="sample-roles">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <aside className="flex items-start gap-3 rounded-2xl border border-brand-gold/25 bg-brand-gold-soft p-4 sm:p-5">
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-brand-surface/70 text-brand-gold">
              <BriefcaseBusiness aria-hidden="true" className="size-4" />
            </span>
            <p className="text-sm leading-6 text-brand-ink-soft">
              Example roles only. Quelogs has no active job openings right now.
            </p>
          </aside>

          <div className="mt-11 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-brand-accent">The kind of work we value</p>
              <h2
                className="mt-2 text-3xl font-semibold tracking-[-0.045em] text-brand-ink sm:text-4xl"
                id="sample-roles-title"
              >
                Example roles
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-brand-body">
              A glimpse of the skills and perspectives that could help us build focused products.
            </p>
          </div>

          <div className="mt-7 grid gap-4 lg:grid-cols-3">
            {SAMPLE_ROLES.map(({ title, team, summary, focus, icon: Icon }) => (
              <article
                className="flex h-full flex-col rounded-3xl border border-brand-line bg-brand-surface p-5 shadow-[0_8px_24px_rgba(32,54,50,0.05)] sm:p-6"
                key={title}
              >
                <div className="flex items-start">
                  <span className="grid size-11 place-items-center rounded-2xl bg-brand-green-soft text-brand-accent">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                </div>

                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-muted">{team}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-brand-ink">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-brand-body">{summary}</p>

                <ul aria-label={`${title} focus areas`} className="mt-5 flex flex-wrap gap-2">
                  {focus.map(item => (
                    <li className="rounded-md bg-brand-wash px-2 py-1 text-[11px] text-brand-body" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-5 rounded-3xl bg-brand-green-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-xl font-semibold tracking-[-0.03em] text-brand-ink">Interested in future roles?</h2>
              <p className="mt-2 text-sm leading-6 text-brand-body">
                Tell us what kind of work interests you and include a résumé if you have one.
              </p>
            </div>
            <div>
              <Link
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-green px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus"
                href="mailto:hello@quelogs.com?subject=Future%20career%20interest"
              >
                Introduce yourself
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
