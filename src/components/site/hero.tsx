"use client";

import { ArrowRight } from "lucide-react";

const LANGUAGES = [
  "English",
  "Afrikaans",
  "Oshiwambo",
  "Otjiherero",
  "Khoekhoegowab",
  "Silozi",
  "Rukwangali",
  "Rumanyo",
  "Thimbukushu",
  "German",
  "San",
  "seTswana",
  "+ 30 more",
];

/**
 * The running ink: languages of Namibia and the region, looping along the
 * bottom edge of the hero field. Pure CSS, so it runs without JS too.
 */
export function MarqueeStrip() {
  const row = (key: string) => (
    <div key={key} className="flex shrink-0 items-center" aria-hidden={key === "b"}>
      {LANGUAGES.map((l) => (
        <span key={l} className="flex items-center whitespace-nowrap">
          <span className="px-5 text-[15px] font-medium text-[#d29d47]">{l}</span>
          <span aria-hidden className="text-[15px] text-white/50">
            ·
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div aria-label="Languages we work in" className="marquee-paused overflow-hidden py-5">
      <div className="animate-marquee flex w-max">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}

const CRAFTS: Array<[string, string]> = [
  ["Translation", "#services"],
  ["Transcription", "#services"],
  ["Audio Recording", "#services"],
];

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Black Ink Solutions, translation, transcription and audio recording"
      className="relative flex min-h-[100svh] flex-col bg-[#010101]"
    >
      {/* the name, stacked in two inks */}
      <h1 className="t-display frame mt-[16svh] font-display md:mt-[14svh]">
        <span className="mask-line">
          <span className="block text-white">BLACK</span>
        </span>
        <span className="mask-line">
          <span className="block text-[#d29d47]">INK</span>
        </span>
      </h1>

      {/* the three crafts, closing the right side of the field */}
      <div className="frame fade-up mt-10 flex flex-col items-start gap-1 md:absolute md:right-[var(--margin)] md:top-[38%] md:items-end">
        {CRAFTS.map(([label, href]) => (
          <a
            key={label}
            href={href}
            className="font-display text-2xl font-semibold text-white underline-offset-8 hover:text-[#d29d47] hover:underline md:text-[28px]"
          >
            {label}
          </a>
        ))}
      </div>

      {/* supporting sentence, bottom-right on desktop, bottom-left on phone */}
      <div className="frame mt-auto grid grid-cols-12 pb-8">
        <div className="fade-up col-span-12 md:col-start-8 md:col-span-5 md:text-right">
          <p className="text-lg text-white md:ml-auto md:max-w-[30ch]">
            Translation, transcription and audio recording. Every word, perfectly
            captured, from Windhoek to anywhere.
          </p>
          <a
            href="#contact"
            className="mt-5 inline-flex h-12 items-center gap-2 bg-[#d29d47] px-6 text-base font-semibold text-[#010101] md:hidden"
          >
            Start a project <ArrowRight className="h-5 w-5" aria-hidden />
          </a>
        </div>
      </div>

      {/* the running ink: Namibian and regional languages */}
      <MarqueeStrip />
    </section>
  );
}
