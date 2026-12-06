# Black Ink Solutions — Demo Marketing Site

A single-page marketing site for **Black Ink Solutions** (Translation, Transcription
& Audio Recording), built as a demo through the Elephant & Goldfish Model flow
(`concepts_brief.md` → `design_draft.md`).

Ink-black canvas (`#010101`), gold accent (`#D29D47`), white type, animated
waveform equalizer — with watermark-free studio photography served locally.

## Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS 4** with brand tokens, shadcn/ui components
- **Framer Motion** reveals, CSS equalizer/marquee, count-up stats
- **Prisma + SQLite** — contact requests persisted via `POST /api/contact`
  (zod-validated; degrades gracefully on read-only serverless filesystems)

## Run locally

```bash
bun install          # or npm install — runs `prisma generate` via postinstall
bun run db:push      # create/update the SQLite database (db/custom.db)
bun run dev          # http://localhost:3000
```

## Sections

Hero (animated equalizer) → language marquee → services → count-up stats →
4-step process → studio gallery → testimonials → contact form → footer.

## Deployment

- **Vercel:** `bash scripts/deploy-vercel.sh <VERCEL_TOKEN> [--prod]`
- **GitHub:** `bash scripts/push-to-github.sh <GITHUB_TOKEN> [repo-name] [--private]`

The contact form writes to SQLite locally. On serverless hosts the insert is
best-effort: requests are still accepted (`202`) when the filesystem is
read-only, so the demo never shows a false error.

> Demo site — company, quotes and contact details are illustrative.

---

## Built by Tangison

Demo website designed and built by [Tangison](https://tangison.com) — Tangison Studio, Windhoek, Namibia.

**Website:** [tangison.com](https://tangison.com) · **Studio:** [studio.tangison.com](https://studio.tangison.com)
