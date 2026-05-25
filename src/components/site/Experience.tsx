import img06 from "@/photos/03.jpg";

const steps = [
  {
    step: "01",
    title: "Enquire",
    desc: "Reach out with your date and vision. Our concierge responds within four hours with availability and a personalised overview.",
  },
  {
    step: "02",
    title: "Site Visit",
    desc: "Walk through the hall with our event director. Experience the space, the light, the acoustics — feel it before you decide.",
  },
  {
    step: "03",
    title: "Curate",
    desc: "We co-design every detail — décor, seating, stage, catering partners, lighting — tailored precisely to your occasion.",
  },
  {
    step: "04",
    title: "Rehearse",
    desc: "A dedicated walkthrough ensures every vendor, every cue, every moment is choreographed to perfection before the day.",
  },
  {
    step: "05",
    title: "Celebrate",
    desc: "On your day, our team is invisible yet omnipresent — ensuring everything unfolds exactly as you imagined.",
  },
];

export function Experience() {
  return (
    <section className="relative bg-bone py-24 sm:py-32 lg:py-44 overflow-hidden">
      {/* Faint diagonal texture */}
      <div className="absolute inset-0 opacity-[0.03] [background-image:repeating-linear-gradient(135deg,var(--maroon)_0px,var(--maroon)_1px,transparent_1px,transparent_60px)] pointer-events-none" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">

        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-end mb-20 sm:mb-28 reveal">
          <div>
            <div className="flex items-center gap-3 sm:gap-4 text-maroon">
              <span className="h-px w-10 sm:w-12 bg-maroon/40" />
              <span className="font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.5em]">How It Works</span>
            </div>
            <h2 className="mt-6 sm:mt-8 display-xl text-charcoal text-4xl sm:text-5xl lg:text-7xl leading-[0.95]">
              The Royal<br />
              <span className="display-italic text-gradient-gold">experience.</span>
            </h2>
          </div>
          <p className="font-serif italic text-charcoal/65 text-lg sm:text-xl leading-relaxed lg:pb-4">
            From the first conversation to the final farewell — five considered steps that transform your vision into an unforgettable reality.
          </p>
        </div>

        {/* Steps + image */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* Steps */}
          <div className="lg:col-span-7 space-y-0">
            {steps.map((s, i) => (
              <div
                key={s.step}
                className="reveal group grid grid-cols-[3rem_1fr] sm:grid-cols-[4rem_1fr] gap-4 sm:gap-6 border-b border-gold/15 py-8 sm:py-10 last:border-b-0"
                style={{ ["--i" as never]: i }}
              >
                {/* Step number + connector line */}
                <div className="flex flex-col items-center pt-1">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 border border-gold/50 grid place-items-center shrink-0 group-hover:bg-[#C8A45D] group-hover:border-[#C8A45D] transition-all duration-500">
                    <span className="font-mark text-[9px] sm:text-[10px] text-gold group-hover:text-white transition-colors duration-500">{s.step}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="mt-3 w-px flex-1 bg-gradient-to-b from-gold/30 to-transparent min-h-[2rem]" />
                  )}
                </div>

                {/* Content */}
                <div className="pb-2">
                  <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl text-charcoal group-hover:text-[#C8A45D] transition-colors duration-500">
                    {s.title}
                  </h3>
                  <p className="mt-3 sm:mt-4 font-serif text-charcoal/65 text-sm sm:text-base lg:text-[17px] leading-[1.85]">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Sticky image */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 reveal" style={{ ["--i" as never]: 1 }}>
            <div className="relative">
              <div className="absolute -top-4 -left-4 h-16 w-16 border-l border-t border-gold/60 z-10" />
              <div className="absolute -bottom-4 -right-4 h-16 w-16 border-r border-b border-gold/60 z-10" />
              <img
                src={img06}
                alt="Royal Tripura Vasini hall beautifully decorated"
                loading="lazy"
                className="w-full h-[400px] sm:h-[520px] lg:h-[680px] object-cover shadow-luxe"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              {/* Floating quote */}
              <div className="absolute bottom-8 left-6 right-6">
                <p className="font-display italic text-white text-xl sm:text-2xl leading-snug drop-shadow-lg">
                  "Every detail, composed<br />with devotion."
                </p>
                <div className="mt-3 h-px w-12 bg-gold" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
