import { About } from "@/components/site/About";
import { Certifications } from "@/components/site/Certifications";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Gallery } from "@/components/site/Gallery";
import { Hero } from "@/components/site/Hero";
import { SideNav, TopNav } from "@/components/site/SideNav";
import { Timeline } from "@/components/site/Timeline";
import { Works } from "@/components/site/Works";
import { useReveal } from "@/hooks/use-reveal";

export function App() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="min-h-screen bg-base text-ink-soft">
      <SideNav />
      <TopNav />
      <main className="lg:ml-20">
        <Hero />
        <About />
        <Works />
        <Timeline />
        <Certifications />
        <Gallery />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
