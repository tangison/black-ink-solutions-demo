# Design Draft — Black Ink Solutions Demo Site

* **Author:** Z.ai (GLM) via EGM flow
* **Date:** 2026-11-04
* **Predecessor:** `concepts_brief.md`

## Overview

A single-page, dark-themed marketing site for Black Ink Solutions that presents
the three services (Translation, Transcription, Audio Recording) as one scroll
narrative: hero → language marquee → services → stats → process → gallery →
testimonials → contact → footer. Black (#010101) canvas, gold (#D29D47) accent,
white type. All photography verified watermark-free before use.

## Goals

* Make the brand look premium and unmistakably "Black Ink" within the first
  screen: animated gold equalizer bars, serif display headline, studio photograph.
* Keep every visual asset clean (no watermarks, no third-party logos) and served
  locally from the project so nothing breaks at runtime.
* Ship one real backend path: contact requests persisted to SQLite via an API
  route, with clear success and error feedback.
* Stay responsive from 360 px to desktop, keyboard accessible, semantic HTML.

## Non-Goals

* No CMS, auth, booking, payments, admin panel, or additional routes.
* No real multilingual content; the marquee is decorative.

## Technical Plan

```
Browser (single route /)
  │  page.tsx (server component shell)
  │    ├── Navbar (sticky, blur backdrop, logo-dark.svg + waveform-gold mark)
  │    ├── Hero (animated equalizer bars, headline, CTAs, hero1.jpg card)
  │    ├── MarqueeStrip (languages, CSS animation)
  │    ├── Services (3 cards: dict1.jpg / trans1.jpg / studio1.jpg)
  │    ├── Stats (count-up on view)
  │    ├── Process (4-step timeline)
  │    ├── Gallery (hero images, type1.png accent)
  │    ├── Testimonials (3 quotes)
  │    ├── Contact (form → POST /api/contact → Prisma → SQLite, toast feedback)
  │    └── Footer (mt-auto sticky-bottom rule)
  ▼
API route /api/contact → zod-validated → Prisma Client → db/custom.db
```

* Styling: Tailwind CSS 4 with brand tokens mapped into CSS variables
  (`--bi-black`, `--bi-gold`, `--bi-white`); no indigo/blue anywhere.
* Motion: `framer-motion` `whileInView` reveals; equalizer as pure CSS keyframes;
  count-up hook with `useInView`.
* Images copied to `public/images/` and used through `next/image` with local
  files (no remote hosts at runtime).
* Data: `ContactRequest` model (id, name, email, service, message, createdAt)
  pushed to SQLite with `prisma db push`.

## Alternatives Considered

* **Remote OSS image URLs** — rejected: the rehosted links are stable, but a local
  copy removes any network dependency for the demo and keeps LCP predictable.
* **shadcn Form + react-hook-form for the contact form** — rejected for scope:
  a controlled native form with `useState` is fewer moving parts for one input
  group; validation stays zod on the API boundary.
* **Light theme with black text** — rejected in brainstorm (see brief): buries
  the brand identity.
* **CSS-only counters** — rejected: count-up on scroll reads more alive and is
  still dependency-free (one small hook).

## Detailed Implementation

1. `prisma/schema.prisma` — add `ContactRequest` model; run `bun run db:push`.
2. `src/app/api/contact/route.ts` — POST handler: parse JSON, zod-validate
   name/email/service/message, insert via Prisma, return 201; 400 on invalid,
   500 on DB error.
3. `public/images/` — copy 6 verified images (`hero-mic.jpg`, `studio-desk.jpg`,
   `transcription.jpg`, `desk-wave.jpg`, `typewriter.png`, `page-macro.jpg`).
4. `public/brand/` — copy `logo-dark.svg` (white variant), `waveform-gold.svg`,
   favicon + light-icons for metadata.
5. `src/app/layout.tsx` — fonts via `next/font/google` (Playfair Display +
   Inter), metadata title/description, dark background on `<html>`.
6. `src/app/globals.css` — brand CSS variables, gold selection color, custom
   scrollbar, marquee + equalizer keyframes.
7. `src/app/page.tsx` + `src/components/site/*` — Navbar, Hero, Equalizer,
   MarqueeStrip, Services, Stats, Process, Gallery, Testimonials, Contact,
   Footer; `Reveal` helper wrapping framer-motion.
8. `src/hooks/use-count-up.ts` — count-up on in-view.
9. `src/lib/db.ts` — existing Prisma client import.
10. Verification: `bun run lint`, then Agent Browser pass over `/` (desktop +
    mobile widths), form submit happy path, dev.log clean.

## Taste Pass (v2)

* **Date:** 2026-11-03 · **Direction:** `colour-chapters` (taste skill, seed 1621413394), brand palette and type kept
* The page was rebuilt as the "ink book": full-bleed flat chapters butted together (ink hero with the
  stacked two-ink name → three service fields, the third in gold → stepped figure tiles → accordion of
  tinted process panels → studio wall → name/quote voice blocks → gold contact chapter with the display
  address rows → footer of tiles with the returning wordmark).
* The hero photo, equalizer bars, gradient accents, glass nav, card grids and index numbers were removed
  per the no-slop house rules; copy was rewritten to match (all claims kept, quotes still disclosed as
  illustrative).
* The marquee now lists Namibian and regional languages (English, Afrikaans, Oshiwambo, Otjiherero,
  Khoekhoegowab, Silozi, Rukwangali, Rumanyo, Thimbukushu, German, San, seTswana, + 30 more) as the
  "running ink" along the hero's bottom edge.
* Redraw on record: testimonial section swapped from the pinned stage (needs client portraits that do
  not exist) to `name-block-quote-block`.
* Gate: `lint.mjs` 0 FAIL 0 WARN; `inspect.mjs` 0 FAIL at 1440/768/390 (2 defended warns: fluid type
  scale counted as many sizes; no footage after Wikimedia rate-limited the clip download).
