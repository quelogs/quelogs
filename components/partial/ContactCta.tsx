import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { BOOK_DEMO_HREF } from '@/lib/contact'
import ScrollReveal from '@/components/partial/ScrollReveal'
const CONTACT_HREF = '/contact'

export default function ContactCta() {
  return (
    <section aria-labelledby="contact-cta-title" className="bg-brand-gold-soft py-8 sm:py-10">
      <ScrollReveal className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 rounded-3xl bg-brand-surface px-6 py-7 shadow-sm shadow-brand-ink/5 sm:px-8 sm:py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="contact-cta-title" className="text-2xl font-bold tracking-[-0.04em] text-brand-ink sm:text-3xl">
              Need one of these jobs done?
            </h2>
            <p className="mt-2 text-base text-brand-body">Tell us which one.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={BOOK_DEMO_HREF}
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-green px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus"
            >
              Book a demo
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href={CONTACT_HREF}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-brand-green-line px-5 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-green hover:bg-brand-green-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus"
            >
              Contact us
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
