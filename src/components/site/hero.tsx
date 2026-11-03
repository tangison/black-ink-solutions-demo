"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const BARS = 48;

// Round to 2 decimals: identical strings on server & client prevent
// React hydration mismatches on float inline styles.
const barStyle = (i: number) => ({
  height: `${(18 + Math.abs(Math.sin(i * 1.7)) * 78).toFixed(2)}%`,
  animationDelay: `${((i % 12) * 0.09).toFixed(2)}s`,
  animationDuration: `${(0.9 + (i % 5) * 0.14).toFixed(2)}s`,
});

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="bg-radial-gold relative flex min-h-screen items-center overflow-hidden pt-24 pb-40"
    >
      {/* faint ink texture lines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #d29d47 0 1px, transparent 1px 120px)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
        {/* Copy */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#d29d47] uppercase"
          >
            <span className="flex items-end gap-[3px]" aria-hidden>
              <span className="eq-bar inline-block h-3 w-[3px] rounded-full bg-[#d29d47]" style={{ animationDuration: "0.9s" }} />
              <span className="eq-bar inline-block h-3 w-[3px] rounded-full bg-[#d29d47]" style={{ animationDelay: "0.15s" }} />
              <span className="eq-bar inline-block h-3 w-[3px] rounded-full bg-[#d29d47]" style={{ animationDelay: "0.3s" }} />
            </span>
            Translation · Transcription · Audio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl leading-[1.05] font-bold text-balance sm:text-6xl xl:text-7xl"
          >
            Every word,
            <br />
            <em className="text-gold-gradient font-semibold italic">perfectly</em> captured.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            Black Ink Solutions turns speech into text and text into any language.
            From courtrooms to podcasts, our linguists and engineers keep your
            message exact — in more than 40 languages.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button
              asChild
              size="lg"
              className="h-12 bg-[#d29d47] px-7 text-base font-semibold text-[#010101] shadow-[0_10px_40px_-10px_rgba(210,157,71,0.6)] hover:bg-[#e0b05a]"
            >
              <a href="#contact">
                Start a Project <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-border bg-transparent px-7 text-base text-foreground hover:bg-secondary hover:text-foreground"
            >
              <a href="#services">
                <PlayCircle className="mr-1 h-4 w-4 text-[#d29d47]" />
                See how it works
              </a>
            </Button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-6"
          >
            {[
              ["40+", "Languages"],
              ["15 yrs", "In the business"],
              ["99.2%", "Accuracy rate"],
            ].map(([v, k]) => (
              <div key={k}>
                <dt className="sr-only">{k}</dt>
                <dd className="font-display text-2xl font-bold text-[#d29d47] sm:text-3xl">
                  {v}
                </dd>
                <dd className="mt-1 text-xs tracking-wide text-muted-foreground uppercase">
                  {k}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="gold-glow relative aspect-[4/5] overflow-hidden rounded-2xl border border-border">
            <Image
              src="/images/hero-mic.jpg"
              alt="Studio condenser microphone lit in warm gold light"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-[#010101]/70 via-transparent to-transparent"
            />
          </div>

          {/* floating chips */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="absolute -bottom-6 -left-4 rounded-xl border border-border bg-[#0d0c0a]/95 px-5 py-4 shadow-xl backdrop-blur sm:-left-8"
          >
            <p className="font-display text-2xl font-bold text-[#d29d47]">12M+</p>
            <p className="text-xs text-muted-foreground">words translated</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="absolute -top-5 -right-3 rounded-xl border border-border bg-[#0d0c0a]/95 px-5 py-4 shadow-xl backdrop-blur sm:-right-6"
          >
            <p className="flex items-center gap-2 font-display text-2xl font-bold text-[#d29d47]">
              24<span className="text-sm font-medium text-foreground">h</span>
            </p>
            <p className="text-xs text-muted-foreground">rush turnaround</p>
          </motion.div>
        </motion.div>
      </div>

      {/* equalizer floor */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 z-0 flex h-28 items-end justify-between gap-[2px] px-2 opacity-60 sm:px-6"
      >
        {Array.from({ length: BARS }).map((_, i) => (
          <span
            key={i}
            className="eq-bar w-full rounded-t-full bg-gradient-to-t from-[#d29d47]/10 via-[#d29d47]/55 to-[#d29d47]"
            style={barStyle(i)}
          />
        ))}
      </div>
    </section>
  );
}
