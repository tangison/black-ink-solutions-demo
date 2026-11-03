"use client";

import { useState } from "react";
import { X } from "lucide-react";

const LINKS: Array<[string, string]> = [
  ["Services", "#services"],
  ["Process", "#process"],
  ["Studio", "#work"],
  ["Voices", "#voices"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="frame flex items-center justify-between py-6">
        <a
          href="#top"
          aria-label="Black Ink Solutions, home"
          className="font-display text-xl font-bold tracking-tight text-white"
        >
          Black Ink <span className="font-medium text-white/60">Solutions</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-[15px] font-medium text-white underline-offset-4 hover:underline"
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex h-11 items-center bg-[#d29d47] px-5 text-[15px] font-semibold text-[#010101] hover:bg-[#e0b05a]"
          >
            Start a project
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="text-[15px] font-medium text-white underline-offset-4 hover:underline md:hidden"
        >
          Menu
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-30 flex flex-col bg-[#010101] p-6"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-xl font-bold text-white">Black Ink</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="p-2 text-white"
            >
              <X className="h-6 w-6" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-16 flex flex-col gap-8">
            {[...LINKS, ["Contact", "#contact"] as [string, string]].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="font-display text-4xl font-bold text-white"
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex h-12 w-fit items-center bg-[#d29d47] px-6 text-base font-semibold text-[#010101]"
            >
              Start a project
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
