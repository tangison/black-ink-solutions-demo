"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "./reveal";

const STAGES = [
  {
    name: "Share your files",
    body: "Upload audio, video or documents and tell us the language pair, the deadline and the format you need back.",
    panel: "bg-[#241a0c] text-white",
    photo: "/images/desk-wave.jpg",
    alt: "Desk with microphone, laptop showing waveforms and a notebook",
  },
  {
    name: "We match the experts",
    body: "A project lead assigns linguists and engineers who specialise in your subject: legal, medical, media or technical.",
    panel: "bg-[#453312] text-white",
    photo: "/images/transcription.jpg",
    alt: "Transcriptionist working with headphones on",
  },
  {
    name: "Production and QA",
    body: "Draft, review, verify. Every transcript and every translation is backed by a second professional before it leaves the house.",
    panel: "bg-[#6b4f1d] text-white",
    photo: "/images/studio-desk.jpg",
    alt: "Audio engineer at a treated studio desk",
  },
  {
    name: "Delivery in your format",
    body: "Timestamped transcripts, subtitled files, mastered audio, delivered through the secure channel you choose, on the day we promised.",
    panel: "bg-[#94712b] text-white",
    photo: "/images/page-macro.jpg",
    alt: "Finished printed document in warm light",
  },
];

/**
 * How it works: "Accordion of tinted panels": four stages reading dark to
 * light; a sliver shows only its name, an open panel carries the copy and
 * photograph. Order is carried by colour and position, not numbers.
 */
export function Process() {
  const [open, setOpen] = useState(0);

  return (
    <section id="process" aria-label="How it works" className="bg-[#050505] py-28 md:py-40">
      <div className="frame grid grid-cols-12 gap-6">
        <Reveal className="col-span-12 md:col-span-5">
          <h2 className="t-heading font-display text-white">From voice to ink</h2>
        </Reveal>
        <Reveal delay={0.1} className="col-span-12 md:col-start-7 md:col-span-6">
          <p className="max-w-[46ch] text-lg text-white">
            Four moves, one team. Send the files. The rest is our ink: matched
            linguists, production, QA and a delivery you can hold.
          </p>
        </Reveal>
      </div>

      {/* desktop accordion */}
      <div
        role="group"
        aria-label="Process stages"
        className="frame mt-16 hidden h-[520px] md:flex"
      >
        {STAGES.map((s, i) => {
          const isOpen = open === i;
          return (
            <button
              key={s.name}
              type="button"
              onClick={() => setOpen(i)}
              aria-expanded={isOpen}
              className={`relative h-full overflow-hidden text-left transition-[flex-basis] duration-[450ms] ease-out ${s.panel}`}
              style={{ flexBasis: isOpen ? "58%" : "14%", flexGrow: 0, flexShrink: 0 }}
            >
              {isOpen ? (
                <span className="absolute inset-0 flex">
                  <span className="flex w-1/2 flex-col justify-between p-7">
                    <span className="font-display text-[clamp(28px,3.4vw,40px)] font-bold leading-[1.02] tracking-tight">
                      {s.name}
                    </span>
                    <span className="block max-w-[36ch] text-lg">{s.body}</span>
                  </span>
                  <span className="relative h-full w-1/2">
                    <Image
                      src={s.photo}
                      alt={s.alt}
                      fill
                      sizes="30vw"
                      className="object-cover"
                    />
                  </span>
                </span>
              ) : (
                <span
                  className="absolute bottom-6 left-6 text-[20px] font-bold [writing-mode:vertical-rl] rotate-180"
                  aria-hidden
                >
                  {s.name}
                </span>
              )}
              <span className="sr-only">{isOpen ? s.body : `Open stage: ${s.name}`}</span>
            </button>
          );
        })}
      </div>

      {/* phone: vertical bars, dark to light */}
      <div className="frame mt-12 flex flex-col gap-1.5 md:hidden">
        {STAGES.map((s, i) => {
          const isOpen = open === i;
          return (
            <div key={s.name} className={`${s.panel}`}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-expanded={isOpen}
                className="flex h-16 w-full items-center justify-between px-5 text-left text-lg font-bold"
              >
                {s.name}
                <span aria-hidden className="text-sm opacity-70">
                  {isOpen ? "–" : "+"}
                </span>
              </button>
              {isOpen && (
                <div className="px-5 pb-6">
                  <p className="max-w-[40ch] text-[17px]">{s.body}</p>
                  <div className="relative mt-5 aspect-[16/9] w-full">
                    <Image src={s.photo} alt={s.alt} fill sizes="100vw" className="object-cover" />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
