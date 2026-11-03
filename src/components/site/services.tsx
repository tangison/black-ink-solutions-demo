"use client";

import Image from "next/image";
import { ArrowUpRight, FileText, Languages, Mic } from "lucide-react";
import { Reveal } from "./reveal";

const services = [
  {
    icon: Languages,
    image: "/images/page-macro.jpg",
    alt: "Close-up of printed words on a book page in warm light",
    title: "Translation",
    tagline: "Meaning that survives the journey",
    body: "Certified linguists translate contracts, marketing, subtitles and technical documentation — with subject-matter review built into every job.",
    points: ["40+ language pairs", "Certified & sworn translators", "Desktop publishing included"],
  },
  {
    icon: FileText,
    image: "/images/transcription.jpg",
    alt: "Person wearing headphones working on a laptop",
    title: "Transcription",
    tagline: "Every pause, every word, on record",
    body: "Interviews, court hearings, medical dictation and focus groups returned as clean, timestamped verbatim or summary transcripts.",
    points: ["99.2% verified accuracy", "Timestamped & verbatim styles", "Confidential by default"],
  },
  {
    icon: Mic,
    image: "/images/studio-desk.jpg",
    alt: "Podcast microphone and headphones in a treated studio",
    title: "Audio Recording",
    tagline: "Studio-grade sound, end to end",
    body: "Voice-over sessions, podcasts and multi-language dubbing recorded in treated studios with professional engineers at the desk.",
    points: ["Treated studios & remote taping", "Voice-over in 40+ languages", "Mastering & mastering deliverables"],
  },
];

export function Services() {
  return (
    <section id="services" aria-label="Services" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold tracking-[0.25em] text-[#d29d47] uppercase">
          What we do
        </p>
        <h2 className="font-display mt-3 text-4xl font-bold sm:text-5xl">
          Three crafts.
          <span className="text-gold-gradient italic"> One ink.</span>
        </h2>
        <p className="mt-4 text-muted-foreground">
          Language work is detail work. Everything we take in — spoken or written —
          comes back exact, on time, and ready to use.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.12} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-[#d29d47]/60 hover:shadow-[0_24px_60px_-24px_rgba(210,157,71,0.4)]">
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                <span className="absolute bottom-3 left-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#d29d47] text-[#010101] shadow-lg">
                  <s.icon className="h-5 w-5" aria-hidden />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-bold">{s.title}</h3>
                <p className="mt-1 text-sm font-medium text-[#d29d47]">{s.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>

                <ul className="mt-5 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-foreground/85">
                      <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#d29d47]" />
                      {p}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-[#d29d47] transition-colors hover:text-[#e0b05a]"
                  aria-label={`Get a quote for ${s.title}`}
                >
                  Start with {s.title}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
