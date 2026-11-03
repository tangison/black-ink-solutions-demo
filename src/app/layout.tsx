import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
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
