import { Check } from "lucide-react";
import { Link } from "@tanstack/react-router";

const packages = [
  {
    name: "Standard",
    subtitle: "Up to 500 Guests",
    price: "On Request",
    accent: "border-gold/30",
    highlight: false,
    features: [
      "Main Hall access — 6 hours",
      "Elegant stage with basic décor",
      "Fully air-conditioned comfort",
      "Dedicated event coordinator",
      "Parking for 500 vehicles",
      "24/7 power backup",
      "Basic sound system",
      "CCTV & security coverage",
    ],
  },
  {
    name: "Premium",
    subtitle: "Up to 3,000 Guests",
    price: "On Request",
    accent: "border-gold",
    highlight: true,
    features: [
      "Main Hall access — 10 hours",
      "Premium stage with floral mandap",
      "Full air-conditioned comfort",
      "Senior event director",
      "Parking for 1,500 vehicles",
      "Uninterrupted 24/7 power",
      "Professional sound & lighting",
      "5 Luxury room access",
      "Veg & Non-Veg kitchen service",
      "Welcome drink service",
    ],
  },
  {
    name: "Royal Package",
    subtitle: "Up to 7,000+ Guests",
    price: "On Request",
    accent: "border-gold/30",
    highlight: false,
    features: [
      "Full venue access — entire day",
      "Bespoke palace-style décor",
      "All halls + open ground",
      "Dedicated team of 5 coordinators",
      "Full 3,000 car parking",
      "Redundant power systems",
      "Cinematic sound & lighting rig",
      "10 Luxury rooms for bridal party",
      "Dual kitchen catering coordination",
      "Live floral arrangements",
      "24/7 water & power supply",
    ],
  },
];

export function Packages() {
  return (
    <section className="relative bg-[#FCFBF8] text-[#2B2B2B] py-24 sm:py-32 lg:py-44 overflow-hidden grain">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[800px] rounded-full bg-[#C8A45D]/10 blur-[160px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto reveal mb-16 sm:mb-24">
          <div className="inline-flex items-center gap-3 sm:gap-4 text-gold/80">
            <span className="h-px w-10 sm:w-12 bg-gold/40" />
            <span className="font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.5em]">Tailored for You</span>
            <span className="h-px w-10 sm:w-12 bg-gold/40" />
          </div>
          <h2 className="mt-8 display-xl text-[#2B2B2B] text-4xl sm:text-5xl lg:text-7xl">
            Choose your<br />
            <span className="display-italic text-gradient-gold">royal celebration.</span>
          </h2>
          <p className="mt-6 sm:mt-8 font-serif italic text-[#3A312A]/60 text-base sm:text-lg">
            Three curated packages — each a complete royal experience, each priced to honour your occasion.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 reveal-stagger">
          {packages.map((pkg, i) => (
            <div
              key={pkg.name}
              className={`reveal relative flex flex-col border ${pkg.accent} transition-all duration-700 group ${
                pkg.highlight
                  ? "bg-gradient-to-b from-[#C8A45D]/10 to-white shadow-gold ring-1 ring-[#C8A45D]/30"
                  : "bg-white hover:bg-[#C8A45D]/5 shadow-soft ring-1 ring-[#C8A45D]/15"
              }`}
              style={{ ["--i" as never]: i }}
            >
              {pkg.highlight && (
                <div className="absolute -top-px inset-x-0 h-px bg-gradient-gold" />
              )}
              {pkg.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-gold px-4 py-1">
                  <span className="font-mark text-[9px] uppercase tracking-[0.4em] text-white">Most Popular</span>
                </div>
              )}

              <div className="p-8 sm:p-10 flex-1 flex flex-col">
                {/* Package name */}
                <div>
                  <h3 className={`font-display text-4xl sm:text-5xl ${pkg.highlight ? "text-gradient-gold" : "text-[#2B2B2B]"}`}>
                    {pkg.name}
                  </h3>
                  <div className="mt-2 font-mark text-[10px] uppercase tracking-[0.4em] text-gold/60">{pkg.subtitle}</div>
                  <div className="mt-6 h-px w-full bg-gold/15" />
                </div>

                {/* Features */}
                <ul className="mt-8 space-y-4 flex-1">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <div className="mt-0.5 h-4 w-4 shrink-0 border border-gold/40 grid place-items-center">
                        <Check className="h-2.5 w-2.5 text-gold" strokeWidth={2.5} />
                      </div>
                      <span className="font-serif text-[#3A312A]/70 text-sm sm:text-[15px] leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Price + CTA */}
                <div className="mt-10 pt-8 border-t border-gold/15">
                  <div className="font-mark text-[10px] uppercase tracking-[0.4em] text-gold/60 mb-1">Pricing</div>
                  <div className="font-display text-2xl text-[#2B2B2B]">{pkg.price}</div>
                  <Link
                    to="/contact"
                    className={`mt-6 btn-gold w-full text-center block ${
                      pkg.highlight ? "!border-gold !text-gold hover:!text-noir" : "!border-gold/50 !text-gold/80 hover:!text-noir hover:!border-gold"
                    }`}
                  >
                    <span>Enquire Now</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center font-serif italic text-[#3A312A]/40 text-sm">
          All packages are fully customisable. Contact us for bespoke requirements.
        </p>
      </div>
    </section>
  );
}
