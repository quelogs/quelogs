import type { Metadata } from 'next'

export const SITE_NAME = 'Quelogs'
export const SITE_URL = 'https://quelogs.com'
export const SITE_DESCRIPTION =
  'Quelogs builds focused software for small business marketing, job search organization, and property lead management.'
export const DEFAULT_TITLE = 'Practical Software for Everyday Work | Quelogs'
export const SOCIAL_IMAGE = '/opengraph-image'
export const SOCIAL_IMAGE_ALT = 'Quelogs: practical software for everyday work'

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
