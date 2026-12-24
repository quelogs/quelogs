import { Mail } from 'lucide-react'
import Link from 'next/link'

const CONTACT_HREF = 'mailto:hello@quelogs.com'

const FOOTER_GROUPS = [
  {
    title: 'Products',
    links: [
      { label: 'MarketMint', href: '/#marketmint' },
      { label: 'Callback', href: '/#callback' },
      { label: 'Sprout', href: '/#sprout' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Careers', href: '/careers' },
      { label: 'Contact us', href: '/contact' },
    ],
  },
]

const FOOTER_LINK_CLASS_NAME =
  'w-fit rounded-sm text-sm text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus'

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-brand-green-contrast/30 bg-brand-footer text-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-10 border-b border-white/15 py-10 sm:grid-cols-[minmax(0,1fr)_2fr] sm:gap-12 sm:py-12">
          <div className="max-w-xs">
            <Link
              href="/"
              className="inline-flex rounded-sm text-2xl font-bold tracking-[-0.045em] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-focus"
            >
              Quelogs
            </Link>
            <p className="mt-3 text-sm leading-6 text-white/70">Real problems. Working software.</p>
            <Link href={CONTACT_HREF} className={`${FOOTER_LINK_CLASS_NAME} mt-5 inline-flex items-center gap-2`}>
              <Mail aria-hidden="true" className="size-4" />
              hello@quelogs.com
            </Link>
          </div>

          <nav aria-label="Footer links" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-2 sm:gap-6">
            {FOOTER_GROUPS.map(({ title, links }) => (
              <div key={title}>
                <h3 className="text-sm font-semibold text-brand-green-contrast">{title}</h3>
                <ul className="mt-4 grid justify-items-start gap-3">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <Link href={href} className={FOOTER_LINK_CLASS_NAME}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <p className="py-5 text-xs text-white/55">© 2026 Quelogs. All rights reserved.</p>
      </div>
    </footer>
  )
}
