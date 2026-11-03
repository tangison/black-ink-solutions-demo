import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

// Self-hosted variable fonts (latin subset) — no build-time Google Fonts
// dependency, so builds work in any environment (verified on Vercel).
const playfair = localFont({
  src: [
    { path: "../fonts/PlayfairDisplay-VariableFont-latin.woff2", weight: "400 900", style: "normal" },
    { path: "../fonts/PlayfairDisplay-Italic-VariableFont-latin.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

const inter = localFont({
  src: [{ path: "../fonts/Inter-VariableFont-latin.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Black Ink Solutions — Translation, Transcription & Audio Recording",
  description:
    "Black Ink Solutions turns speech into text and text into any language. Professional translation, transcription and audio recording services in 40+ languages.",
  keywords: [
    "Black Ink Solutions",
    "translation",
    "transcription",
    "audio recording",
    "localization",
  ],
  icons: {
    icon: "/brand/blackink-icon-light-512px.png",
  },
  openGraph: {
    title: "Black Ink Solutions",
    description:
      "Translation, Transcription & Audio Recording — every word, perfectly captured.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
