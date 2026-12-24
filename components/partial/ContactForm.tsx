'use client'

import type { FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const CONTACT_EMAIL = 'hello@quelogs.com'

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '')
    const email = String(formData.get('email') ?? '')
    const topic = String(formData.get('topic') ?? '')
    const message = String(formData.get('message') ?? '')
    const body = [`Name: ${name}`, `Email: ${email}`, `Topic: ${topic}`, '', message].join('\n')

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Quelogs inquiry: ${topic}`)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="rounded-3xl border border-brand-line bg-brand-surface p-5 shadow-[0_16px_48px_rgba(32,54,50,0.08)] sm:p-8">
      <div>
        <p className="text-sm font-semibold text-brand-accent">Send a message</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-brand-ink sm:text-3xl">
          What can we help with?
        </h2>
        <p className="mt-3 text-sm leading-6 text-brand-body">
          Share a little context and we’ll prepare an email you can review and send.
        </p>
      </div>

      <form className="mt-7 grid gap-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-brand-ink-soft">
            Your name
            <input
              autoComplete="name"
              className="min-h-12 rounded-xl border border-brand-line bg-brand-surface px-3.5 text-base font-normal text-brand-ink outline-none transition focus:border-brand-focus focus:ring-3 focus:ring-brand-focus/30"
              name="name"
              required
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-brand-ink-soft">
            Email address
            <input
              autoComplete="email"
              className="min-h-12 rounded-xl border border-brand-line bg-brand-surface px-3.5 text-base font-normal text-brand-ink outline-none transition focus:border-brand-focus focus:ring-3 focus:ring-brand-focus/30"
              name="email"
              required
              type="email"
            />
          </label>
        </div>

        <label className="grid gap-2 text-sm font-medium text-brand-ink-soft">
          What is this about?
          <select
            className="min-h-12 rounded-xl border border-brand-line bg-brand-surface px-3.5 text-base font-normal text-brand-ink outline-none transition focus:border-brand-focus focus:ring-3 focus:ring-brand-focus/30"
            defaultValue="Product question"
            name="topic"
          >
            <option>Product question</option>
            <option>Pricing</option>
            <option>Book a demo</option>
            <option>Partnership</option>
            <option>Careers</option>
            <option>Something else</option>
          </select>
        </label>

        <label className="grid gap-2 text-sm font-medium text-brand-ink-soft">
          Your message
          <textarea
            className="min-h-36 resize-y rounded-xl border border-brand-line bg-brand-surface px-3.5 py-3 text-base font-normal leading-6 text-brand-ink outline-none transition focus:border-brand-focus focus:ring-3 focus:ring-brand-focus/30"
            name="message"
            placeholder="A few details about what you need is a great start."
            required
            rows={5}
          />
        </label>

        <div className="flex flex-col items-start gap-3">
          <Button
            className="min-h-12 rounded-full bg-brand-green px-6 text-sm font-semibold text-white hover:bg-brand-green-dark"
            size="lg"
            type="submit"
          >
            Open email draft
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Button>
          <p className="text-xs leading-5 text-brand-muted">
            This opens your email app with the message filled in. Nothing is sent or stored on this website.
          </p>
        </div>
      </form>
    </div>
  )
}
