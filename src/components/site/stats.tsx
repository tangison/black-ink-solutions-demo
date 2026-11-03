"use client";

import { Reveal } from "./reveal";
import { useCountUp } from "@/hooks/use-count-up";

function Stat({
  target,
  decimals = 0,
  suffix,
  label,
}: {
  target: number;
  decimals?: number;
  suffix: string;
  label: string;
}) {
  const { ref, value } = useCountUp(target);
  return (
    <div className="text-center">
      <p className="font-display text-4xl font-bold text-[#d29d47] sm:text-5xl">
        <span ref={ref}>{value.toFixed(decimals)}</span>
        {suffix}
      </p>
      <p className="mt-2 text-xs tracking-[0.18em] text-muted-foreground uppercase sm:text-sm">
        {label}
      </p>
    </div>
  );
}

export function Stats() {
  return (
    <section
      aria-label="Company statistics"
      className="border-y border-border bg-[#080706] bg-radial-gold py-16"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        <Reveal delay={0}>
          <Stat target={40} suffix="+" label="Languages" />
        </Reveal>
        <Reveal delay={0.1}>
          <Stat target={12} suffix="M+" label="Words translated" />
        </Reveal>
        <Reveal delay={0.2}>
          <Stat target={99.2} decimals={1} suffix="%" label="Accuracy rate" />
        </Reveal>
        <Reveal delay={0.3}>
          <Stat target={850} suffix="+" label="Studios recorded" />
        </Reveal>
      </div>
    </section>
  );
}
