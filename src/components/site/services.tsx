import { Reveal } from "./reveal";

const FIELDS = [
  {
    name: "Translation",
    body: "Contracts, manuals and sworn documents carried across 40+ languages by certified linguists, desktop publishing included.",
    field: "bg-[#050505] text-white",
  },
  {
    name: "Transcription",
    body: "Interviews, hearings and dictation turned into text: verbatim or summary, timestamped and verified at 99.2% accuracy.",
    field: "bg-[#0d0b08] text-white",
  },
  {
    name: "Audio Recording",
    body: "Voice-overs, dubbing and studio sessions in treated rooms, with engineers and talent at the desk, from Windhoek to anywhere.",
    field: "bg-[#d29d47] text-[#010101]",
  },
];

/**
 * Features: "Statements on colour fields": three full-bleed chapters, one
 * service each. The phrase is the heading; the explanation sits across the
 * field near the top right, so the eye travels the diagonal.
 */
export function Services() {
  return (
    <section id="services" aria-label="Services">
      {FIELDS.map((f) => (
        <div
          key={f.name}
          className={`relative flex min-h-[58svh] flex-col justify-between md:min-h-[64svh] md:justify-end ${f.field}`}
        >
          <Reveal className="frame md:absolute md:right-[var(--margin)] md:top-14 md:max-w-[30ch]">
            <p className="pt-14 text-[18px] leading-relaxed md:pt-0">{f.body}</p>
          </Reveal>
          <Reveal className="frame pb-10">
            <h2 className="t-chapter font-display">{f.name}</h2>
          </Reveal>
        </div>
      ))}
    </section>
  );
}
