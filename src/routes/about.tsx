import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { About } from "@/components/site/About";
import { Experience } from "@/components/site/Experience";
import { Stats } from "@/components/site/Stats";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  useReveal();
  return (
    <main className="bg-bone">
      <Navbar />
      <div className="pt-24">
        <About />
        <Stats />
        <Experience />
      </div>
      <Footer />
    </main>
  );
}
