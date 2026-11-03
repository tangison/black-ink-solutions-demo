import { Reveal } from "./reveal";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-[#050505]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <img
                src="/brand/blackink-logo-dark.svg"
                alt="Black Ink Solutions logo"
                className="h-12 w-auto"
              />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Translation, transcription and audio recording — handled by people
                who sweat the details, delivered when we said we would.
              </p>
            </div>

            <nav aria-label="Footer navigation">
              <h3 className="text-xs font-semibold tracking-[0.2em] text-[#d29d47] uppercase">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  ["#services", "Services"],
                  ["#process", "Process"],
                  ["#work", "Studio"],
                  ["#voices", "Client voices"],
                  ["#contact", "Contact"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <a href={href} className="text-muted-foreground transition-colors hover:text-[#d29d47]">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.2em] text-[#d29d47] uppercase">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                <li>Translation · 40+ languages</li>
                <li>Transcription · verbatim & summary</li>
                <li>Audio recording · studios & remote</li>
                <li>Subtitling & voice-over</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
            <p>© 2026 Black Ink Solutions. Demo site — all client quotes are illustrative.</p>
            <p className="flex items-center gap-2">
              <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-[#d29d47]" />
              Every word, perfectly captured.
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
