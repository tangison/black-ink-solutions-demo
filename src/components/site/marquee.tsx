const LANGS = [
  "English", "Español", "Français", "Deutsch", "中文", "日本語",
  "العربية", "Português", "Русский", "Kiswahili", "Italiano", "한국어",
  "हिन्दी", "Türkçe", "Nederlands", "Polski",
];

export function MarqueeStrip() {
  const row = [...LANGS, ...LANGS];
  return (
    <section
      aria-label="Languages we support"
      className="marquee-paused overflow-hidden border-y border-border bg-[#0d0c0a] py-5"
    >
      <div className="animate-marquee flex w-max items-center gap-10 pr-10">
        {row.map((lang, i) => (
          <span key={`${lang}-${i}`} className="flex items-center gap-10">
            <span className="font-display text-lg italic text-foreground/85">
              {lang}
            </span>
            <span className="flex items-end gap-[2px]" aria-hidden>
              <span className="eq-bar h-2 w-[2px] rounded-full bg-[#d29d47]/70" style={{ animationDuration: "0.8s" }} />
              <span className="eq-bar h-3 w-[2px] rounded-full bg-[#d29d47]" style={{ animationDelay: "0.2s" }} />
              <span className="eq-bar h-2 w-[2px] rounded-full bg-[#d29d47]/70" style={{ animationDelay: "0.4s" }} />
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
