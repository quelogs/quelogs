import type { Metadata } from 'next'
import './globals.css'
import { Geist } from 'next/font/google'
import { cn } from '@/lib/utils'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import TanStackQueryClientProvider from '@/components/provider/TanStackQueryClientProvider'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'Quelogs',
  description: 'Quelogs build better experiences for real-problem facing users across the globe.',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={cn('h-full antialiased', 'font-sans', geist.variable)}>
      <body className="min-h-full flex flex-col">
        {' '}
        <TanStackQueryClientProvider>
          <NuqsAdapter>{children}</NuqsAdapter>
        </TanStackQueryClientProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
