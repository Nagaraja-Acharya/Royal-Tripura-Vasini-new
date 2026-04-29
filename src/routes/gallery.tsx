import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Gallery } from "@/components/site/Gallery";
import { Footer } from "@/components/site/Footer";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
});

function GalleryPage() {
  useReveal();
  return (
    <main className="bg-bone">
      <Navbar />
      <div className="pt-24">
        <Gallery />
      </div>
      <Footer />
    </main>
  );
}
