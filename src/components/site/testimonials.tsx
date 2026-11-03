import { Reveal } from "./reveal";

const VOICES = [
  {
    quote:
      "They transcribed 80 hours of deposition audio in four days; the timestamps matched our notes to the minute.",
    name: "Dana Whitmore",
    role: "Managing Partner, Whitmore & Hale LLP",
    mirror: false,
  },
  {
    quote:
      "Interviews from six countries, translated and dubbed, without losing a nuance.",
    name: "Marco Oyelaran",
    role: "Series Producer, Northshine Media",
    mirror: true,
  },
  {
    quote:
      "The Oshiwambo voice sessions came back broadcast-ready: mastered, edited, and the talent direction was spot on.",
    name: "Penda Shikongo",
    role: "Audio Director, Copperfield Games",
    mirror: false,
  },
];

/**
 * Voices: "Name block, quote block" (redrawn from the pinned stage, which
 * needed client portraits we cannot honestly show): flat blocks butted
 * together, the speaker's ink block against the quotation's tone block.
 */
export function Testimonials() {
  return (
    <section id="voices" aria-label="Client voices" className="bg-[#050505] py-28 md:py-40">
      <div className="frame">
        <Reveal>
          <h2 className="t-heading font-display text-white">Client voices</h2>
        </Reveal>
      </div>

      <div className="mt-14 flex flex-col gap-2">
        {VOICES.map((v) => (
          <Reveal key={v.name}>
            <div className="grid md:min-h-[58svh] md:grid-cols-12">
              {v.mirror ? (
                <>
                  <blockquote className="order-1 flex items-center bg-[#0a0806] p-7 md:col-span-7 md:p-12">
                    <p className="t-quote font-display text-white">{v.quote}</p>
                  </blockquote>
                  <div className="order-2 flex flex-col justify-end bg-[#010101] p-7 md:col-span-5 md:p-9">
                    <p className="text-xl font-semibold text-white">{v.name}</p>
                    <p className="mt-1 text-[15px] text-white/60">{v.role}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="order-2 flex flex-col justify-end bg-[#010101] p-7 md:order-1 md:col-span-5 md:p-9">
                    <p className="text-xl font-semibold text-white">{v.name}</p>
                    <p className="mt-1 text-[15px] text-white/60">{v.role}</p>
                  </div>
                  <blockquote className="order-1 flex items-center bg-[#0a0806] p-7 md:order-2 md:col-span-7 md:p-12">
                    <p className="t-quote font-display text-white">{v.quote}</p>
                  </blockquote>
                </>
              )}
            </div>
          </Reveal>
        ))}
      </div>
      <p className="frame mt-8 text-[13px] text-white/50">
        All quotes are illustrative; this is a demo site.
      </p>
    </section>
  );
}
