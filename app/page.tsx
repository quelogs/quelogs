import type { Metadata } from 'next'
import ContactCta from '@/components/partial/ContactCta'
import HeroSection from '@/components/partial/HeroSection'
import HowItWorks from '@/components/partial/HowItWorks'
import OurProducts from '@/components/partial/OurProducts'
import SiteLayout from '@/components/partial/SiteLayout'
import { createPageMetadata, DEFAULT_TITLE } from '@/lib/seo'

export const metadata: Metadata = {
  ...createPageMetadata({
    title: 'Small Business Marketing & Job Search Software',
    description:
      'Quelogs builds focused software for small business marketing and job searching. Callback is a live job application tracker; MarketMint marketing campaign tools are coming soon.',
    path: '/',
  }),
  title: {
    absolute: DEFAULT_TITLE,
  },
}

export default function Home() {
  return (
    <SiteLayout>
      <HeroSection />
      <OurProducts />
      <HowItWorks />
      <ContactCta />
    </SiteLayout>
  )
}
