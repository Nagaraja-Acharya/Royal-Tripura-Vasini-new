import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { AboutSnippet } from "@/components/site/AboutSnippet";
import { Events } from "@/components/site/Events";
import { WhyUs } from "@/components/site/WhyUs";
import { Gallery } from "@/components/site/Gallery";
import { Packages } from "@/components/site/Packages";
import { Testimonials } from "@/components/site/Testimonials";
import { FAQ } from "@/components/site/FAQ";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  useReveal();
  return (
    <main className="bg-bone">
      <Navbar />
      <Hero />
      <AboutSnippet />
      <Events />
      <WhyUs />
      <Gallery />
      <Packages />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
