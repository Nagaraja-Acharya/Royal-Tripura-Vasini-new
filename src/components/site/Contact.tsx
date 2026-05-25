import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", event: "Wedding", date: "", message: "" });
  const upd = (k: string, v: string) => setForm({ ...form, [k]: v });

  return (
    <section id="contact" className="relative bg-bone overflow-hidden">

      {/* ── Top: Form + Info ── */}
      <div className="py-24 sm:py-32 lg:py-44">
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">

          {/* Section header */}
          <div className="text-center max-w-2xl mx-auto reveal mb-14 sm:mb-20">
            <div className="inline-flex items-center gap-3 sm:gap-4 text-maroon">
              <span className="h-px w-10 sm:w-12 bg-maroon/40" />
              <span className="font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.4em] sm:tracking-[0.5em]">Begin the Journey</span>
              <span className="h-px w-10 sm:w-12 bg-maroon/40" />
            </div>
            <h2 className="mt-8 sm:mt-10 display-xl text-charcoal text-4xl sm:text-5xl lg:text-7xl">
              Reserve your{" "}
              <span className="display-italic text-gradient-gold">date.</span>
            </h2>
            <p className="mt-6 sm:mt-8 font-serif italic text-charcoal/70 text-base sm:text-lg">
              Share a few details — our royal concierge will respond within four working hours.
            </p>
          </div>

          {/* Two-column: Form + Info */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">

            {/* Form */}
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="relative bg-card p-8 sm:p-10 lg:p-14 shadow-luxe ring-gold-inset reveal"
            >
              <div className="absolute -top-3 -left-3 h-12 w-12 sm:h-16 sm:w-16 border-l border-t border-gold" />
              <div className="absolute -bottom-3 -right-3 h-12 w-12 sm:h-16 sm:w-16 border-r border-b border-gold" />

              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl text-charcoal">
                Let us begin a <span className="display-italic text-maroon">conversation.</span>
              </h3>

              <div className="mt-10 sm:mt-12 grid sm:grid-cols-2 gap-x-8 sm:gap-x-10 gap-y-2">
                <div className={`field ${form.name ? "has-value" : ""}`}>
                  <input id="name" type="text" placeholder=" " value={form.name} onChange={(e) => upd("name", e.target.value)} required />
                  <label htmlFor="name">Full Name</label>
                </div>
                <div className={`field ${form.phone ? "has-value" : ""}`}>
                  <input id="phone" type="tel" placeholder=" " value={form.phone} onChange={(e) => upd("phone", e.target.value)} required />
                  <label htmlFor="phone">Phone Number</label>
                </div>
                <div className="field has-value">
                  <select id="event" value={form.event} onChange={(e) => upd("event", e.target.value)}>
                    <option>Wedding</option>
                    <option>Reception</option>
                    <option>Engagement</option>
                    <option>Birthday Soirée</option>
                    <option>Cultural Program</option>
                    <option>Corporate Event</option>
                    <option>Other</option>
                  </select>
                  <label htmlFor="event">Occasion</label>
                </div>
                <div className={`field ${form.date ? "has-value" : ""}`}>
                  <input id="date" type="date" placeholder=" " value={form.date} onChange={(e) => upd("date", e.target.value)} />
                  <label htmlFor="date">Preferred Date</label>
                </div>
                <div className={`field sm:col-span-2 ${form.message ? "has-value" : ""}`}>
                  <textarea id="message" rows={4} placeholder=" " value={form.message} onChange={(e) => upd("message", e.target.value)} />
                  <label htmlFor="message">Tell us about your event</label>
                </div>
              </div>

              <button type="submit" className="btn-gold mt-10 sm:mt-12 !text-[#C8A45D] !border-[#C8A45D] hover:!text-white w-full sm:w-auto">
                <span>{sent ? "Thank you ✦" : "Check Availability"}</span>
              </button>
            </form>

            {/* Contact info card */}
            <div className="bg-gradient-to-br from-[#F5E8D3] to-[#F8F5EF] text-[#2B2B2B] ring-1 ring-[#C8A45D]/20 p-8 sm:p-10 lg:p-12 shadow-luxe relative overflow-hidden reveal" style={{ ["--i" as never]: 1 }}>
              <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#C8A45D]/8 blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#F5E8D3]/30 to-transparent pointer-events-none" />

              <div className="relative">
                <h3 className="font-display text-2xl sm:text-3xl text-[#2B2B2B]">
                  Find your way <span className="display-italic text-gradient-gold">to us.</span>
                </h3>
                <p className="mt-3 font-serif italic text-[#3A312A]/55 text-sm sm:text-base">
                  Royal Tripura Vasini — Bellary Rd, Armane Nagar 2.
                </p>

                <div className="mt-8 sm:mt-10 space-y-5 sm:space-y-6">
                  <Info icon={MapPin} title="Address">
                    Bellary Rd, Armane Nagar 2<br />Jayamahal, Bengaluru, Karnataka 560080
                  </Info>
                  <Info icon={Phone} title="Telephone">+91 90555 65565</Info>
                  <Info icon={Mail} title="Correspondence">royaltripuravasini@gmail.com</Info>
                  <Info icon={Clock} title="Hours">Open daily · 9:00 AM – 9:00 PM</Info>
                </div>

                {/* Directions CTA */}
                <a
                  href="https://www.google.com/maps/place/13.010962188285522,77.58469480859354"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-10 inline-flex items-center gap-3 border border-[#C8A45D]/40 text-[#C8A45D] font-mark text-[10px] uppercase tracking-[0.35em] px-5 py-3 hover:bg-[#C8A45D] hover:text-white transition-all duration-500"
                >
                  <Navigation className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Full-width Creative Map ── */}
      <div className="relative w-full">

        {/* Gold top border line */}
        <div className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

        {/* Map container */}
        <div className="relative h-[420px] sm:h-[500px] lg:h-[580px] w-full overflow-hidden">

          {/* Iframe */}
          <iframe
            title="Royal Tripura Vasini Bengaluru location"
            src="https://www.google.com/maps?q=13.010962188285522,77.58469480859354&z=17&ll=13.010962188285522,77.58469480859354&output=embed"
            className="absolute inset-0 w-full h-full border-0 grayscale-[0.3] contrast-[1.05] saturate-[0.85]"
            loading="lazy"
            allowFullScreen
          />

          {/* Dark vignette edges */}
          <div className="absolute inset-0 pointer-events-none [background:radial-gradient(ellipse_at_center,transparent_40%,rgba(200,164,93,0.15)_100%)]" />
          <div className="absolute inset-x-0 top-0 h-20 pointer-events-none bg-gradient-to-b from-bone to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-20 pointer-events-none bg-gradient-to-t from-[#F8F5EF]/50 to-transparent" />

          {/* Gold corner frames */}
          <div className="absolute top-6 left-6 h-10 w-10 sm:h-14 sm:w-14 border-l-2 border-t-2 border-gold/70 pointer-events-none z-10" />
          <div className="absolute top-6 right-6 h-10 w-10 sm:h-14 sm:w-14 border-r-2 border-t-2 border-gold/70 pointer-events-none z-10" />
          <div className="absolute bottom-6 left-6 h-10 w-10 sm:h-14 sm:w-14 border-l-2 border-b-2 border-gold/70 pointer-events-none z-10" />
          <div className="absolute bottom-6 right-6 h-10 w-10 sm:h-14 sm:w-14 border-r-2 border-b-2 border-gold/70 pointer-events-none z-10" />

          {/* Floating location card — centered */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
            <div className="relative bg-white/90 backdrop-blur-md border border-[#C8A45D]/30 shadow-luxe px-5 sm:px-8 py-4 sm:py-5 shadow-luxe flex items-center gap-4 sm:gap-5 whitespace-nowrap">
              {/* Animated pulse pin */}
              <div className="relative shrink-0">
                <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-gold/20 flex items-center justify-center">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-gold" strokeWidth={1.5} />
                </div>
                <span className="absolute inset-0 rounded-full border border-gold/50 animate-ping opacity-60" />
              </div>

              <div>
                <div className="font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.4em] text-gold/80">Royal Tripura Vasini</div>
                <div className="font-serif italic text-[#3A312A]/70 text-xs sm:text-sm mt-0.5">Bellary Rd, Armane Nagar 2, Bengaluru 560080</div>
              </div>

              {/* Gold accent line left */}
              <div className="absolute -left-px top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-gold to-transparent" />
            </div>

            {/* Pin stem */}
            <div className="mx-auto w-px h-4 bg-gradient-to-b from-gold/60 to-transparent" />
          </div>
        </div>

        {/* Gold bottom border line */}
        <div className="absolute inset-x-0 bottom-0 z-10 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>

    </section>
  );
}

function Info({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 sm:gap-5 items-start border-t border-gold/15 pt-5 sm:pt-6 first:border-0 first:pt-0">
      <div className="grid place-items-center h-9 w-9 sm:h-10 sm:w-10 border border-gold/40 shrink-0">
        <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gold" strokeWidth={1.3} />
      </div>
      <div>
        <div className="font-mark text-[10px] tracking-[0.35em] text-gold/80 uppercase">{title}</div>
        <div className="mt-1.5 sm:mt-2 text-[#3A312A]/90 text-sm sm:text-[15px] leading-relaxed font-serif">{children}</div>
      </div>
    </div>
  );
}
