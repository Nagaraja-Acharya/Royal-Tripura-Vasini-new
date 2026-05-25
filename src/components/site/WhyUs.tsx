import {
  Users,
  Trees,
  MapPin,
  UtensilsCrossed,
  Car,
  Zap,
  Snowflake,
  Sparkles,
  Droplets,
  BedDouble,
  Camera,
  Shield,
} from "lucide-react";
import bgImg from "@/photos/03.jpg";

const amenities = [
  { icon: Users,           title: "Main Hall",          desc: "7,000 seating capacity — a pillarless palace of grandeur." },
  { icon: Trees,           title: "Lawns",               desc: "Lush garden lawns accommodating 1,000 guests in open elegance." },
  { icon: MapPin,          title: "Open Ground",         desc: "Expansive open grounds for up to 10,000 guests." },
  { icon: UtensilsCrossed, title: "Dual Kitchens",       desc: "Separate Veg & Non-Veg kitchens with premium culinary facilities." },
  { icon: Car,             title: "Car Parking",         desc: "Ample parking for 3,000 vehicles — stress-free arrivals." },
  { icon: Zap,             title: "24/7 Power Supply",   desc: "Uninterrupted power with full backup throughout the venue." },
  { icon: Snowflake,       title: "Fully Air Conditioned", desc: "Whisper-quiet climate control across every hall and suite." },
  { icon: Sparkles,        title: "Premium Lightings",   desc: "Cinematic, bespoke lighting rigs for every occasion." },
  { icon: Droplets,        title: "24/7 Water Supply",   desc: "Continuous water supply ensuring seamless event operations." },
  { icon: BedDouble,       title: "31 Luxury Rooms",     desc: "Opulent suites and rooms for guests and bridal parties." },
  { icon: Camera,          title: "CCTV Surveillance",   desc: "Comprehensive security monitoring across all premises." },
  { icon: Shield,          title: "Security Guard",      desc: "Professional security personnel on duty around the clock." },
];

export function WhyUs() {
  return (
    <section id="highlights" className="relative bg-[#F8F5EF] text-[#2B2B2B] py-24 sm:py-32 lg:py-44 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img src={bgImg} alt="" className="h-full w-full object-cover" loading="lazy" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#F8F5EF] via-[#F8F5EF]/90 to-[#F8F5EF]" />
      <div className="absolute inset-0 grain pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
        <div className="text-center max-w-2xl mx-auto reveal">
          <div className="inline-flex items-center gap-3 sm:gap-4 text-gold/80">
            <span className="h-px w-10 sm:w-12 bg-gold/40" />
            <span className="font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.5em]">Royal Amenities</span>
            <span className="h-px w-10 sm:w-12 bg-gold/40" />
          </div>
          <h2 className="mt-8 sm:mt-10 display-xl text-[#2B2B2B] text-4xl sm:text-5xl lg:text-7xl">
            Crafted for the <br/>
            <span className="display-italic text-gradient-gold">extraordinary.</span>
          </h2>
          <p className="mt-6 sm:mt-8 font-serif italic text-[#3A312A]/65 text-base sm:text-lg">
            Twelve pillars of palace-level hospitality — uncompromised, unhurried, unmistakably royal.
          </p>
        </div>

        <div className="mt-14 sm:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#C8A45D]/8 reveal-stagger">
          {amenities.map((f, i) => (
            <div
              key={f.title}
              className="reveal group relative bg-white p-7 sm:p-8 lg:p-10 transition-all duration-700 hover:bg-gradient-to-br hover:from-[#C8A45D]/5 hover:to-white shadow-sm ring-1 ring-[#C8A45D]/10 hover:ring-[#C8A45D]/25"
              style={{ ["--i" as never]: i }}
            >
              <div className="relative h-12 w-12 sm:h-14 sm:w-14">
                <div className="absolute inset-0 border border-gold/40 rotate-45 group-hover:rotate-[135deg] transition-transform duration-1000" />
                <div className="absolute inset-0 grid place-items-center">
                  <f.icon className="h-4 w-4 sm:h-5 sm:w-5 text-gold" strokeWidth={1.2} />
                </div>
              </div>

              <h3 className="mt-7 sm:mt-8 font-display text-xl sm:text-2xl text-[#2B2B2B]">{f.title}</h3>
              <div className="mt-2 h-px w-8 bg-gold/60 group-hover:w-16 transition-all duration-700" />
              <p className="mt-4 text-[#3A312A]/60 leading-[1.85] text-sm font-serif">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
