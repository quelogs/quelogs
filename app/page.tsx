import type { Metadata } from 'next'
import ContactCta from '@/components/partial/ContactCta'
import HeroSection from '@/components/partial/HeroSection'
import HowItWorks from '@/components/partial/HowItWorks'
import OurProducts from '@/components/partial/OurProducts'
import SiteLayout from '@/components/partial/SiteLayout'
import { createPageMetadata, DEFAULT_TITLE, SITE_DESCRIPTION } from '@/lib/seo'

export const metadata: Metadata = {
  ...createPageMetadata({
    title: 'Practical Software for Everyday Work',
    description: SITE_DESCRIPTION,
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
