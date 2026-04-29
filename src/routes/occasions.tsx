import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Events } from "@/components/site/Events";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/occasions")({
  component: OccasionsPage,
});

function OccasionsPage() {
  useReveal();
  return (
    <main className="bg-noir">
      <Navbar />
      <div className="pt-24">
        <Events />
      </div>
      <Footer />
    </main>
  );
}
