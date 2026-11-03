"use client";

import Image from "next/image";
import { Reveal } from "./reveal";

const shots = [
  {
    src: "/images/hero-mic.jpg",
    alt: "Condenser microphone in golden studio light",
    caption: "Voice sessions, treated rooms",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/typewriter.png",
    alt: "Vintage typewriter glowing in the dark",
    caption: "Where the ink began",
    span: "",
  },
  {
    src: "/images/transcription.jpg",
    alt: "Transcriptionist working with headphones on",
    caption: "Listening, line by line",
    span: "",
  },
  {
    src: "/images/desk-wave.jpg",
    alt: "Desk setup with microphone, laptop showing waveforms and a notebook",
    caption: "Waveforms before breakfast",
    span: "md:col-span-2",
  },
];

export function Gallery() {
  return (
    <section
      id="work"
      aria-label="Studio gallery"
      className="border-y border-border bg-[#080706] py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#d29d47] uppercase">
              Inside the studio
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold sm:text-5xl">
              The room where it&apos;s <em className="text-gold-gradient italic">recorded</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            A look at the desks, rooms and machines our linguists and engineers
            work with every day.
          </p>
        </Reveal>

        <div className="mt-12 grid auto-rows-[220px] gap-4 sm:grid-cols-2 md:grid-cols-4">
          {shots.map((s, i) => (
            <Reveal key={s.src} delay={i * 0.1} className={s.span}>
              <figure className="group relative h-full w-full overflow-hidden rounded-2xl border border-border">
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-[#010101]/85 via-transparent to-transparent opacity-80"
                />
                <figcaption className="absolute bottom-4 left-4 translate-y-2 text-sm font-medium text-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <span aria-hidden className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#d29d47]" />
                  {s.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
