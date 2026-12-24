'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { CALLBACK_PRODUCT_URL } from '@/lib/products'
import styles from './OurProducts.module.css'

type PreviewKind = 'marketing' | 'job-search'
type PreviewColors = {
  accent: string
  shell: string
  status: string
}

type ProductDrag = {
  pointerId: number
  startX: number
  startScrollLeft: number
  isDragging: boolean
}

type Product = {
  id: string
  name: string
  tagline: string
  description: string
  availability: string
  preview: PreviewKind
  href: string
  action: string
  external: boolean
}

const PRODUCTS: Product[] = [
  {
    id: 'marketmint',
    name: 'MarketMint',
    tagline: 'Market your business',
    description:
      'Get a hand with campaign drafts for posts, emails, and ads. You review everything before it goes out.',
    availability: 'Coming soon',
    preview: 'marketing',
    href: '/contact?product=marketmint&topic=book-a-demo',
    action: 'Request a demo',
    external: false,
  },
  {
    id: 'callback',
    name: 'Callback',
    tagline: 'Find your next job',
    description: 'Keep applications and next steps together while you focus on finding the right opportunity.',
    availability: 'Live',
    preview: 'job-search',
    href: CALLBACK_PRODUCT_URL,
    action: 'Open Callback',
    external: true,
  },
]

const DRAFT_ROWS = [
  { title: 'Launch announcement', channel: 'Social post', marker: 'bg-product-marketmint' },
  { title: 'Product update', channel: 'Email', marker: 'bg-product-callback' },
  { title: 'Spring offer', channel: 'Search ad', marker: 'bg-brand-gold' },
]

const PREVIEW_COLORS: Record<PreviewKind, PreviewColors> = {
  marketing: {
    accent: 'text-product-marketmint',
    shell: 'bg-product-marketmint-soft',
    status: 'bg-product-marketmint-soft text-product-marketmint',
  },
  'job-search': {
    accent: 'text-product-callback',
    shell: 'bg-product-callback-soft',
    status: 'bg-product-callback-soft text-product-callback',
  },
}

function ProductCards({ isDuplicate = false }: { isDuplicate?: boolean }) {
  return (
    <ul
      aria-hidden={isDuplicate || undefined}
      inert={isDuplicate || undefined}
      className={`${styles['product-set']} m-0 list-none p-0`}
    >
      {PRODUCTS.map(({ id, name, tagline, description, availability, preview, href, action, external }) => (
        <li key={id} className={styles['product-card']}>
          <article
            id={isDuplicate ? undefined : id}
            className="flex h-full flex-col rounded-3xl border border-brand-line bg-brand-surface p-4 shadow-[0_8px_24px_rgba(32,54,50,0.05)] motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-safe:focus-within:-translate-y-1 motion-safe:hover:shadow-[0_16px_38px_rgba(32,54,50,0.12)]"
          >
            <ProductPreview kind={preview} name={name} />
            <div className="flex flex-1 flex-col px-1 pb-2 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-semibold tracking-[-0.03em] text-brand-ink">{name}</h3>
                <span className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${PREVIEW_COLORS[preview].status}`}>
                  {availability}
                </span>
              </div>
              <p className={`mt-1 text-sm font-semibold ${PREVIEW_COLORS[preview].accent}`}>{tagline}</p>
              <p className="mt-3 flex-1 text-sm leading-6 text-brand-body">{description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                <Link
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  aria-label={external ? `${action} (opens in a new tab)` : undefined}
                  tabIndex={isDuplicate ? -1 : undefined}
                  className="inline-flex w-fit items-center gap-1 rounded-sm text-sm font-semibold text-brand-accent transition-colors hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus"
                >
                  {action}
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </Link>
                <Link
                  href="#how-it-works"
                  tabIndex={isDuplicate ? -1 : undefined}
                  className="inline-flex w-fit rounded-sm text-sm font-semibold text-brand-ink-soft transition-colors hover:text-brand-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus"
                >
                  How we build
                </Link>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  )
}

function ProductPreview({ kind, name }: { kind: PreviewKind; name: string }) {
  const colors = PREVIEW_COLORS[kind]

  return (
    <div
      role="img"
      aria-label={`Illustrative ${name} interface concept, not a product screenshot`}
      className={`h-48 overflow-hidden rounded-2xl p-3.5 ${colors.shell}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className={`text-[11px] font-semibold ${colors.accent}`}>
          {kind === 'marketing' ? 'Content drafts' : 'Job search'}
        </span>
        <span className="rounded-full bg-brand-surface px-2 py-1 text-[9px] font-medium text-brand-body">
          Concept preview
        </span>
      </div>

      {kind === 'marketing' && (
        <div className="mt-3 grid gap-2">
          {DRAFT_ROWS.map(({ title, channel, marker }) => (
            <div key={title} className="flex items-center gap-2.5 rounded-xl bg-brand-surface px-2.5 py-2">
              <span className={`size-2 shrink-0 rounded-full ${marker}`} />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[10px] font-semibold text-brand-ink">{title}</span>
                <span className="mt-0.5 block text-[9px] text-brand-muted">{channel}</span>
              </span>
              <span className={`text-[9px] font-medium ${colors.accent}`}>Review</span>
            </div>
          ))}
        </div>
      )}

      {kind === 'job-search' && (
        <>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-brand-surface px-3 py-2">
              <p className="text-[9px] text-brand-muted">Applications</p>
              <p className={`mt-1 text-lg font-semibold leading-none ${colors.accent}`}>06</p>
            </div>
            <div className="rounded-xl bg-brand-surface px-3 py-2">
              <p className="text-[9px] text-brand-muted">Next steps</p>
              <p className={`mt-1 text-lg font-semibold leading-none ${colors.accent}`}>03</p>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-brand-surface px-3 py-2.5">
            <span className="truncate text-[10px] font-semibold text-brand-ink">Product designer</span>
            <span className="shrink-0 rounded-full bg-product-callback-soft px-2 py-1 text-[9px] text-product-callback">
              Follow up
            </span>
          </div>
        </>
      )}
    </div>
  )
}

export default function OurProducts() {
  const [isDragging, setIsDragging] = useState(false)
  const dragStartRef = useRef<ProductDrag | null>(null)
  const suppressClickRef = useRef(false)

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== 'mouse' ||
      event.button !== 0 ||
      (event.target instanceof Element && event.target.closest('a, button'))
    ) {
      return
    }

    dragStartRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: event.currentTarget.scrollLeft,
      isDragging: false,
    }
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const dragStart = dragStartRef.current
    if (!dragStart || dragStart.pointerId !== event.pointerId) return

    const deltaX = event.clientX - dragStart.startX
    if (!dragStart.isDragging && Math.abs(deltaX) < 6) return

    if (!dragStart.isDragging) {
      dragStart.isDragging = true
      event.currentTarget.setPointerCapture(event.pointerId)
      setIsDragging(true)
    }

    event.preventDefault()
    event.currentTarget.scrollLeft = dragStart.startScrollLeft - deltaX
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    const dragStart = dragStartRef.current
    if (!dragStart || dragStart.pointerId !== event.pointerId) return

    suppressClickRef.current = dragStart.isDragging
    dragStartRef.current = null
    setIsDragging(false)
  }

  function handlePointerCancel() {
    dragStartRef.current = null
    setIsDragging(false)
  }

  function handlePointerLeave() {
    if (!dragStartRef.current?.isDragging) dragStartRef.current = null
  }

  function handleClickCapture(event: MouseEvent<HTMLDivElement>) {
    if (!suppressClickRef.current) return

    suppressClickRef.current = false
    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <section id="products" aria-labelledby="products-title" className="bg-brand-surface py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 id="products-title" className="text-3xl font-semibold tracking-[-0.04em] text-brand-ink sm:text-4xl">
            Our products
          </h2>
          <p className="mt-4 text-base leading-7 text-brand-body">Two focused tools. Each is built around one job.</p>
          <p id="product-scroll-instructions" className="mt-2 text-sm text-brand-muted">
            Concept previews, not live screenshots. Hover to pause, then drag or swipe to browse either way.
          </p>
        </div>

        <div
          aria-label="Product previews"
          aria-describedby="product-scroll-instructions"
          className={`${styles['product-viewport']} mt-9 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-focus`}
          data-dragging={isDragging}
          onClickCapture={handleClickCapture}
          onPointerCancel={handlePointerCancel}
          onPointerDown={handlePointerDown}
          onPointerLeave={handlePointerLeave}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          role="region"
          tabIndex={0}
        >
          <div className={styles['product-track']}>
            <ProductCards />
            <ProductCards isDuplicate />
          </div>
        </div>
      </div>
    </section>
  )
}
