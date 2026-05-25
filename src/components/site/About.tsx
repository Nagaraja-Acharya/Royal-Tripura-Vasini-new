import aboutImg from "@/photos/04.webp";
import detailImg from "@/photos/05.webp";

const milestones = [
  { year: "2010", event: "Founded", detail: "Royal Tripura Vasini opens its palace gates as the region's grandest event destination." },
  { year: "2013", event: "Expansion", detail: "Main hall capacity expanded to 3,000 guests with a new royal wing and stage." },
  { year: "2017", event: "Renovation", detail: "Full palace-style redesign — chandeliers, marble flooring, and 31 luxury suites added." },
  { year: "2021", event: "Recognition", detail: "Awarded Best Grand Event Venue in Northeast India by Luxury Events India." },
  { year: "2025", event: "2,000+ Events", detail: "Over two thousand royal celebrations curated across fifteen magnificent years." },
];

export function About() {
  return (
    <section id="about" className="relative bg-bone overflow-hidden">

      {/* ── Main About Block ── */}
      <div className="py-24 sm:py-32 lg:py-44">
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-20 items-center">

            {/* Image column */}
            <div className="lg:col-span-7 relative reveal" style={{ ["--i" as never]: 0 }}>
              <div className="relative">
                <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 h-16 w-16 sm:h-24 sm:w-24 border-l border-t border-gold/60 z-10" />
                <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 h-16 w-16 sm:h-24 sm:w-24 border-r border-b border-gold/60 z-10" />
                <img
                  src={aboutImg}
                  alt="Royal Tripura Vasini palace hall interior"
                  width={1280}
                  height={1280}
                  loading="lazy"
                  className="relative w-full h-[380px] sm:h-[480px] lg:h-[640px] object-cover shadow-luxe"
                />
              </div>

              {/* Floating secondary image */}
              <div className="hidden lg:block absolute -bottom-16 -right-10 w-56 h-72 shadow-luxe ring-gold-inset overflow-hidden">
                <img src={detailImg} alt="Palace hall detail" loading="lazy" className="h-full w-full object-cover" />
              </div>

              {/* Years badge */}
              <div className="absolute -top-8 right-2 sm:-top-10 sm:right-4 lg:right-32 bg-[#F5E8D3] text-[#2B2B2B] h-24 w-24 sm:h-32 sm:w-32 grid place-items-center text-center shadow-luxe">
                <div>
                  <div className="font-display text-4xl sm:text-5xl text-gradient-gold leading-none">15</div>
                  <div className="text-[8px] sm:text-[9px] uppercase tracking-[0.4em] text-gold/70 mt-1 sm:mt-2">Years<br />of Trust</div>
                </div>
              </div>
            </div>

            {/* Text column */}
            <div className="lg:col-span-5 reveal" style={{ ["--i" as never]: 1 }}>
              <div className="flex items-center gap-3 sm:gap-4 text-maroon">
                <span className="h-px w-10 sm:w-12 bg-maroon/40" />
                <span className="font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.5em]">Royal Tripura Vasini</span>
              </div>

              <h2 className="mt-6 sm:mt-8 display-xl text-charcoal text-4xl sm:text-5xl lg:text-7xl">
                A legacy <br />
                woven in <span className="display-italic text-gradient-gold">grace.</span>
              </h2>

              <div className="mt-8 sm:mt-10 space-y-5 sm:space-y-6 text-charcoal/75 leading-[1.85] text-base sm:text-[17px] font-serif">
                <p className="text-lg sm:text-xl">
                  Nestled in the heart of Tripura — Royal Tripura Vasini is a palace-inspired sanctuary where ancient Indian artistry meets the quiet confidence of modern luxury.
                </p>
                <p className="text-charcoal/65 text-sm sm:text-base font-sans leading-[1.9]">
                  Our halls have welcomed unions, milestones and gatherings of every scale, each one shaped with the same disciplined elegance. Every chandelier, every drape, every footstep across our marble floors is composed to honour the singular gravity of your occasion.
                </p>
                <p className="text-charcoal/65 text-sm sm:text-base font-sans leading-[1.9]">
                  Founded with a simple belief — that every family deserves a stage worthy of their most cherished moments. That belief has never wavered.
                </p>
              </div>

              <div className="mt-10 sm:mt-12 grid grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-5 sm:gap-y-6">
                {[
                  { k: "7,000", v: "Main Hall Seating" },
                  { k: "10,000", v: "Open Ground Capacity" },
                  { k: "3,000", v: "Car Parking" },
                  { k: "31", v: "Luxury Rooms" },
                ].map((s) => (
                  <div key={s.v} className="border-l border-gold/40 pl-4 sm:pl-5">
                    <div className="font-display text-2xl sm:text-3xl text-maroon">{s.k}</div>
                    <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-charcoal/55 mt-1 sm:mt-2">{s.v}</div>
                  </div>
                ))}
              </div>

              <a href="#contact" className="btn-gold mt-10 sm:mt-12 !text-[#C8A45D] !border-[#C8A45D] hover:!text-white inline-flex">
                <span>Plan a Visit</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Our Story Timeline ── */}
      <div className="bg-[#F5E8D3] py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
          <div className="flex items-center gap-4 mb-10 sm:mb-14 reveal">
            <span className="h-px w-10 bg-gold/40" />
            <span className="font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.5em] text-gold/70">Our Story</span>
          </div>

          {/* Timeline — horizontal scroll on mobile */}
          <div className="overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex gap-0 min-w-max sm:min-w-0 sm:grid sm:grid-cols-5 reveal">
              {milestones.map((m, idx) => (
                <div key={m.year} className="relative flex flex-col w-56 sm:w-auto pr-8 sm:pr-0">
                  {/* Connector line */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-2.5 w-2.5 rounded-full bg-gold shrink-0" />
                    {idx < milestones.length - 1 && (
                      <div className="flex-1 h-px bg-gradient-to-r from-gold/50 to-gold/10" />
                    )}
                  </div>
                  <div className="font-display text-3xl sm:text-4xl text-gradient-gold leading-none">{m.year}</div>
                  <div className="mt-2 font-mark text-[10px] uppercase tracking-[0.35em] text-gold/70">{m.event}</div>
                  <p className="mt-3 font-serif text-[#3A312A]/55 text-xs sm:text-sm leading-relaxed pr-4">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
