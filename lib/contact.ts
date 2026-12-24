import { z } from 'zod'

export const CONTACT_EMAIL = 'hello@quelogs.com'
export const BOOK_DEMO_HREF = '/contact?topic=book-a-demo'

export const CONTACT_TOPIC_VALUES = [
  'product-question',
  'pricing',
  'book-a-demo',
  'partnership',
  'careers',
  'other',
] as const

export const CONTACT_TOPIC_LABELS = {
  'product-question': 'Product question',
  pricing: 'Pricing',
  'book-a-demo': 'Book a demo',
  partnership: 'Partnership',
  careers: 'Careers',
  other: 'Something else',
} satisfies Record<(typeof CONTACT_TOPIC_VALUES)[number], string>

export const CONTACT_PRODUCT_VALUES = ['marketmint', 'callback', 'sprout'] as const

export const CONTACT_PRODUCT_LABELS = {
  marketmint: 'MarketMint',
  callback: 'Callback',
  sprout: 'Sprout',
} satisfies Record<(typeof CONTACT_PRODUCT_VALUES)[number], string>

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter at least 2 characters.')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z.string().trim().email('Enter a valid email address.').max(254, 'Email address is too long.'),
  topic: z.enum(CONTACT_TOPIC_VALUES),
  product: z.union([z.enum(CONTACT_PRODUCT_VALUES), z.literal('')]),
  message: z
    .string()
    .trim()
    .min(10, 'Please enter at least 10 characters.')
    .max(5000, 'Message must be 5000 characters or fewer.'),
})

export type ContactFormValues = z.infer<typeof contactFormSchema>

export const DEFAULT_CONTACT_VALUES: ContactFormValues = {
  name: '',
  email: '',
  topic: 'product-question',
  product: '',
  message: '',
}

export const contactAvailabilitySchema = z.object({
  configured: z.boolean(),
})

export const contactApiResponseSchema = z.object({
  message: z.string().optional(),
  error: z.string().optional(),
})
