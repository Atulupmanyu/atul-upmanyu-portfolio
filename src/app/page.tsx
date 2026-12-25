import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LaunchOffer } from "@/components/LaunchOffer";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { SectionDivider } from "@/components/SectionDivider";
import { DarkToWarmTransition } from "@/components/DarkToWarmTransition";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <SectionDivider />
        <LaunchOffer />
        <SectionDivider flip />
        <Projects />
        <DarkToWarmTransition />
        <Services />
        <SectionDivider flip />
        <QuoteCalculator />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
