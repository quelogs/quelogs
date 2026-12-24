import { Suspense } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import ContactForm from '@/components/partial/ContactForm'
import SiteLayout from '@/components/partial/SiteLayout'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Contact',
  description:
    'Contact Quelogs about small business marketing software, the Callback job application tracker, product availability, or pricing.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <SiteLayout>
      <section className="bg-brand-paper">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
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

          <header className="mt-8 max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-brand-accent">LET’S TALK</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.055em] text-brand-ink sm:text-5xl">
              Tell us what you’re working on.
            </h1>
            <p className="mt-5 text-base leading-7 text-brand-body sm:text-lg sm:leading-8">
              Questions about a product, pricing, or a demo? Send us a message.
            </p>
          </header>

          <div className="mt-8">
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
