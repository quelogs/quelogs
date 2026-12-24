import { Suspense } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, Mail } from 'lucide-react'
import ContactForm from '@/components/partial/ContactForm'
import SiteLayout from '@/components/partial/SiteLayout'
import { BOOK_DEMO_HREF } from '@/lib/contact'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Contact',
  description: 'Contact Quelogs with questions about our marketing, job search, and property lead management software.',
  path: '/contact',
})

const CONTACT_OPTIONS = [
  {
    icon: Mail,
    title: 'General questions',
    detail: 'Tell us what you are looking for.',
    label: 'Send a message',
    href: '/contact?topic=product-question#contact-form',
  },
  {
    icon: CalendarDays,
    title: 'See a product in action',
    detail: 'Request a conversation about a demo.',
    label: 'Book a demo',
    href: `${BOOK_DEMO_HREF}#contact-form`,
  },
  {
    icon: BriefcaseBusiness,
    title: 'Interested in working with us?',
    detail: 'See the sample roles on our careers page.',
    label: 'Explore careers',
    href: '/careers',
  },
]

export default function ContactPage() {
  return (
    <SiteLayout>
      <section className="overflow-hidden bg-brand-paper">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-brand-muted">
            <Link
              className="rounded-sm transition-colors hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-brand-focus"
              href="/"
            >
              Home
            </Link>
            <span aria-hidden="true" className="px-2">
              /
            </span>
            <span aria-current="page" className="font-medium text-brand-ink-soft">
              Contact
            </span>
          </nav>

          <div className="mt-9 grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="pt-2">
              <p className="text-xs font-bold tracking-[0.16em] text-brand-accent">LET’S TALK</p>
              <h1 className="mt-4 max-w-lg text-4xl font-semibold leading-[1.05] tracking-[-0.055em] text-brand-ink sm:text-5xl">
                Tell us what you’re working on.
              </h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-brand-body sm:text-lg sm:leading-8">
                Questions about a product, an idea you want to explore, or a possible collaboration? Start a
                conversation with our team.
              </p>

              <div className="mt-9 grid gap-3">
                {CONTACT_OPTIONS.map(({ icon: Icon, title, detail, label, href }) => (
                  <Link
                    className="group flex items-start gap-4 rounded-2xl border border-brand-line bg-brand-surface/80 p-4 transition-colors hover:border-brand-green-line hover:bg-brand-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus"
                    href={href}
                    key={title}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-green-soft text-brand-accent">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-brand-ink">{title}</span>
                      <span className="mt-1 block text-sm leading-5 text-brand-body">{detail}</span>
                      <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-accent">
                        {label}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </span>
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border-l-2 border-brand-gold bg-brand-surface/60 px-4 py-3">
                <p className="text-sm font-semibold text-brand-ink-soft">A little context goes a long way</p>
                <p className="mt-1 text-sm leading-6 text-brand-body">
                  If you’re reaching out about a project, tell us the problem you’re trying to solve and who it affects.
                </p>
              </div>
            </div>

            <Suspense
              fallback={
                <div
                  aria-busy="true"
                  className="min-h-72 rounded-3xl border border-brand-line bg-brand-surface p-5 shadow-[0_16px_48px_rgba(32,54,50,0.08)] sm:p-8"
                >
                  <p className="text-sm font-semibold text-brand-accent">Contact form</p>
                  <p className="mt-3 text-sm text-brand-body">Loading message form…</p>
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
