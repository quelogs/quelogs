import {
  CONTACT_EMAIL,
  CONTACT_PRODUCT_LABELS,
  CONTACT_TOPIC_LABELS,
  contactFormSchema,
  type ContactFormValues,
} from '@/lib/contact'

function getEmailConfiguration() {
  const apiKey = process.env.BREVO_API_KEY?.trim()
  const from = process.env.CONTACT_EMAIL_FROM?.trim()

  if (!apiKey || !from) {
    return null
  }

  return {
    apiKey,
    from,
    to: process.env.CONTACT_EMAIL_TO?.trim() || CONTACT_EMAIL,
  }
}

function createEmailText(values: ContactFormValues) {
  const product = values.product ? CONTACT_PRODUCT_LABELS[values.product] : 'Not specified'

  return [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Topic: ${CONTACT_TOPIC_LABELS[values.topic]}`,
    `Product: ${product}`,
    '',
    values.message,
  ].join('\n')
}

export async function GET() {
  return Response.json({ configured: getEmailConfiguration() !== null }, { headers: { 'Cache-Control': 'no-store' } })
}

export async function POST(request: Request) {
  let body: unknown

  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Request body must be valid JSON.' }, { status: 400 })
  }

  const validation = contactFormSchema.safeParse(body)

  if (!validation.success) {
    return Response.json({ error: 'Please check the form details and try again.' }, { status: 422 })
  }

  const emailConfiguration = getEmailConfiguration()

  if (!emailConfiguration) {
    return Response.json(
      { error: 'Online messages are not configured. Please email us directly instead.' },
      { status: 503 },
    )
  }

  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': emailConfiguration.apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sender: { email: emailConfiguration.from, name: 'Quelogs' },
        to: [{ email: emailConfiguration.to }],
        replyTo: { email: validation.data.email },
        subject: `[Quelogs contact] ${CONTACT_TOPIC_LABELS[validation.data.topic]}`,
        textContent: createEmailText(validation.data),
      }),
      signal: AbortSignal.timeout(10_000),
    })

    if (!response.ok) {
      console.error(`Brevo rejected a contact message with status ${response.status}.`)
      return Response.json(
        { error: 'We could not send your message right now. Please try again or email us directly.' },
        { status: 502 },
      )
    }
  } catch (error) {
    console.error('Unable to deliver the contact message through Brevo.', error)
    return Response.json(
      { error: 'We could not send your message right now. Please try again or email us directly.' },
      { status: 502 },
    )
  }

  return Response.json({ message: 'Thanks for reaching out. Your message has been sent.' })
}
