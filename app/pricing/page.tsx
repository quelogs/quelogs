import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check, CircleHelp, Megaphone } from 'lucide-react'
import SiteLayout from '@/components/partial/SiteLayout'
import ScrollReveal from '@/components/partial/ScrollReveal'
import { CALLBACK_PRODUCT_URL } from '@/lib/products'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Marketing & Job Search Software Pricing',
  description:
    'Compare MarketMint small business marketing tools and Callback, a live job application tracker. Ask Quelogs about product availability and pricing.',
  path: '/pricing',
})

const PRODUCT_OPTIONS = [
  {
    name: 'MarketMint',
    category: 'Marketing',
    summary: 'Campaign drafts for the posts, emails, and ads your business needs.',
    status: 'Coming soon',
    priceLabel: 'Pricing not published',
    priceNote: 'Details will be shared as the product becomes available.',
    features: ['Posts for social channels', 'Email campaign drafts', 'Search ad drafts'],
    href: '/contact?product=marketmint&topic=book-a-demo',
    action: 'Request a demo',
    external: false,
    icon: Megaphone,
    tone: 'marketmint' as const,
    featured: false,
  },
  {
    name: 'Callback',
    category: 'Job search',
    summary: 'Keep applications and next steps together while you focus on the right opportunity.',
    status: 'Live',
    priceLabel: 'Talk to our team',
    priceNote: 'Ask our team about current pricing.',
    features: ['Applications in one place', 'Next steps together', 'Keep focus on your job search'],
    href: CALLBACK_PRODUCT_URL,
    action: 'Open Callback',
    external: true,
    icon: BriefcaseBusiness,
    tone: 'callback' as const,
    featured: true,
  },
]

const PRODUCT_TONES = {
  marketmint: {
    icon: 'bg-product-marketmint-soft text-product-marketmint',
    featured: 'border-product-marketmint/40 ring-2 ring-product-marketmint/10',
    panel: 'bg-product-marketmint-soft',
    accent: 'text-product-marketmint',
    button:
      'border-product-marketmint/30 text-product-marketmint hover:border-product-marketmint hover:bg-product-marketmint-soft',
  },
  callback: {
    icon: 'bg-brand-green text-white',
    featured: 'border-product-callback ring-2 ring-product-callback/10',
    panel: 'bg-product-callback-soft',
    accent: 'text-product-callback',
    button: 'bg-brand-green text-white hover:bg-brand-green-dark',
  },
} as const

const PRICING_STEPS = [
  {
    number: '01',
    title: 'Choose the job',
    description: 'Tell us which product and workflow you’re interested in.',
  },
  {
    number: '02',
    title: 'See if it fits',
    description: 'We’ll walk through the product and answer your questions.',
  },
  {
    number: '03',
    title: 'Get clear pricing',
    description: 'We’ll share the relevant pricing details before you decide.',
  },
]

const PRICING_FAQS = [
  {
    question: 'Why aren’t there prices on this page?',
    answer:
      'There are no public rates listed yet. We’d rather share accurate, product-specific details than post placeholder numbers.',
  },
  {
    question: 'Can I see a product before deciding?',
    answer: 'Callback is live. MarketMint is coming soon; request a demo and we’ll follow up about availability.',
  },
  {
    question: 'How do I ask about pricing?',
    answer:
      'Open Callback from its product card, request a demo for MarketMint, or select Pricing in the contact form. We’ll follow up with current availability and pricing information.',
  },
]

export default function PricingPage() {
  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden bg-brand-night text-white">
        <div
          aria-hidden="true"
          className="absolute -right-36 -top-40 -z-10 size-136 rounded-full border border-brand-green-contrast/15"
        />
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-20 -z-10 size-88 rounded-full border border-brand-gold-soft/15"
        />
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-6xl">
              Clear about what’s available. Honest about what’s not.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              Each Quelogs product solves a different job. Public prices aren’t posted yet, so we’ll share accurate,
              product-specific details instead of placeholder numbers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-surface px-5 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-green-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-focus"
                href="#product-pricing"
              >
                Explore products
                <ArrowDown aria-hidden="true" className="size-4" />
              </Link>
              <Link
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-focus"
                href="/contact?topic=pricing"
              >
                Talk to our team
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>

          <aside className="rounded-3xl border border-white/10 bg-white/6 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.18)] backdrop-blur sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-brand-gold-contrast">No placeholder rates</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-white">Pricing, with context.</h2>
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-green-contrast/10 text-brand-green-contrast">
                <CircleHelp aria-hidden="true" className="size-5" />
              </span>
            </div>
            <p className="mt-3 text-sm leading-6 text-white/70">
              Get the current product details and ask about pricing before you make a decision.
            </p>
            <div className="mt-6 grid gap-3 border-t border-white/10 pt-5">
              {[
                ['Live now', 'Callback'],
                ['Coming soon', 'MarketMint'],
                ['Public prices', 'Not published yet'],
              ].map(([label, value]) => (
                <div className="flex items-center justify-between gap-4 text-sm" key={label}>
                  <span className="text-white/55">{label}</span>
                  <span className="text-right font-medium text-white">{value}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="product-pricing-title" className="bg-brand-wash py-14 sm:py-20" id="product-pricing">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-brand-accent">Choose what fits your work</p>
            <h2
              className="mt-2 text-3xl font-semibold tracking-[-0.045em] text-brand-ink sm:text-4xl"
              id="product-pricing-title"
            >
              Pricing by product
            </h2>
            <p className="mt-4 text-base leading-7 text-brand-body">
              Compare the focus of each tool, check its current status, and ask us for the latest details.
            </p>
          </div>

          <ScrollReveal className="mt-9 grid items-stretch gap-4 lg:grid-cols-2">
            {PRODUCT_OPTIONS.map(
              ({
                name,
                category,
                summary,
                status,
                priceLabel,
                priceNote,
                features,
                href,
                action,
                external,
                icon: Icon,
                tone,
                featured,
              }) => (
                <article
                  className={`relative flex h-full flex-col overflow-hidden rounded-3xl border bg-brand-surface p-5 shadow-[0_12px_36px_rgba(32,54,50,0.06)] motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-safe:focus-within:-translate-y-1 motion-safe:hover:shadow-[0_18px_44px_rgba(32,54,50,0.12)] sm:p-6 ${
                    featured ? PRODUCT_TONES[tone].featured : 'border-brand-line'
                  }`}
                  key={name}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid size-11 shrink-0 place-items-center rounded-2xl ${PRODUCT_TONES[tone].icon}`}
                    >
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-muted">{category}</p>
                      <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-brand-ink">{name}</h3>
                    </div>
                  </div>

                  <p className="mt-5 min-h-12 text-sm leading-6 text-brand-body">{summary}</p>

                  <div className={`mt-5 rounded-2xl p-4 ${PRODUCT_TONES[tone].panel}`}>
                    <div className={`flex items-center gap-2 text-xs font-semibold ${PRODUCT_TONES[tone].accent}`}>
                      <span
                        aria-hidden="true"
                        className={`size-1.5 rounded-full ${
                          status === 'Live' ? 'bg-product-callback' : 'bg-brand-gold'
                        }`}
                      />
                      {status}
                    </div>
                    <p className="mt-3 text-lg font-semibold tracking-tight text-brand-ink">{priceLabel}</p>
                    <p className="mt-1 text-xs leading-5 text-brand-body">{priceNote}</p>
                  </div>

                  <ul className="mt-5 grid gap-3">
                    {features.map(feature => (
                      <li className="flex items-start gap-2.5 text-sm leading-5 text-brand-body" key={feature}>
                        <Check aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${PRODUCT_TONES[tone].accent}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-7">
                    <Link
                      className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus ${
                        PRODUCT_TONES[tone].button
                      }`}
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      aria-label={external ? `${action} (opens in a new tab)` : undefined}
                    >
                      {action}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>
                </article>
              ),
            )}
          </ScrollReveal>
        </div>
      </section>

      <section aria-labelledby="pricing-steps-title" className="bg-brand-paper py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-sm font-semibold text-brand-accent">A straightforward conversation</p>
              <h2
                className="mt-2 text-3xl font-semibold tracking-[-0.045em] text-brand-ink sm:text-4xl"
                id="pricing-steps-title"
              >
                From first question to clear pricing.
              </h2>
              <p className="mt-4 text-base leading-7 text-brand-body">
                Start with the problem you want to solve. We’ll help you understand which product fits and what it
                costs.
              </p>
            </div>

            <ol className="grid divide-y divide-brand-line border-y border-brand-line">
              {PRICING_STEPS.map(({ number, title, description }) => (
                <li className="flex gap-4 py-5 first:pt-0 last:pb-0" key={number}>
                  <span className="mt-0.5 text-xs font-bold tracking-[0.12em] text-brand-gold">{number}</span>
                  <div>
                    <h3 className="text-base font-semibold text-brand-ink">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-brand-body">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-faq-title" className="bg-brand-wash py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-brand-accent">Good to know</p>
            <h2
              className="mt-2 text-3xl font-semibold tracking-[-0.045em] text-brand-ink sm:text-4xl"
              id="pricing-faq-title"
            >
              Pricing questions
            </h2>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {PRICING_FAQS.map(({ question, answer }) => (
              <article className="rounded-2xl border border-brand-line bg-brand-surface p-5 sm:p-6" key={question}>
                <h3 className="text-base font-semibold text-brand-ink">{question}</h3>
                <p className="mt-3 text-sm leading-6 text-brand-body">{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-gold-soft py-10 sm:py-12">
        <div className="mx-auto flex max-w-5xl flex-col gap-5 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-brand-gold">Want to talk it through?</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-[-0.04em] text-brand-ink">
              Tell us what you’re trying to get done.
            </h2>
          </div>
          <Link
            className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-brand-green px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus"
            href="/contact?topic=pricing"
          >
            Contact Quelogs
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </SiteLayout>
  )
}
