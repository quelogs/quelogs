import type { ReactNode } from 'react'
import SiteFooter from '@/components/partial/SiteFooter'
import SiteHeader from '@/components/partial/SiteHeader'

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  )
}
