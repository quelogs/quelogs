'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

export default function ScrollReveal({ children, className }: { children: ReactNode; className?: string }) {
  const revealRef = useRef<HTMLDivElement>(null)
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false)

  useEffect(() => {
    const element = revealRef.current
    if (!element || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return

        setHasEnteredViewport(true)
        observer.unobserve(element)
      },
      { rootMargin: '0px 0px -24px 0px', threshold: 0.12 },
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      className={`${className ?? ''} ${
        hasEnteredViewport ? 'motion-safe:animate-[fade-up_550ms_cubic-bezier(0.22,1,0.36,1)_both]' : ''
      }`}
      ref={revealRef}
    >
      {children}
    </div>
  )
}
