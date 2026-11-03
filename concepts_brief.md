# Black Ink Solutions — Demo Marketing Site

* **Author:** Z.ai (GLM) via EGM flow
* **Date:** 2026-11-04

## Overview

Black Ink Solutions (brand kit supplied: logo, icon, waveform mark, palette) offers
three services: **Translation, Transcription & Audio Recording**. The task is a
single-page demo marketing site that shows the brand at its best: ink black
(#010101) canvas, gold (#D29D47) accents, white type, and the gold waveform motif.
The site must be visual (photography, motion, counters) and use only
watermark-free stock photography, verified by eye before embedding.

## Analysis

* The brand palette is only three colors, so the site leans on photography with
  warm golden light and generous black space; every other shade must be a tint
  of gold or a neutral gray derived from black.
* The supplied logo files come in light/dark variants; the light variant is the
  one that reads on a black background. The waveform icon gives a natural
  animated-hero hook (animated equalizer bars).
* Stock-photo search results were heavily polluted with watermarked previews
  (Shutterstock, Alamy, Dreamstime, Unsplash+ tiles). Each candidate had to be
  opened and inspected; six clean images survived.
* A demo site still needs one real fullstack path to feel honest: a contact
  request form that persists to SQLite through an API route, with toast feedback.

## Goals vs. Non-Goals

* **In-Scope Goals:** Single-route Next.js 16 page; sticky nav; animated hero with
  equalizer; services (3 cards with photos); stats with count-up; 4-step process
  timeline; gallery strip; testimonials; contact form persisted via Prisma/SQLite;
  footer stuck to viewport bottom; fully responsive; brand-exact colors.
* **Out-of-Scope Non-Goals:** No CMS, no auth, no multi-language i18n, no real
  payment/booking, no additional routes, no admin panel.

## Alternatives Weighed

* **Light/white theme** — rejected: the brand is literally "Black Ink"; a white
  site would bury the identity and the gold accent.
* **Team photos section** — rejected: every clean candidate carried tiled
  watermarks or third-party branding; stats + studio photography carry credibility
  instead.
* **Pure landing template with gradient blobs** — rejected: the brand has a strong
  waveform motif; real photography plus motion reads more premium than abstract
  gradients.
* **Multi-page site (services, about, contact)** — rejected: demo scope and the
  preview environment expose only the `/` route; a single scroll narrative works
  better for a demo.

## Key Decisions & Staging for Next Steps

* Dark theme only; gold used as accent (buttons, rules, numerals), never as body
  text color on black below AA-large sizes.
* Type pairing: a display serif (Playfair Display) for headlines — ink/editorial
  feel — with Inter for UI/body.
* Motion: Framer Motion `whileInView` reveals, CSS equalizer bars in the hero,
  count-up stats, marquee language strip.
* Images served locally from `public/images` (downloaded, verified copies) so the
  demo does not depend on remote hosts at runtime.
* Contact form → `POST /api/contact` → Prisma `ContactRequest` model → SQLite;
  success/failure surfaced with toasts.
