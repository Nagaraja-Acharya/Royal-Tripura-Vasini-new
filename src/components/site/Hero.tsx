import { useEffect, useState } from "react";
import heroImg from "@/photos/01.webp";

export function Hero() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="top" className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-[#F8F5EF]">
      {/* Parallax background */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${y * 0.35}px, 0)` }}
      >
        <img
          src={heroImg}
          alt="Royal Tripura Vasini — grand palace event hall"
          width={1920}
          height={1080}
          className="h-[115%] w-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 halo-gold opacity-60" />
        <div className="absolute inset-0 opacity-[0.08] mix-blend-multiply [background-image:radial-gradient(rgba(200,164,93,0.15)_1px,transparent_1px)] [background-size:3px_3px]" />
      </div>

      {/* Side rails */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-6 text-white/60">
        <span className="eyebrow-v">Royal · Tripura Vasini</span>
        <div className="h-24 w-px bg-white/30" />
      </div>
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col items-center gap-6 text-white/60">
        <div className="h-24 w-px bg-white/30" />
        <span className="eyebrow-v">Grand Event Venue</span>
      </div>

      {/* Content */}
      <div
        className="relative z-10 flex h-full flex-col items-center justify-center px-4 sm:px-6 text-center"
        style={{ transform: `translate3d(0, ${y * -0.12}px, 0)` }}
      >
        <div className="animate-float-up [animation-delay:200ms] flex items-center gap-3 text-gold/80">
          <span className="h-px w-8 bg-gold/50" />
          <span className="font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.5em]">A Palace of Grand Celebrations</span>
          <span className="h-px w-8 bg-gold/50" />
        </div>

        <h1 className="mt-8 sm:mt-10 display-xl text-white text-[clamp(2rem,7vw,7rem)] animate-float-up [animation-delay:450ms] text-center leading-tight">
          Royal Tripura
        </h1>
        <div className="-mt-2 sm:-mt-4 lg:-mt-6 animate-float-up [animation-delay:650ms]">
          <span className="display-italic text-gradient-gold font-display text-[clamp(1.6rem,6vw,5.5rem)] leading-none">
            Vasini
          </span>
        </div>

        <div className="mt-6 sm:mt-8 max-w-sm sm:max-w-md mx-auto animate-float-up [animation-delay:850ms]">
          <p className="font-serif italic text-white/85 text-base sm:text-lg lg:text-xl leading-relaxed">
            Where Grand Celebrations<br />Meet Royal Elegance.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-4 sm:gap-5 w-full sm:w-auto px-4 sm:px-0 animate-float-up [animation-delay:1050ms]">
          <a href="#contact" className="btn-gold w-full sm:w-auto">
            <span>Book Your Date</span>
          </a>
          <a href="#gallery" className="btn-ghost-light w-full sm:w-auto">
            <span>Explore Venue</span>
          </a>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-[#C8A45D]/20 bg-black/30 backdrop-blur-md py-3 sm:py-4">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12 flex items-center justify-between text-[9px] sm:text-[10px] font-mark uppercase tracking-[0.4em] sm:tracking-[0.5em] text-white/60">
          <span className="hidden sm:block">Weddings · Receptions · Corporate Events</span>
          <span className="text-gold/80 flex items-center gap-2 sm:gap-3 mx-auto sm:mx-0">
            <span className="h-px w-6 sm:w-8 bg-gold/40" />
            Scroll
            <span className="h-px w-6 sm:w-8 bg-gold/40" />
          </span>
          <span className="hidden sm:block">7,000 Capacity · 31 Luxury Rooms · Royal Hospitality</span>
        </div>
      </div>
    </section>
  );
}
