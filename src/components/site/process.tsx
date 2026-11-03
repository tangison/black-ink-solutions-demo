import { Reveal } from "./reveal";

const steps = [
  {
    n: "01",
    title: "Share your files",
    body: "Upload audio, video or documents through our secure intake. Tell us the language pair, the deadline and the format you need back.",
  },
  {
    n: "02",
    title: "We match the experts",
    body: "A project lead assembles linguists and engineers who know your subject — legal, medical, media or technical.",
  },
  {
    n: "03",
    title: "Production & QA",
    body: "Draft, review, verify. Every transcript is proofed against the audio and every translation is back-translated before it leaves the house.",
  },
  {
    n: "04",
    title: "Delivery in your format",
    body: "Timestamped documents, subtitle files, mastered audio — delivered through the secure channel you choose, on the day we promised.",
  },
];

export function Process() {
  return (
    <section id="process" aria-label="Our process" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <Reveal className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.25em] text-[#d29d47] uppercase">
          How it works
        </p>
        <h2 className="font-display mt-3 text-4xl font-bold sm:text-5xl">
          From first take to final draft
        </h2>
      </Reveal>

      <ol className="mt-14 grid gap-10 md:grid-cols-2 xl:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.n}>
            <Reveal delay={i * 0.12} className="relative h-full">
              <div className="relative h-full rounded-2xl border border-border bg-card p-6">
                <span
                  aria-hidden
                  className="font-display text-5xl font-bold text-[#d29d47]/25 transition-colors"
                >
                  {s.n}
                </span>
                <h3 className="font-display mt-3 text-xl font-bold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                {i < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute top-1/2 -right-5 hidden h-px w-10 bg-gradient-to-r from-[#d29d47]/60 to-transparent xl:block"
                  />
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
