import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LaunchOffer } from "@/components/LaunchOffer";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { SectionDivider } from "@/components/SectionDivider";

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
        <SectionDivider />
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
