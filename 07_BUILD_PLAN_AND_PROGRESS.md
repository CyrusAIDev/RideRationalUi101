# Build Plan and Progress

## Goal

Rebuild the frontend from scratch in a brighter, more premium, more image-led direction.

## Phase 1

Create docs and strategic foundation. **Done.**

## Phase 2

Scaffold clean Next.js frontend foundation with:

- theme system **— warm tokens + Fraunces/Geist in `app/globals.css` + `app/layout.tsx`**
- mock data **— `lib/mock`, default `NEXT_PUBLIC_API_MODE=mock`**
- route structure **— route groups + placeholders (see below)**
- asset slots **— `public/images/*`, `ResponsiveImageSlot`, hero/editorial/contrast/category SVG placeholders**
- API client shell **— `lib/api/client.ts` (throws in mock mode; live requires base URL)**
- progress tracking **— `lib/build-progress.ts` + `/founder/progress`**

### Route map (MVP-shaped)

| Path | Group | Notes |
|------|--------|--------|
| `/` | `(landing)` | Premium landing — hero, trust, how it works, sweet-spot, contrast, categories, teaser CTA, FAQ, trial, footer |
| `/discovery` | `(discovery)` | Discovery flow placeholder |
| `/signup`, `/login` | `(auth)` | Auth placeholders |
| `/account`, `/settings` | `(account)` | Lightweight account/settings — no dashboard |
| `/billing` | `(billing)` | Trial/billing placeholder |
| `/founder/progress` | `founder` | Founder progress + QA commands |

### QA workflow

From repo root: `npm run qa` (lint + `tsc --noEmit` + `next build`). Update `lib/build-progress.ts` when milestones change; keep this file aligned.

## Phase 3

Build premium landing page. **Done —** see `app/(landing)/page.tsx`, `app/components/landing/*`, `lib/landing/assets.ts`.

## Phase 4

Build discovery flow + teaser value page.

## Phase 5

Build signup + lightweight setup flow.

## Phase 6

Build confirmation + account/settings + trial/billing UI.

## Phase 7

Polish, QA, responsive cleanup, motion consistency.

## Progress tracker format

- overall percentage
- current milestone
- next milestone
- what to test next
- founder note / motivation note

**Live values:** see `lib/build-progress.ts` and `/founder/progress`.

## Testing priorities

- homepage emotional feel
- image quality and crop behavior
- desktop vs mobile brand consistency
- discovery flow logic
- teaser not giving away too much
- signup friction
- setup clarity
- confirmation page trust
- settings usability
