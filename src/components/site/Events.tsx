import { useState } from "react";
import img01 from "@/SakalaHallPhotos/01.webp";
import img04 from "@/SakalaHallPhotos/04.webp";
import img05 from "@/SakalaHallPhotos/05.webp";
import img06 from "@/SakalaHallPhotos/06.webp";
import img07 from "@/SakalaHallPhotos/07.webp";

const events = [
  { num: "01", title: "Weddings", desc: "Sacred unions composed in resplendent grandeur — every ritual elevated to ceremony.", img: img01 },
  { num: "02", title: "Receptions", desc: "Refined banquets of golden light, where conversation lingers long after the toast.", img: img04 },
  { num: "03", title: "Engagements", desc: "Intimate beginnings staged with the softness of romance and the weight of meaning.", img: img05 },
  { num: "04", title: "Birthday Soirées", desc: "Theatrical milestones — celebrations sculpted with the artistry of a couture house.", img: img06 },
  { num: "05", title: "Cultural Programs", desc: "A sweeping stage for music, dance and the living arts of our heritage.", img: img07 },
];

export function Events() {
  const [active, setActive] = useState(0);

  return (
    <section id="events" className="relative bg-noir text-ivory py-24 sm:py-32 lg:py-44 overflow-hidden grain">
      <div className="absolute -top-10 -left-6 font-display italic text-[10rem] sm:text-[12rem] lg:text-[20rem] leading-none text-gold/[0.05] select-none pointer-events-none">
        Occasions
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-14 sm:mb-20 reveal">
          <div>
            <div className="flex items-center gap-3 sm:gap-4 text-gold/80">
              <span className="h-px w-10 sm:w-12 bg-gold/40" />
              <span className="font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.5em]">Curated Occasions</span>
            </div>
            <h2 className="mt-6 sm:mt-8 display-xl text-ivory text-4xl sm:text-5xl lg:text-7xl max-w-2xl">
              Every moment, <br/>
              <span className="display-italic text-gradient-gold">magnified.</span>
            </h2>
          </div>
          <p className="font-serif italic text-ivory/70 text-base sm:text-lg max-w-md">
            Five signature experiences — each rendered with the same uncompromising care.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch">
          {/* Featured image */}
          <div className="lg:col-span-7 relative group overflow-hidden h-[300px] sm:h-[420px] lg:h-[640px] shadow-luxe">
            {events.map((e, i) => (
              <img
                key={e.num}
                src={e.img}
                alt={e.title}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
                  i === active ? "opacity-100 scale-100" : "opacity-0 scale-105"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/30 to-transparent" />
            <div className="absolute inset-4 sm:inset-6 lg:inset-10 border border-gold/30 pointer-events-none" />

            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-14">
              <h3 className="mt-3 sm:mt-4 font-display text-3xl sm:text-4xl lg:text-6xl text-ivory">
                {events[active].title}
              </h3>
              <p className="mt-3 sm:mt-4 max-w-lg font-serif italic text-ivory/75 text-base sm:text-lg leading-relaxed">
                {events[active].desc}
              </p>
            </div>
          </div>

          {/* Selector list */}
          <div className="lg:col-span-5 flex flex-col">
            {events.map((e, i) => (
              <button
                key={e.num}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`group relative text-left py-5 sm:py-6 lg:py-7 border-t border-gold/15 last:border-b transition-all duration-500 ${
                  i === active ? "pl-5 sm:pl-6" : "pl-0 hover:pl-3"
                }`}
              >
                <span
                  className={`absolute left-0 top-1/2 -translate-y-1/2 h-px bg-gradient-gold transition-all duration-700 ${
                    i === active ? "w-3 sm:w-4 opacity-100" : "w-0 opacity-0"
                  }`}
                />
              <div className="flex items-baseline gap-4 sm:gap-6">
                  <h4 className={`font-display text-xl sm:text-2xl lg:text-3xl transition-all duration-500 ${
                    i === active ? "text-gradient-gold" : "text-ivory/80 group-hover:text-ivory"
                  }`}>
                    {e.title}
                  </h4>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
