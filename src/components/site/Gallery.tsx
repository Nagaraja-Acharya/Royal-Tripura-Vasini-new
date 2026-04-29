import { useState } from "react";
import { X } from "lucide-react";
import img01 from "@/SakalaHallPhotos/01.webp";
import img04 from "@/SakalaHallPhotos/04.webp";
import img05 from "@/SakalaHallPhotos/05.webp";
import img06 from "@/SakalaHallPhotos/06.webp";
import img07 from "@/SakalaHallPhotos/07.webp";
import img10 from "@/SakalaHallPhotos/10.webp";

const items = [
  { src: img01, alt: "Grand hall stage setup", caption: "The Grand Stage" },
  { src: img06, alt: "Decorated hall for celebration", caption: "Celebration" },
  { src: img04, alt: "Convention hall interior", caption: "The Hall" },
  { src: img05, alt: "Elegant hall detail", caption: "Elegance" },
  { src: img07, alt: "Hall ambience", caption: "Ambience" },
  { src: img10, alt: "Sakala hall venue", caption: "The Venue" },
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative bg-bone py-24 sm:py-32 lg:py-44 overflow-hidden">

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-14 sm:mb-20 reveal">
          <div>
            <div className="flex items-center gap-3 sm:gap-4 text-maroon">
              <span className="h-px w-10 sm:w-12 bg-maroon/40" />
              <span className="font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.5em]">The Visual Diary</span>
            </div>
            <h2 className="mt-6 sm:mt-8 display-xl text-charcoal text-4xl sm:text-5xl lg:text-7xl">
              Moments captured <br/>
              in <span className="display-italic text-gradient-gold">golden light.</span>
            </h2>
          </div>
          <p className="font-serif italic text-charcoal/65 text-base sm:text-lg max-w-md">
            A curated glimpse — frames borrowed from celebrations that have graced our halls.
          </p>
        </div>

        {/* Mobile: 2-col grid | Desktop: asymmetric editorial grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-6 reveal">
          {/* Mobile shows all as equal tiles; desktop uses editorial layout */}
          <Tile item={items[0]} className="col-span-2 sm:col-span-1 lg:col-span-6 lg:row-span-2 h-[260px] sm:h-[320px] lg:h-[640px]" onClick={() => setActive(0)} />
          <Tile item={items[1]} className="col-span-1 lg:col-span-3 h-[200px] sm:h-[240px] lg:h-[310px]" onClick={() => setActive(1)} />
          <Tile item={items[2]} className="col-span-1 lg:col-span-3 h-[200px] sm:h-[240px] lg:h-[310px]" onClick={() => setActive(2)} />
          <Tile item={items[3]} className="col-span-2 sm:col-span-2 lg:col-span-6 h-[200px] sm:h-[240px] lg:h-[310px]" onClick={() => setActive(3)} />
          <Tile item={items[4]} className="col-span-1 lg:col-span-7 h-[200px] sm:h-[260px] lg:h-[380px]" onClick={() => setActive(4)} />
          <Tile item={items[5]} className="col-span-1 lg:col-span-5 h-[200px] sm:h-[260px] lg:h-[380px]" onClick={() => setActive(5)} />
        </div>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-noir/95 backdrop-blur-md p-4 sm:p-6 animate-float-up"
          onClick={() => setActive(null)}
        >
          <button
            aria-label="Close"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 grid place-items-center h-10 w-10 sm:h-12 sm:w-12 border border-gold/60 text-gold hover:bg-gold hover:text-noir transition-colors"
            onClick={() => setActive(null)}
          >
            <X className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
          <figure className="max-h-[90vh] max-w-[94vw]" onClick={(e) => e.stopPropagation()}>
            <img src={items[active].src} alt={items[active].alt} className="max-h-[80vh] max-w-[94vw] object-contain shadow-luxe" />
            <figcaption className="mt-4 sm:mt-6 text-center font-display italic text-ivory/85 text-xl sm:text-2xl">
              {items[active].caption}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}

function Tile({
  item,
  className,
  onClick,
}: {
  item: { src: string; alt: string; caption: string };
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`group relative overflow-hidden ${className}`}
    >
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-noir/0 group-hover:bg-noir/55 transition-colors duration-700" />
      <div className="absolute inset-2 sm:inset-3 lg:inset-4 border border-gold/0 group-hover:border-gold/60 transition-all duration-700" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
          <span className="font-display italic text-2xl sm:text-3xl lg:text-4xl text-ivory">{item.caption}</span>
          <div className="mx-auto mt-2 sm:mt-3 h-px w-10 sm:w-12 bg-gold" />
          <span className="block mt-2 sm:mt-3 font-mark text-[9px] sm:text-[10px] tracking-[0.35em] text-gold/80">View</span>
        </div>
      </div>
    </button>
  );
}
