# Tech and Cursor Guardrails

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Motion
- React Hook Form
- Zod
- TanStack Query

## Build truth

The frontend is built against:
- mock data first
- planned API contract
- email-first MVP
- no dashboard-heavy product in MVP

## Cursor rules

- do not invent backend behavior
- do not create product claims that backend cannot later support
- do not add dashboard browsing for MVP
- do not drift back into dark, techy, cluttered UI
- do not default to generic SaaS patterns
- do not overuse dark backgrounds
- do not add too much text
- do not make the site feel like a technical dashboard

## Design guardrails

- bright premium direction
- fewer stronger sections
- image-led layouts
- clear CTA hierarchy
- separate desktop/mobile art direction
- less clutter
- more emotional clarity

## Security guardrails

- no secrets in client
- env discipline
- typed API client
- validation on forms
- no unsafe HTML injection
- mock mode clearly documented
- Stripe-ready but safe
- no node_modules committed

## Product guardrails

MVP includes:
- landing
- discovery flow
- teaser value page
- signup
- lightweight setup
- confirmation page
- account/settings
- trial/billing

MVP excludes:
- dashboard browsing
- marketplace UI
- heavy account complexity
- broad filter-heavy product