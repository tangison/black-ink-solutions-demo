import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { MarqueeStrip } from "@/components/site/marquee";
import { Services } from "@/components/site/services";
import { Stats } from "@/components/site/stats";
import { Process } from "@/components/site/process";
import { Gallery } from "@/components/site/gallery";
import { Testimonials } from "@/components/site/testimonials";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#050505] text-foreground">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <MarqueeStrip />
        <Services />
        <Stats />
        <Process />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
