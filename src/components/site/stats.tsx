"use client";

import { useCountUp } from "@/hooks/use-count-up";
import { Reveal } from "./reveal";

function Figure({
  target,
  decimals = 0,
  suffix = "",
  className = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const { ref, value } = useCountUp(target);
  const shown = (value ?? target).toFixed(decimals);
  return (
    <span ref={ref} className={`t-figure font-display tabular-nums ${className}`}>
      {shown}
      {suffix}
    </span>
  );
}

/**
 * Stats: "Stepped figure tiles": three tiles that refuse to line up, the
 * tallest in the accent colour, the heading sitting in the upper notch.
 */
export function Stats() {
  return (
    <section aria-label="In figures" className="bg-[#050505] pb-2 pt-16 md:pt-0">
      <div className="frame grid grid-cols-12 gap-2">
        <Reveal className="col-span-12 self-start md:col-start-7 md:col-span-6 md:pt-14">
          <h2 className="font-display text-[clamp(26px,3vw,36px)] font-semibold text-white">
            In figures
          </h2>
        </Reveal>

        <Reveal className="col-span-12 flex h-[56vw] flex-col gap-3 bg-[#d29d47] p-6 md:col-span-6 md:h-[70svh] md:justify-between md:p-7">
          <Figure target={40} suffix="+" className="text-[#010101]" />
          <p className="max-w-[24ch] text-[17px] font-medium text-[#010101]">
            languages served, certified per pair
          </p>
        </Reveal>

        <Reveal
          delay={0.1}
          className="col-span-6 mt-8 flex h-[48vw] flex-col gap-3 bg-[#0d0b08] p-5 md:col-span-3 md:col-start-7 md:mt-[14svh] md:h-[44svh] md:justify-between md:p-6"
        >
          <Figure target={12} suffix="M+" className="text-white" />
          <p className="text-[15px] text-white">words translated</p>
        </Reveal>

        <Reveal
          delay={0.2}
          className="col-span-6 flex h-[40vw] flex-col gap-3 bg-[#171208] p-5 md:col-span-3 md:col-start-10 md:mt-[26svh] md:h-[34svh] md:justify-between md:p-6"
        >
          <Figure target={99.2} decimals={1} suffix="%" className="text-white" />
          <p className="text-[15px] text-white">accuracy rate</p>
        </Reveal>
      </div>
    </section>
  );
}
