import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const reviews = [
  {
    name: "Priya & Arjun Sharma",
    role: "Wedding · Spring 2025",
    initials: "PS",
    text: "Royal Tripura Vasini turned our wedding into a true palace affair. The hall was breathtaking, the staff impeccable, and every guest spoke of the grandeur. Truly the finest venue in the region.",
    rating: 5,
  },
  {
    name: "Ramesh Nair",
    role: "Reception Host · 2024",
    initials: "RN",
    text: "Spotlessly composed, generously spaced, and brilliantly lit. The stage exceeded every expectation — we were treated like royalty throughout the entire planning process.",
    rating: 5,
  },
  {
    name: "Suma Pillai",
    role: "Cultural Program · 2024",
    initials: "SP",
    text: "We hosted a four-thousand-guest evening here. The acoustics, the lighting, the palace ambience — world-class. Royal Tripura Vasini raised the standard for what a venue can be.",
    rating: 5,
  },
  {
    name: "Deepak & Nandini Menon",
    role: "Engagement Ceremony · 2024",
    initials: "DM",
    text: "From the first site visit to the last goodbye, the team was extraordinary. The hall felt intimate yet palatial — exactly what we dreamed of for our engagement.",
    rating: 5,
  },
  {
    name: "Kavitha Krishnan",
    role: "Corporate Gala · 2025",
    initials: "KK",
    text: "We hosted our annual corporate gala here and it was nothing short of magical. The royal setting elevated our brand image. Our clients are still talking about it months later.",
    rating: 5,
  },
];

const cardReviews = reviews.slice(0, 3);

export function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % reviews.length), 7000);
    return () => clearInterval(id);
  }, []);

  const r = reviews[i];

  return (
    <section className="relative bg-[#FCFBF8] text-[#2B2B2B] py-24 sm:py-32 lg:py-44 overflow-hidden grain">
      {/* Giant quote mark */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 font-display text-[14rem] sm:text-[20rem] lg:text-[28rem] leading-none text-[#C8A45D]/[0.05] select-none pointer-events-none">
        "
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">

        {/* Eyebrow */}
        <div className="flex justify-center reveal">
          <div className="inline-flex items-center gap-3 sm:gap-4 text-gold/80">
            <span className="h-px w-10 sm:w-12 bg-gold/40" />
            <span className="font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.5em]">In Their Words</span>
            <span className="h-px w-10 sm:w-12 bg-gold/40" />
          </div>
        </div>

        {/* Hero quote carousel */}
        <div className="mt-14 sm:mt-20 max-w-4xl mx-auto text-center">
          <div className="min-h-[220px] sm:min-h-[260px] lg:min-h-[300px] flex flex-col items-center justify-center">
            <p
              key={i}
              className="font-display italic text-2xl sm:text-3xl lg:text-5xl text-[#2B2B2B] leading-[1.35] animate-float-up"
            >
              {r.text}
            </p>
            <div key={`${i}-meta`} className="mt-10 sm:mt-12 animate-float-up [animation-delay:200ms] flex flex-col items-center">
              {/* Stars */}
              <div className="flex items-center gap-1 mb-5">
                {Array.from({ length: r.rating }).map((_, s) => (
                  <Star key={s} className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gold fill-gold" />
                ))}
              </div>
              <div className="h-px w-16 sm:w-20 bg-gold mb-5 sm:mb-6" />
              <div className="font-mark text-xs sm:text-sm uppercase tracking-[0.35em] text-gold">{r.name}</div>
              <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.4em] text-[#3A312A]/50 mt-2 sm:mt-3 font-mark">{r.role}</div>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-12 sm:mt-16 flex items-center justify-center gap-6 sm:gap-8">
            <button
              aria-label="Previous"
              onClick={() => setI((i - 1 + reviews.length) % reviews.length)}
              className="grid place-items-center h-10 w-10 sm:h-12 sm:w-12 border border-[#C8A45D]/40 text-[#C8A45D] hover:bg-[#C8A45D] hover:text-white transition-all duration-500"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.4} />
            </button>
            <div className="flex items-center gap-2 sm:gap-3 font-mark text-xs text-gold/80">
              <span className="text-gold">{String(i + 1).padStart(2, "0")}</span>
              <span className="h-px w-6 sm:w-8 bg-gold/40" />
              <span className="text-[#3A312A]/45">{String(reviews.length).padStart(2, "0")}</span>
            </div>
            <button
              aria-label="Next"
              onClick={() => setI((i + 1) % reviews.length)}
              className="grid place-items-center h-10 w-10 sm:h-12 sm:w-12 border border-[#C8A45D]/40 text-[#C8A45D] hover:bg-[#C8A45D] hover:text-white transition-all duration-500"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.4} />
            </button>
          </div>
        </div>

        {/* Review cards grid */}
        <div className="mt-24 sm:mt-32 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 reveal-stagger">
          {cardReviews.map((rev, idx) => (
            <div
              key={rev.name}
              className="reveal group border border-[#C8A45D]/15 bg-white p-7 sm:p-8 hover:border-[#C8A45D]/40 transition-all duration-700 hover:bg-[#C8A45D]/5 shadow-soft"
              style={{ ["--i" as never]: idx }}
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-6">
                {Array.from({ length: rev.rating }).map((_, s) => (
                  <Star key={s} className="h-3 w-3 text-gold fill-gold" />
                ))}
              </div>

              <p className="font-serif italic text-[#3A312A]/80 text-base sm:text-[17px] leading-[1.85]">
                "{rev.text}"
              </p>

              <div className="mt-8 flex items-center gap-4 border-t border-gold/15 pt-6">
                {/* Avatar */}
                <div className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 border border-[#C8A45D]/40 grid place-items-center bg-[#C8A45D]/10">
                  <span className="font-mark text-[10px] sm:text-xs text-gold">{rev.initials}</span>
                </div>
                <div>
                  <div className="font-mark text-[10px] uppercase tracking-[0.3em] text-gold">{rev.name}</div>
                  <div className="font-serif italic text-[#3A312A]/45 text-xs mt-1">{rev.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google rating badge */}
        <div className="mt-16 sm:mt-20 flex justify-center reveal" style={{ ["--i" as never]: 3 }}>
          <div className="inline-flex items-center gap-5 border border-[#C8A45D]/25 px-7 py-4 bg-white/80 backdrop-blur-sm shadow-soft">
            <div className="text-center">
              <div className="font-display text-4xl text-gradient-gold leading-none">4.9</div>
              <div className="flex items-center gap-0.5 mt-1.5 justify-center">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-3 w-3 text-gold fill-gold" />
                ))}
              </div>
            </div>
            <div className="w-px h-10 bg-gold/20" />
            <div>
              <div className="font-mark text-[10px] uppercase tracking-[0.4em] text-gold/80">Google Rating</div>
              <div className="font-serif italic text-[#3A312A]/50 text-sm mt-1">Based on 500+ reviews</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
