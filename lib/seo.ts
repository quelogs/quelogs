import type { Metadata } from 'next'

export const SITE_NAME = 'Quelogs'
export const SITE_URL = 'https://quelogs.com'
export const SITE_DESCRIPTION =
  'Quelogs builds software for small business marketing and job search. Callback is a live job application tracker; MarketMint marketing tools are coming soon.'
export const SITE_KEYWORDS = [
  'Quelogs',
  'small business software',
  'small business marketing software',
  'marketing campaign software',
  'email campaign drafts',
  'social media content drafts',
  'search ad drafts',
  'job search software',
  'job application tracker',
  'job application tracking app',
  'job application organizer',
]
export const DEFAULT_TITLE = 'Small Business Marketing & Job Search Software | Quelogs'
export const SOCIAL_IMAGE = '/opengraph-image'
export const SOCIAL_IMAGE_ALT = 'Quelogs: small business marketing and job application software'

export function createPageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`

  return {
    title,
    description,
    keywords: SITE_KEYWORDS,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      type: 'website',
      images: [
        {
          url: SOCIAL_IMAGE,
          width: 1200,
          height: 630,
          alt: SOCIAL_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [SOCIAL_IMAGE],
    },
  }
}
