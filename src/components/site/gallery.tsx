import Image from "next/image";
import { Reveal } from "./reveal";

const ROWS: Array<{ height: string; tiles: Array<{ src: string; alt: string; basis: string; caption: string; medium: string; drift?: boolean }> }> = [
  {
    height: "h-[220px] md:h-[240px]",
    tiles: [
      { src: "/images/hero-mic.jpg", alt: "Studio condenser microphone in golden light", basis: "42%", caption: "Voice sessions", medium: "Treated rooms", drift: true },
      { src: "/images/studio-desk.jpg", alt: "Audio engineer working at a studio desk", basis: "24%", caption: "Mastering", medium: "In house" },
      { src: "/images/transcription.jpg", alt: "Transcriptionist listening with headphones", basis: "34%", caption: "Transcription", medium: "Line by line" },
    ],
  },
  {
    height: "h-[280px] md:h-[360px]",
    tiles: [
      { src: "/images/desk-wave.jpg", alt: "Laptop showing audio waveforms beside a microphone", basis: "55%", caption: "Waveforms", medium: "Before breakfast" },
      { src: "/images/typewriter.png", alt: "Vintage typewriter glowing in the dark", basis: "45%", caption: "Where the ink began", medium: "Sworn documents" },
    ],
  },
  {
    height: "h-[160px] md:h-[200px]",
    tiles: [
      { src: "/images/page-macro.jpg", alt: "Finished printed pages in warm light", basis: "100%", caption: "Delivery", medium: "On the day we promised" },
    ],
  },
];

/**
 * Work: "Giant title, uneven wall": one huge title, then photographs packed
 * into rows of differing heights whose tile edges never line up.
 */
export function Gallery() {
  return (
    <section id="work" aria-label="The studio" className="bg-[#0a0806] py-28 md:py-40">
      <div className="frame">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="t-chapter font-display uppercase text-white">The studio</h2>
          <a
            href="#contact"
            className="text-[15px] font-medium text-white underline underline-offset-4 hover:text-[#d29d47]"
          >
            Start a project
          </a>
        </Reveal>

        <div className="mt-10 flex flex-col gap-2">
          {ROWS.map((row, ri) => (
            <Reveal key={ri} delay={ri * 0.08}>
              <div className={`group/row flex w-full gap-2 ${row.height}`}>
                {row.tiles.map((t) => (
                  <figure
                    key={t.src}
                    className="group/tile relative flex min-w-0 flex-col"
                    style={{ flexBasis: t.basis, flexGrow: 1 }}
                  >
                    <div className="relative w-full flex-1 overflow-hidden">
                      <Image
                        src={t.src}
                        alt={t.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={`object-cover transition-opacity duration-300 group-hover/row:opacity-70 group-hover/tile:opacity-100 ${
                          t.drift ? "drift" : ""
                        }`}
                      />
                    </div>
                    <figcaption className="mt-1.5 flex justify-between text-[13px] text-white/65">
                      <span>{t.caption}</span>
                      <span>{t.medium}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
