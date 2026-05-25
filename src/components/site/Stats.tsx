import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 7000, suffix: "+", label: "Guests in Main Hall" },
  { value: 15, suffix: "", label: "Years of Royal Hospitality" },
  { value: 2000, suffix: "+", label: "Celebrations Curated" },
  { value: 31, suffix: "", label: "Luxury Palace Rooms" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        const dur = 2200;
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 4);
          setN(Math.floor(eased * value));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);
  return (
    <span ref={ref} className="font-display text-5xl sm:text-6xl lg:text-8xl text-gradient-gold leading-none">
      {n.toLocaleString()}{suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative bg-gradient-to-br from-[#F5E8D3] via-[#F8F5EF] to-[#F5E8D3] text-[#2B2B2B] py-20 sm:py-28 lg:py-36 overflow-hidden grain">
      <div className="absolute inset-0 opacity-[0.04] [background-image:repeating-linear-gradient(45deg,transparent,transparent_3px,rgba(200,164,93,1)_3px,rgba(200,164,93,1)_4px)]" />
      <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-[#C8A45D]/10 blur-[120px]" />
      <div className="absolute -bottom-40 right-1/4 h-96 w-96 rounded-full bg-[#C8A45D]/8 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
        <div className="text-center mb-14 sm:mb-20 reveal">
          <div className="inline-flex items-center gap-3 sm:gap-4 text-gold/80">
            <span className="h-px w-10 sm:w-12 bg-gold/40" />
            <span className="font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.5em]">In Numbers</span>
            <span className="h-px w-10 sm:w-12 bg-gold/40" />
          </div>
          <h2 className="mt-6 sm:mt-8 font-display italic text-2xl sm:text-3xl lg:text-4xl text-[#2B2B2B]/90 max-w-2xl mx-auto px-4">
            "A measured testament to fifteen years of devoted royal craft."
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 sm:gap-y-16 gap-x-4 sm:gap-x-8 reveal">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`text-center px-2 sm:px-4 ${i < 3 ? "lg:border-r border-gold/15" : ""}`}
            >
              <Counter value={s.value} suffix={s.suffix} />
              <div className="mt-4 sm:mt-6 font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.35em] text-[#3A312A]/65 leading-relaxed max-w-[160px] sm:max-w-[180px] mx-auto">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
