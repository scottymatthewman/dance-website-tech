# Dance marketing site

Marketing site for [Dance](https://usedance.tech) — event planning workspace for teams and event agents.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run knip` | Find unused exports/files |

## Docs

| Doc | Audience |
|-----|----------|
| [`docs/brand-positioning.md`](docs/brand-positioning.md) | Brand voice, audience, messaging |
| [`docs/content-guide.md`](docs/content-guide.md) | Blog and glossary publishing workflow |
| [`docs/design-system.md`](docs/design-system.md) | Layout and typography |
| [`docs/mockup-color-system.md`](docs/mockup-color-system.md) | Product mockup colors |
| [`docs/responsive-system.md`](docs/responsive-system.md) | Breakpoints and responsive behavior |

## Contributing

1. Branch from `main`
2. Open a PR
3. Scotty merges to `main` → Vercel deploys production

For content work, start with `docs/content-guide.md` and `docs/brand-positioning.md`.

## Environment variables

Copy `.env.example` to `.env.local` for local form notifications (Resend). Never commit `.env.local`.

| Variable | Purpose |
|----------|---------|
| `RESEND_API_KEY` | Resend API key (needs Contacts + Send permissions) |
| `RESEND_FROM_EMAIL` | Verified sender address, e.g. `Dance <notifications@usedance.com>` |
| `RESEND_TO_EMAIL` | Reply-to on waitlist confirmation emails (defaults to `hello@usedance.com`) |
| `RESEND_WAITLIST_SEGMENT_ID` | Segment ID for the Waitlist contact list — create in [Resend → Segments](https://resend.com/segments) |

### Waitlist setup

1. In Resend, create a segment named **Waitlist** and copy its ID into `RESEND_WAITLIST_SEGMENT_ID`.
2. Add the same variable to Vercel production env before deploy.
3. Waitlist signups are saved as Resend contacts, get a confirmation email, and trigger a PostHog workflow admin notification.

### Bulk email to the waitlist

When you're ready to email the list:

1. Resend dashboard → **Broadcasts** → Create
2. Audience: **Waitlist** segment
3. Include `{{{RESEND_UNSUBSCRIBE_URL}}}` in the email body
4. Send or schedule
