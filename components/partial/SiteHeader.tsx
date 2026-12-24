'use client'

import Link from 'next/link'
import { useEffect, useState, type MouseEvent } from 'react'
import { ArrowUpRight, BriefcaseBusiness, ChevronDown, Megaphone, Menu, Sprout, X, type LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BOOK_DEMO_HREF } from '@/lib/contact'

const PRODUCTS: {
  name: string
  description: string
  href: string
  Icon: LucideIcon
  iconClassName: string
}[] = [
  {
    name: 'MarketMint',
    description: 'Marketing that gets moving',
    href: '/#marketmint',
    Icon: Megaphone,
    iconClassName: 'bg-product-marketmint-soft text-product-marketmint',
  },
  {
    name: 'Callback',
    description: 'Find your next opportunity',
    href: '/#callback',
    Icon: BriefcaseBusiness,
    iconClassName: 'bg-product-callback-soft text-product-callback',
  },
  {
    name: 'Sprout',
    description: 'Keep property leads on track',
    href: '/#sprout',
    Icon: Sprout,
    iconClassName: 'bg-product-sprout-soft text-product-sprout',
  },
]

function ProductLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      {PRODUCTS.map(({ name, description, href, Icon, iconClassName }) => (
        <Link
          key={name}
          href={href}
          onClick={onNavigate}
          className="group/item flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-brand-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus"
        >
          <span
            className={`flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors group-hover/item:bg-brand-surface ${iconClassName}`}
          >
            <Icon aria-hidden="true" className="size-4.5" />
          </span>
          <span className="grid gap-0.5">
            <span className="text-sm font-semibold text-brand-ink">{name}</span>
            <span className="text-xs text-brand-muted">{description}</span>
          </span>
        </Link>
      ))}
    </>
  )
}

function handleDesktopMenuMouseEnter(event: MouseEvent<HTMLDetailsElement>) {
  event.currentTarget.open = true
}

function handleDesktopMenuMouseLeave(event: MouseEvent<HTMLDetailsElement>) {
  event.currentTarget.open = false
}

export default function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    function updateScrollState() {
      setIsScrolled(window.scrollY > 12)
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })

    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  function handleCloseMobileMenu() {
    setIsMobileMenuOpen(false)
  }

  function handleMobileMenuToggle() {
    setIsMobileMenuOpen(isOpen => !isOpen)
  }

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <div
        className={`relative mx-auto w-full ${
          isScrolled ? 'max-w-5xl' : 'max-w-[100vw]'
        } rounded-2xl border border-brand-line bg-brand-surface/95 px-4 shadow-[0_8px_30px_rgba(27,51,43,0.07)] backdrop-blur-xl transition-[max-width] duration-300 ease-in-out motion-reduce:transition-none sm:rounded-xl sm:px-6`}
      >
        <div className="flex min-h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              aria-label="Quelogs home"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-focus"
            >
              <span className="text-[1.35rem] font-bold tracking-[-0.045em] text-brand-ink sm:text-[1.45rem]">
                Quelogs
              </span>
            </Link>

            <nav aria-label="Primary navigation" className="hidden items-center gap-1 sm:flex">
              <details
                className="group relative"
                onMouseEnter={handleDesktopMenuMouseEnter}
                onMouseLeave={handleDesktopMenuMouseLeave}
              >
                <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-md px-3.5 py-2.5 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-wash hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus [&::-webkit-details-marker]:hidden">
                  Products
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 text-brand-muted transition-transform group-open:rotate-180"
                  />
                </summary>
                <div className="absolute left-0 z-50 w-76 pt-5">
                  <div className="rounded-2xl border border-brand-line bg-brand-surface p-2 shadow-xl shadow-brand-ink/10">
                    <ProductLinks />
                  </div>
                </div>
              </details>
              <Link
                className="rounded-full px-3.5 py-2.5 text-sm font-semibold text-brand-body transition-colors hover:bg-brand-wash hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus"
                href="/pricing"
              >
                Pricing
              </Link>
            </nav>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            className="rounded-full text-brand-ink hover:bg-brand-wash sm:hidden"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={handleMobileMenuToggle}
          >
            {isMobileMenuOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </Button>
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <Link
              href={BOOK_DEMO_HREF}
              className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-green px-5 text-sm font-semibold text-white shadow-sm shadow-brand-green/20 transition-colors hover:bg-brand-green-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus"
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
          className={`${isMobileMenuOpen ? 'grid' : 'hidden'} gap-1 border-t border-brand-line pb-3 pt-2 sm:hidden`}
        >
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-brand-ink hover:bg-brand-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus [&::-webkit-details-marker]:hidden">
              Products
              <ChevronDown
                aria-hidden="true"
                className="size-4 text-brand-muted transition-transform group-open:rotate-180"
              />
            </summary>
            <div className="grid gap-0.5 border-l border-brand-green-line pl-2">
              <ProductLinks onNavigate={handleCloseMobileMenu} />
            </div>
          </details>
          <Link
            href={BOOK_DEMO_HREF}
            onClick={handleCloseMobileMenu}
            className="mt-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-green px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus"
          >
            Book a demo
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
          <Link
            className="rounded-xl px-3 py-3 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus"
            href="/pricing"
            onClick={handleCloseMobileMenu}
          >
            Pricing
          </Link>
        </nav>
      </div>
    </header>
  )
}
