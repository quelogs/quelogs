# Quelogs

### Practical software for everyday work

Quelogs builds focused software for small business marketing, job search organization, and property lead management. Each product is designed around a specific job, so people can spend less time keeping track of work and more time getting it done.

## Our products

- **MarketMint** helps businesses draft campaigns for social posts, email, and search ads. Coming soon.
- **Callback** helps job seekers organize applications and follow-ups. Demo available.
- **Sprout** helps property professionals keep prospects, visits, and offers together. Coming soon.

Learn more at [quelogs.com](https://quelogs.com) or contact us at [hello@quelogs.com](mailto:hello@quelogs.com).

## Run the website locally

Install dependencies and start the development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form email

The contact form sends messages through the [Brevo transactional email API](https://developers.brevo.com/reference/send-transac-email). Copy `.env.example` to `.env.local` and set:

- `BREVO_API_KEY` to a Brevo API key.
- `CONTACT_EMAIL_FROM` to a sender address configured and verified in Brevo.
- `CONTACT_EMAIL_TO` optionally; it defaults to `hello@quelogs.com`.

Without the required Brevo settings, the API reports that online messages are unavailable and the form offers a direct email fallback. Keep `.env.local` private.

## Checks

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```
