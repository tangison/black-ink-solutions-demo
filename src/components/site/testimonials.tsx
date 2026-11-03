import { Quote, Star } from "lucide-react";
import { Reveal } from "./reveal";

const quotes = [
  {
    text: "They transcribed 60 hours of deposition audio in four days — timestamped, verbatim, flawless. Our paralegals stopped double-checking because there was nothing to catch.",
    name: "Dana Whitmore",
    role: "Managing Partner, Whitmore & Hale LLP",
  },
  {
    text: "Our documentary needed interviews from six countries turned around in two languages. Black Ink handled the transcription, translation and dubbing without losing a nuance.",
    name: "Marco Oyelaran",
    role: "Series Producer, Northlane Media",
  },
  {
    text: "The studio sessions sounded broadcast-ready the moment the files landed. Equalized, mastered, and the voice talent direction was spot on.",
    name: "Priya Raghavan",
    role: "Audio Director, Copperfield Games",
  },
];

export function Testimonials() {
  return (
    <section id="voices" aria-label="Client testimonials" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold tracking-[0.25em] text-[#d29d47] uppercase">
          Client voices
        </p>
        <h2 className="font-display mt-3 text-4xl font-bold sm:text-5xl">
          Ink that dried <em className="text-gold-gradient italic">on time</em>
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {quotes.map((q, i) => (
          <Reveal key={q.name} delay={i * 0.12} className="h-full">
            <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-colors hover:border-[#d29d47]/50">
              <Quote aria-hidden className="h-7 w-7 text-[#d29d47]" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                &ldquo;{q.text}&rdquo;
              </blockquote>
              <div
                aria-label="Rated 5 out of 5"
                className="mt-5 flex gap-1 text-[#d29d47]"
              >
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-current" aria-hidden />
                ))}
              </div>
              <figcaption className="mt-4 border-t border-border pt-4">
                <p className="font-semibold">{q.name}</p>
                <p className="text-xs text-muted-foreground">{q.role}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
