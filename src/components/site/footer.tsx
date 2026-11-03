"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./reveal";

function WindhoekTime() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Africa/Windhoek",
    });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className="text-[15px] text-white/60">
      {time ? `CAT · ${time} local` : "Central Africa Time"}
    </p>
  );
}

/**
 * Footer: "A footer of tiles": the last two rows of the board, every cell
 * used, the wordmark returning large and one accent tile to leave by.
 */
export function Footer() {
  return (
    <footer className="mt-auto bg-[#050505] p-2 pt-16 md:p-3 md:pt-24">
      <Reveal>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-12">
          {/* statement + legal */}
          <div className="col-span-2 flex min-h-[180px] flex-col justify-between bg-[#0d0b08] p-6 md:col-span-4 md:min-h-[220px]">
            <p className="font-display text-2xl font-semibold leading-tight text-white">
              Every word, perfectly captured.
            </p>
            <p className="text-[13px] leading-relaxed text-white/55">
              © 2026 Black Ink Solutions, demo site. Quotes, figures and the
              address are illustrative. Photography: stock, served locally.
            </p>
          </div>

          {/* navigation */}
          <nav aria-label="Footer" className="col-span-1 bg-[#0a0806] p-6 md:col-span-3 md:min-h-[220px]">
            <ul className="space-y-3 text-base">
              {[
                ["Services", "#services"],
                ["Process", "#process"],
                ["Studio", "#work"],
                ["Voices", "#voices"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="text-white underline-offset-4 hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* city + local time */}
          <div className="col-span-2 flex flex-col justify-between bg-[#0a0806] p-6 md:col-span-2 md:min-h-[220px]">
            <p className="font-display text-2xl font-semibold text-white">Windhoek</p>
            <WindhoekTime />
          </div>

          {/* email */}
          <div className="col-span-1 flex flex-col justify-end bg-[#0d0b08] p-6 md:col-span-3 md:min-h-[220px]">
            <a
              href="mailto:hello@blackinksolutions.example"
              className="break-all text-lg text-white underline underline-offset-4 hover:text-[#d29d47]"
            >
              hello@blackinksolutions.example
            </a>
          </div>
        </div>

        <div className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-12">
          {/* the wordmark, returning large */}
          <div className="col-span-2 flex h-[180px] items-center justify-center bg-[#010101] md:col-span-8 md:h-[320px]">
            <p
              aria-label="Black Ink Solutions"
              className="t-chapter text-center font-display uppercase text-white"
            >
              Black Ink
            </p>
          </div>

          {/* accent tile: the way out */}
          <a
            href="mailto:hello@blackinksolutions.example"
            className="group col-span-2 flex h-[140px] flex-col justify-between bg-[#d29d47] p-6 md:col-span-4 md:h-[320px]"
          >
            <span className="font-display text-[clamp(24px,2.2vw,32px)] font-bold text-[#010101]">
              Start yours
            </span>
            <span className="self-end text-[#010101] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              <ArrowUpRight className="h-12 w-12" strokeWidth={2} aria-hidden />
            </span>
            <span className="sr-only">Email Black Ink Solutions</span>
          </a>
        </div>
      </Reveal>
    </footer>
  );
}
