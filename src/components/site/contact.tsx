"use client";

import { useState } from "react";
import Image from "next/image";
import { Clock, Loader2, Mail, MapPin, Send } from "lucide-react";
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
          description: "Thank you — a project lead will reply within one business day.",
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
    <section id="contact" aria-label="Contact" className="border-t border-border bg-[#080706] py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Left: pitch + image */}
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.25em] text-[#d29d47] uppercase">
            Start a project
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold sm:text-5xl">
            Tell us what needs
            <br />
            <em className="text-gold-gradient italic">capturing</em>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
            Send the brief — files, languages, deadline — and a project lead
            replies within one business day with a fixed quote and timeline.
          </p>

          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card">
                <Mail className="h-4 w-4 text-[#d29d47]" aria-hidden />
              </span>
              hello@blackinksolutions.example
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card">
                <Clock className="h-4 w-4 text-[#d29d47]" aria-hidden />
              </span>
              Mon–Fri, 08:00–18:00 · rush desk 24/7
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card">
                <MapPin className="h-4 w-4 text-[#d29d47]" aria-hidden />
              </span>
              Studio 4, 18 Foundry Lane · remote worldwide
            </li>
          </ul>

          <div className="relative mt-10 hidden aspect-[16/9] overflow-hidden rounded-2xl border border-border lg:block">
            <Image
              src="/images/typewriter.png"
              alt="Vintage typewriter glowing in warm light"
              fill
              sizes="45vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#010101]/60 to-transparent" />
          </div>
        </Reveal>

        {/* Right: form */}
        <Reveal delay={0.15}>
          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-border bg-card p-6 sm:p-8"
            aria-label="Project request form"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="name">Your name</Label>
                <Input
                  id="name"
                  name="name"
                  required
                  minLength={2}
                  placeholder="Amara Ncube"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  autoComplete="name"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="mt-5 grid gap-2">
              <Label htmlFor="service">Service</Label>
              <Select value={service} onValueChange={setService} required>
                <SelectTrigger id="service" className="w-full" aria-label="Choose a service">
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
              <Label htmlFor="message">Project brief</Label>
              <Textarea
                id="message"
                name="message"
                required
                minLength={10}
                rows={5}
                placeholder="Two 90-minute interviews in French, verbatim transcript with timestamps, needed by Friday…"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <Button
              type="submit"
              disabled={pending}
              className="mt-7 h-12 w-full bg-[#d29d47] text-base font-semibold text-[#010101] hover:bg-[#e0b05a]"
            >
              {pending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden /> Sending…
                </>
              ) : (
                <>
                  Send request <Send className="ml-1 h-4 w-4" />
                </>
              )}
            </Button>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              NDA available on request · files deleted after delivery
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
