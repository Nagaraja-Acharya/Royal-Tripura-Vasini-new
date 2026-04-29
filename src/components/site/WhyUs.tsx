import { Sparkles, Theater, Users, Car, MapPin, Snowflake } from "lucide-react";
import bgImg from "@/SakalaHallPhotos/10.webp";

const features = [
  { icon: Sparkles, title: "Spacious Interior", desc: "Twelve-thousand square feet of pillarless elegance, sculpted for grandeur." },
  { icon: Theater, title: "Elegant Stage", desc: "Bespoke mandaps, cinematic lighting, and floral artistry composed to your vision." },
  { icon: Users, title: "Refined Seating", desc: "Plush, generously arranged seating accommodating every guest in comfort." },
  { icon: Car, title: "Valet Parking", desc: "Dedicated parking for one-fifty vehicles with discreet, courteous valet service." },
  { icon: MapPin, title: "Prime Address", desc: "Effortlessly accessible on SH27 — the most discerning address in Wandse." },
  { icon: Snowflake, title: "Climate & Power", desc: "Whisper-quiet climate control with uninterrupted, redundant power throughout." },
];

export function WhyUs() {
  return (
    <section id="highlights" className="relative bg-noir text-ivory py-24 sm:py-32 lg:py-44 overflow-hidden">
      <div className="absolute inset-0 opacity-25">
        <img src={bgImg} alt="" className="h-full w-full object-cover" loading="lazy" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-noir via-noir/85 to-noir" />
      <div className="absolute inset-0 grain pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto reveal">
          <div className="inline-flex items-center gap-3 sm:gap-4 text-gold/80">
            <span className="h-px w-10 sm:w-12 bg-gold/40" />
            <span className="font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.5em]">The Sakala Standard</span>
            <span className="h-px w-10 sm:w-12 bg-gold/40" />
          </div>
          <h2 className="mt-8 sm:mt-10 display-xl text-ivory text-4xl sm:text-5xl lg:text-7xl">
            Crafted for the <br/>
            <span className="display-italic text-gradient-gold">extraordinary.</span>
          </h2>
          <p className="mt-6 sm:mt-8 font-serif italic text-ivory/70 text-base sm:text-lg">
            Six pillars of hospitality — uncompromised, unhurried, unmistakably ours.
          </p>
        </div>

        <div className="mt-14 sm:mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gold/10 reveal-stagger">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="reveal group relative bg-noir p-8 sm:p-10 lg:p-12 transition-all duration-700 hover:bg-gradient-to-br hover:from-maroon-deep hover:to-noir"
              style={{ ["--i" as never]: i }}
            >
              <div className="relative h-14 w-14 sm:h-16 sm:w-16">
                <div className="absolute inset-0 border border-gold/40 rotate-45 group-hover:rotate-[135deg] transition-transform duration-1000" />
                <div className="absolute inset-0 grid place-items-center">
                  <f.icon className="h-5 w-5 sm:h-6 sm:w-6 text-gold" strokeWidth={1.2} />
                </div>
              </div>

              <h3 className="mt-8 sm:mt-10 font-display text-2xl sm:text-3xl text-ivory">{f.title}</h3>
              <div className="mt-2 sm:mt-3 h-px w-10 bg-gold/60 group-hover:w-20 transition-all duration-700" />
              <p className="mt-4 sm:mt-5 text-ivory/65 leading-[1.85] text-sm sm:text-[15px] font-serif">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
