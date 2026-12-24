'use client'

import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery } from '@tanstack/react-query'
import { ArrowUpRight, Mail, Send } from 'lucide-react'
import { parseAsStringEnum, useQueryStates } from 'nuqs'
import { useForm, useWatch } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import {
  CONTACT_EMAIL,
  CONTACT_PRODUCT_LABELS,
  CONTACT_PRODUCT_VALUES,
  CONTACT_TOPIC_LABELS,
  CONTACT_TOPIC_VALUES,
  contactApiResponseSchema,
  contactAvailabilitySchema,
  contactFormSchema,
  DEFAULT_CONTACT_VALUES,
  type ContactFormValues,
} from '@/lib/contact'

const FIELD_CLASS_NAME =
  'box-border block min-h-12 w-full min-w-0 rounded-xl border border-brand-line bg-brand-surface px-3.5 text-base font-normal text-brand-ink outline-none transition focus:border-brand-focus focus:ring-3 focus:ring-brand-focus/30'
const PRODUCT_QUERY_VALUES = [...CONTACT_PRODUCT_VALUES]
const TOPIC_QUERY_VALUES = [...CONTACT_TOPIC_VALUES]

async function getContactAvailability() {
  const response = await fetch('/api/contact', {
    cache: 'no-store',
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    throw new Error('Unable to check contact service availability.')
  }

  return contactAvailabilitySchema.parse(await response.json())
}

async function sendContactMessage(values: ContactFormValues) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(values),
  })

  let responseBody: unknown

  try {
    responseBody = await response.json()
  } catch {
    throw new Error('The contact service returned an invalid response. Please email us directly.')
  }

  const payload = contactApiResponseSchema.safeParse(responseBody)

  if (!payload.success) {
    throw new Error('The contact service returned an invalid response. Please email us directly.')
  }

  if (!response.ok) {
    throw new Error(payload.data.error ?? 'We could not send your message. Please email us directly.')
  }

  if (!payload.data.message) {
    throw new Error('The contact service returned an invalid response. Please email us directly.')
  }

  return payload.data.message
}

export default function ContactForm() {
  const [contactQuery, setContactQuery] = useQueryStates(
    {
      product: parseAsStringEnum(PRODUCT_QUERY_VALUES),
      topic: parseAsStringEnum(TOPIC_QUERY_VALUES).withDefault('product-question'),
    },
    { clearOnDefault: true, history: 'replace' },
  )
  const availabilityQuery = useQuery({
    queryKey: ['contact-service-availability'],
    queryFn: getContactAvailability,
    retry: false,
    staleTime: 60_000,
  })
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
    setValue,
    control,
  } = useForm<ContactFormValues>({
    defaultValues: DEFAULT_CONTACT_VALUES,
    resolver: zodResolver(contactFormSchema),
  })
  const contactMutation = useMutation({
    mutationFn: sendContactMessage,
    onSuccess: () => {
      reset(DEFAULT_CONTACT_VALUES)
      void setContactQuery({ product: null, topic: 'product-question' })
    },
  })
  const topicField = register('topic')
  const productField = register('product')
  const selectedTopic = useWatch({ control, name: 'topic' })

  useEffect(() => {
    setValue('topic', contactQuery.topic)
    setValue('product', contactQuery.product ?? '')
  }, [contactQuery.product, contactQuery.topic, setValue])

  const isServiceUnavailable = availabilityQuery.data?.configured === false

  return (
    <section
      aria-labelledby="contact-form-title"
      className="rounded-3xl border border-brand-line bg-brand-surface p-5 shadow-[0_16px_48px_rgba(32,54,50,0.08)] dark:bg-black sm:p-8"
      id="contact-form"
    >
      <div>
        <p className="text-sm font-semibold text-brand-accent">Send a message</p>
        <h2
          className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-brand-ink sm:text-3xl"
          id="contact-form-title"
        >
          What can we help with?
        </h2>
        <p className="mt-3 text-sm leading-6 text-brand-body">
          {selectedTopic === 'book-a-demo'
            ? 'Send a demo request and our team will follow up about availability and scheduling.'
            : 'Share a little context and we’ll get back to you by email.'}
        </p>
      </div>

      <form
        className="mt-7 grid min-w-0 gap-5"
        noValidate
        onSubmit={handleSubmit(values => contactMutation.mutate(values))}
      >
        <div className="grid min-w-0 gap-5 sm:grid-cols-2">
          <label className="grid min-w-0 gap-2 text-sm font-medium text-brand-ink-soft" htmlFor="contact-name">
            Your name
            <input
              {...register('name')}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              aria-invalid={Boolean(errors.name)}
              autoComplete="name"
              className={FIELD_CLASS_NAME}
              id="contact-name"
            />
            {errors.name && (
              <span className="text-sm font-normal text-red-700 dark:text-red-300" id="contact-name-error">
                {errors.name.message}
              </span>
            )}
          </label>
          <label className="grid min-w-0 gap-2 text-sm font-medium text-brand-ink-soft" htmlFor="contact-email">
            Email address
            <input
              {...register('email')}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              aria-invalid={Boolean(errors.email)}
              autoComplete="email"
              className={FIELD_CLASS_NAME}
              id="contact-email"
              type="email"
            />
            {errors.email && (
              <span className="text-sm font-normal text-red-700 dark:text-red-300" id="contact-email-error">
                {errors.email.message}
              </span>
            )}
          </label>
        </div>

        <div className="grid min-w-0 gap-5 sm:grid-cols-2">
          <label className="grid min-w-0 gap-2 text-sm font-medium text-brand-ink-soft" htmlFor="contact-topic">
            What is this about?
            <select
              {...topicField}
              aria-describedby={errors.topic ? 'contact-topic-error' : undefined}
              aria-invalid={Boolean(errors.topic)}
              className={FIELD_CLASS_NAME}
              id="contact-topic"
              onChange={event => {
                topicField.onChange(event)
                const topic = CONTACT_TOPIC_VALUES.find(value => value === event.currentTarget.value) ?? null
                void setContactQuery({ topic })
              }}
            >
              {CONTACT_TOPIC_VALUES.map(topic => (
                <option key={topic} value={topic}>
                  {CONTACT_TOPIC_LABELS[topic]}
                </option>
              ))}
            </select>
            {errors.topic && (
              <span className="text-sm font-normal text-red-700 dark:text-red-300" id="contact-topic-error">
                {errors.topic.message}
              </span>
            )}
          </label>

          <label className="grid min-w-0 gap-2 text-sm font-medium text-brand-ink-soft" htmlFor="contact-product">
            Product (optional)
            <select
              {...productField}
              aria-describedby={errors.product ? 'contact-product-error' : undefined}
              aria-invalid={Boolean(errors.product)}
              className={FIELD_CLASS_NAME}
              id="contact-product"
              onChange={event => {
                productField.onChange(event)
                const product = CONTACT_PRODUCT_VALUES.find(value => value === event.currentTarget.value) ?? null
                void setContactQuery({ product })
              }}
            >
              <option value="">Not sure yet</option>
              {CONTACT_PRODUCT_VALUES.map(product => (
                <option key={product} value={product}>
                  {CONTACT_PRODUCT_LABELS[product]}
                </option>
              ))}
            </select>
            {errors.product && (
              <span className="text-sm font-normal text-red-700 dark:text-red-300" id="contact-product-error">
                {errors.product.message}
              </span>
            )}
          </label>
        </div>

        <label className="grid min-w-0 gap-2 text-sm font-medium text-brand-ink-soft" htmlFor="contact-message">
          Your message
          <textarea
            {...register('message')}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            aria-invalid={Boolean(errors.message)}
            className="box-border block min-h-36 w-full min-w-0 resize-y rounded-xl border border-brand-line bg-brand-surface px-3.5 py-3 text-base font-normal leading-6 text-brand-ink outline-none transition focus:border-brand-focus focus:ring-3 focus:ring-brand-focus/30"
            id="contact-message"
            placeholder={
              selectedTopic === 'book-a-demo'
                ? 'Tell us what you’d like to see, or ask us to suggest a time.'
                : 'A few details about what you need is a great start.'
            }
            rows={5}
          />
          {errors.message && (
            <span className="text-sm font-normal text-red-700 dark:text-red-300" id="contact-message-error">
              {errors.message.message}
            </span>
          )}
        </label>

        <div className="grid justify-items-start gap-3">
          <Button
            className="min-h-12 rounded-full bg-brand-green px-6 text-sm font-semibold text-white hover:bg-brand-green-dark disabled:cursor-not-allowed disabled:opacity-60"
            disabled={availabilityQuery.isPending || isServiceUnavailable || contactMutation.isPending}
            size="lg"
            type="submit"
          >
            {contactMutation.isPending ? 'Sending…' : 'Send message'}
            <Send aria-hidden="true" className="size-4" />
          </Button>

          {availabilityQuery.isPending && (
            <p className="text-xs leading-5 text-brand-muted" role="status">
              Checking message service availability…
            </p>
          )}
          {isServiceUnavailable && (
            <p className="text-sm leading-6 text-brand-body" role="status">
              Online messages are not configured right now. Please email us directly.
            </p>
          )}
          {availabilityQuery.isError && (
            <p className="text-sm leading-6 text-brand-body" role="status">
              We couldn’t check the message service. You can try sending, or email us directly.
            </p>
          )}
          {contactMutation.isSuccess && (
            <p className="text-sm leading-6 text-brand-accent" role="status">
              {contactMutation.data}
            </p>
          )}
          {contactMutation.isError && (
            <p className="text-sm leading-6 text-red-700 dark:text-red-300" role="alert">
              {contactMutation.error.message}
            </p>
          )}
          <a
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-focus"
            href={`mailto:${CONTACT_EMAIL}?subject=Quelogs%20contact`}
          >
            <Mail aria-hidden="true" className="size-4" />
            Email us instead
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </form>
    </section>
  )
}
