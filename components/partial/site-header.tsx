'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, BriefcaseBusiness, ChevronDown, Megaphone, Menu, Sprout, X, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

const products: { name: string; description: string; href: string; Icon: LucideIcon }[] = [
  {
    name: 'MarketMint',
    description: 'Marketing that gets moving',
    href: '#marketmint',
    Icon: Megaphone,
  },
  {
    name: 'Callback',
    description: 'Find your next opportunity',
    href: '#callback',
    Icon: BriefcaseBusiness,
  },
  {
    name: 'Sprout',
    description: 'Keep property leads on track',
    href: '#sprout',
    Icon: Sprout,
  },
]

const demoHref = 'mailto:hello@quelogs.com?subject=Book%20a%20demo'

function ProductLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {products.map(({ name, description, href, Icon }) => (
        <Link
          key={name}
          href={href}
          onClick={onNavigate}
          className="group/item flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover/item:bg-white">
            <Icon aria-hidden="true" className="size-4.5" />
          </span>
          <span className="grid gap-0.5">
            <span className="text-sm font-semibold text-slate-900">{name}</span>
            <span className="text-xs text-slate-500">{description}</span>
          </span>
        </Link>
      ))}
    </>
  )
}

export default function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="relative mx-auto max-w-5xl rounded-2xl border border-slate-500/80 bg-white/95 px-4 shadow-[0_8px_30px_rgba(16,42,67,0.07)] backdrop-blur-xl sm:rounded-xl sm:px-6">
        <div className="flex min-h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              aria-label="Quelogs home"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              <span className="text-[1.35rem] font-bold tracking-[-0.045em] text-[#1d140c] sm:text-[1.45rem]">
                Quelogs
              </span>
            </Link>

            <nav aria-label="Primary navigation" className="hidden items-center gap-1 sm:flex">
              <details
                className="group relative"
                // open={true}
                onMouseEnter={event => {
                  event.currentTarget.open = true
                }}
                onMouseLeave={event => {
                  event.currentTarget.open = false
                }}
              >
                <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-md px-3.5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-50 hover:text-[#70a0e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 [&::-webkit-details-marker]:hidden">
                  Products
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 text-slate-400 transition-transform group-open:rotate-180"
                  />
                </summary>
                <div className="absolute left-0 z-50 w-76 pt-5">
                  <div className="rounded-2xl border bg-white p-2 shadow-xl shadow-slate-900/10">
                    <ProductLinks />
                  </div>
                </div>
              </details>
            </nav>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            className="rounded-full sm:hidden"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMobileMenuOpen(isOpen => !isOpen)}
          >
            {isMobileMenuOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </Button>
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <Link
              href={demoHref}
              className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1378e5] px-5 text-sm font-semibold text-white shadow-sm shadow-blue-900/15 transition-colors hover:bg-[#0d68cf] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Book a demo
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={`${isMobileMenuOpen ? 'grid' : 'hidden'} gap-1 border-t border-slate-100 pb-3 pt-2 sm:hidden`}
        >
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 [&::-webkit-details-marker]:hidden">
              Products
              <ChevronDown
                aria-hidden="true"
                className="size-4 text-slate-400 transition-transform group-open:rotate-180"
              />
            </summary>
            <div className="grid gap-0.5 border-l border-blue-100 pl-2">
              <ProductLinks onNavigate={closeMobileMenu} />
            </div>
          </details>
          <Link
            href={demoHref}
            onClick={closeMobileMenu}
            className="mt-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#1378e5] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0d68cf] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Book a demo
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </nav>
      </div>
    </header>
  )
}
