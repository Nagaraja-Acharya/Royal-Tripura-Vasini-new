import { Link } from "@tanstack/react-router";
import aboutImg from "@/SakalaHallPhotos/04.webp";

const stats = [
  { k: "500+", v: "Guest Capacity" },
  { k: "15", v: "Years of Trust" },
  { k: "1200+", v: "Events Curated" },
  { k: "12K", v: "Sq Ft Hall" },
];

export function AboutSnippet() {
  return (
    <section className="relative bg-bone py-20 sm:py-28 overflow-hidden">
      {/* Subtle diagonal texture */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none [background-image:repeating-linear-gradient(135deg,var(--maroon)_0px,var(--maroon)_1px,transparent_1px,transparent_60px)]" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* Image */}
          <div className="relative reveal" style={{ ["--i" as never]: 0 }}>
            <div className="absolute -top-4 -left-4 h-14 w-14 sm:h-20 sm:w-20 border-l border-t border-gold/60 z-10" />
            <div className="absolute -bottom-4 -right-4 h-14 w-14 sm:h-20 sm:w-20 border-r border-b border-gold/60 z-10" />
            <img
              src={aboutImg}
              alt="Sakala Convention Hall interior"
              loading="lazy"
              className="w-full h-[280px] sm:h-[380px] lg:h-[480px] object-cover shadow-luxe"
            />
            {/* Floating badge */}
            <div className="absolute -bottom-5 left-6 sm:left-10 bg-noir text-ivory px-6 py-4 shadow-luxe flex items-center gap-4">
              <div className="font-display text-4xl text-gradient-gold leading-none">15</div>
              <div className="text-[9px] uppercase tracking-[0.4em] text-gold/70 leading-relaxed">Years<br />of Trust</div>
            </div>
          </div>

          {/* Text */}
          <div className="reveal" style={{ ["--i" as never]: 1 }}>
            <div className="flex items-center gap-3 text-maroon">
              <span className="h-px w-10 bg-maroon/40" />
              <span className="font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.5em]">The House of Sakala</span>
            </div>

            <h2 className="mt-6 display-xl text-charcoal text-4xl sm:text-5xl lg:text-6xl">
              A legacy woven<br />in{" "}
              <span className="display-italic text-gradient-gold">grace.</span>
            </h2>

            <p className="mt-6 font-serif italic text-charcoal/70 text-lg sm:text-xl leading-relaxed">
              Nestled in the heart of Wandse, Karnataka — Sakala Convention Hall is where age-old Indian artistry meets the quiet confidence of modern luxury.
            </p>

            <p className="mt-4 font-sans text-charcoal/55 text-sm sm:text-base leading-[1.9]">
              Founded in 2009, our halls have welcomed over twelve hundred celebrations — each shaped with the same disciplined elegance, every detail composed to honour the gravity of your occasion.
            </p>

            {/* Stats row */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-4 border-t border-gold/20 pt-10">
              {stats.map((s) => (
                <div key={s.v} className="text-center sm:text-left">
                  <div className="font-display text-3xl sm:text-4xl text-maroon leading-none">{s.k}</div>
                  <div className="mt-2 font-mark text-[9px] uppercase tracking-[0.3em] text-charcoal/50">{s.v}</div>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="btn-gold mt-10 !text-maroon !border-maroon hover:!text-ivory inline-flex"
            >
              <span>Our Full Story</span>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
