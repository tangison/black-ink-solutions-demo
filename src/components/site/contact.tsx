"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Reveal } from "./reveal";

const SERVICE_OPTIONS = ["Translation", "Transcription", "Audio Recording", "Not sure yet"];

const ROWS: Array<{ text: string; href?: string }> = [
  { text: "hello@blackinksolutions.example", href: "mailto:hello@blackinksolutions.example", small: true },
  { text: "Studio 4, 18 Sam Nujoma Road" },
  { text: "Windhoek, Namibia" },
  { text: "Mon–Fri 08:00–18:00 · rush desk 24/7" },
];

export function Contact() {
  const { toast } = useToast();
  const [pending, setPending] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [service, setService] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    setPending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, service }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };

      if (res.ok && data.ok) {
        toast({
          title: "Request received",
          description: "Thank you. A project lead will reply within one business day.",
        });
        setForm({ name: "", email: "", message: "" });
        setService("");
      } else {
        toast({
          title: "Could not send request",
          description: data.error ?? "Please check the fields and try again.",
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Network error",
        description: "We could not reach the server. Please try again.",
        variant: "destructive",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <section id="contact" aria-label="Contact" className="bg-[#d29d47] text-[#010101]">
      {/* the address, in display rows */}
      <div className="frame pt-24 md:pt-36">
        <Reveal>
          <h2 className="t-heading max-w-[14ch] font-display">
            Tell us what needs capturing
          </h2>
        </Reveal>
        <div className="mt-12">
          {ROWS.map((r, i) => (
            <Reveal key={r.text} delay={i * 0.05}>
              <div className={`-mx-[var(--margin)] px-[var(--margin)] py-5 ${i % 2 === 0 ? "bg-black/5" : ""}`}>
                {r.href ? (
                  <a
                    href={r.href}
                    className={`font-display underline underline-offset-8 hover:no-underline ${
                      "small" in r && r.small ? "text-[clamp(18px,2.6vw,40px)] break-all" : "t-row"
                    }`}
                  >
                    {r.text}
                  </a>
                ) : (
                  <p className="t-row font-display">{r.text}</p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* the brief: one real backend path, kept from the original build */}
      <div className="frame grid grid-cols-12 gap-8 py-24 md:py-32">
        <Reveal className="col-span-12 md:col-span-4">
          <p className="text-lg leading-relaxed">
            Send the brief (files, languages, deadline) and a project lead
            replies within one business day with a fixed quote and timeline.
          </p>
          <p className="mt-6 text-[15px]">
            NDA available on request · files deleted after delivery
          </p>
        </Reveal>

        <Reveal delay={0.1} className="col-span-12 md:col-span-7 md:col-start-6">
          <form
            onSubmit={onSubmit}
            aria-label="Project request form"
            className="bg-[#010101] p-6 text-white sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="name" className="text-[14px]">Your name</Label>
                <Input
                  id="name"
                  name="name"
                  required
                  minLength={2}
                  placeholder="Amara Ncube"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  autoComplete="name"
                className="shadow-none"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email" className="text-[14px]">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  autoComplete="email"
                className="shadow-none"
                />
              </div>
            </div>

            <div className="mt-5 grid gap-2">
              <Label htmlFor="service" className="text-[14px]">Service</Label>
              <Select value={service} onValueChange={setService} required>
                <SelectTrigger id="service" className="w-full shadow-none" aria-label="Choose a service">
                  <SelectValue placeholder="Choose a service" />
                </SelectTrigger>
                <SelectContent>
                  {SERVICE_OPTIONS.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="mt-5 grid gap-2">
              <Label htmlFor="message" className="text-[14px]">Project brief</Label>
              <Textarea
                id="message"
                name="message"
                required
                minLength={10}
                rows={5}
                placeholder="Two 90-minute interviews in Oshiwambo, verbatim transcript with timestamps, needed by Friday…"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="shadow-none"
              />
            </div>

            <Button
              type="submit"
              disabled={pending}
              className="mt-7 h-12 w-full bg-[#d29d47] text-base font-semibold text-[#010101] shadow-none hover:bg-[#e0b05a]"
            >
              {pending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden /> Sending…
                </>
              ) : (
                <>
                  Send request <Send className="ml-1 h-4 w-4" aria-hidden />
                </>
              )}
            </Button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
