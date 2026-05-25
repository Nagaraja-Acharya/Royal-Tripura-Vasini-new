import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Link } from "@tanstack/react-router";

const faqs = [
  {
    q: "What is the maximum guest capacity at Royal Tripura Vasini?",
    a: "Royal Tripura Vasini can accommodate up to 7,000 guests in the main hall in a seated arrangement. Our open grounds can host up to 10,000 guests for large-scale events. The lawns offer an additional 1,000-seat capacity for intimate outdoor gatherings.",
  },
  {
    q: "How far in advance should I book the venue?",
    a: "We recommend booking at least 6–12 months in advance for wedding seasons (October–February and April–June). For corporate events and cultural programs, 3–4 months is generally sufficient. However, we do accommodate last-minute bookings subject to availability.",
  },
  {
    q: "What catering options are available?",
    a: "Royal Tripura Vasini features separate Veg and Non-Veg kitchens with premium culinary facilities. We work with a curated network of top catering partners, or you are welcome to bring your own approved caterer. Our team will coordinate access and logistics seamlessly.",
  },
  {
    q: "How many cars can be parked at the venue?",
    a: "We offer ample parking for up to 3,000 vehicles within our premises — one of the largest parking capacities in the region. This ensures completely stress-free arrivals and departures for all your guests.",
  },
  {
    q: "Are luxury rooms available for guests and the bridal party?",
    a: "Yes. Royal Tripura Vasini features 31 luxury rooms available for guests, the bridal party, and family members. These opulent suites are equipped with premium amenities and can be booked as part of your event package.",
  },
  {
    q: "Is the venue fully air-conditioned with power backup?",
    a: "Yes. The entire venue — including the main hall, lawns, suites, and all common areas — is fully air-conditioned with whisper-quiet climate control. We maintain 24/7 power supply with complete backup systems to ensure uninterrupted comfort.",
  },
  {
    q: "What security arrangements are in place?",
    a: "Royal Tripura Vasini maintains comprehensive CCTV surveillance across all premises along with professional security guards on duty around the clock. Your guests' safety and comfort is our highest priority.",
  },
  {
    q: "What is the booking and cancellation policy?",
    a: "A 30% advance secures your date. The balance is due 30 days before the event. Cancellations made more than 60 days prior receive a full refund of the advance. Within 60 days, a partial refund applies. Please contact us for the complete policy document.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative bg-bone py-24 sm:py-32 lg:py-44 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.025] [background-image:repeating-linear-gradient(0deg,var(--maroon)_0px,var(--maroon)_1px,transparent_1px,transparent_80px)] pointer-events-none" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">

        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-end mb-16 sm:mb-24 reveal">
          <div>
            <div className="flex items-center gap-3 sm:gap-4 text-maroon">
              <span className="h-px w-10 sm:w-12 bg-maroon/40" />
              <span className="font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.5em]">Common Questions</span>
            </div>
            <h2 className="mt-6 sm:mt-8 display-xl text-charcoal text-4xl sm:text-5xl lg:text-7xl leading-[0.95]">
              Everything<br />
              you need to<br />
              <span className="display-italic text-gradient-gold">know.</span>
            </h2>
          </div>
          <div className="lg:pb-4">
            <p className="font-serif italic text-charcoal/65 text-lg sm:text-xl leading-relaxed">
              We've answered the questions we hear most often. If yours isn't here, our royal concierge team is always a call away.
            </p>
            <a
              href="tel:+919800000000"
              className="mt-8 inline-flex items-center gap-3 font-mark text-[10px] uppercase tracking-[0.4em] text-maroon hover:text-gold transition-colors duration-500"
            >
              <span className="h-px w-8 bg-current" />
              Call Us Directly
            </a>
          </div>
        </div>

        {/* Accordion */}
        <div className="max-w-4xl mx-auto reveal" style={{ ["--i" as never]: 1 }}>
          {faqs.map((faq, i) => (
            <div key={i} className="border-t border-gold/20 last:border-b">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full text-left py-6 sm:py-8 flex items-start justify-between gap-6 group"
              >
                <span className={`font-display text-lg sm:text-xl lg:text-2xl leading-snug transition-colors duration-400 ${
                  open === i ? "text-maroon" : "text-charcoal group-hover:text-maroon"
                }`}>
                  {faq.q}
                </span>
                <div className={`shrink-0 mt-1 h-7 w-7 sm:h-8 sm:w-8 border grid place-items-center transition-all duration-500 ${
                  open === i ? "border-[#C8A45D] bg-[#C8A45D] text-white" : "border-gold/40 text-gold group-hover:border-[#C8A45D] group-hover:text-[#C8A45D]"
                }`}>
                  {open === i
                    ? <Minus className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={2} />
                    : <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={2} />
                  }
                </div>
              </button>

              <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
                open === i ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
              }`}>
                <p className="pb-8 sm:pb-10 font-serif text-charcoal/70 text-base sm:text-[17px] leading-[1.9] max-w-3xl">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 sm:mt-20 text-center reveal" style={{ ["--i" as never]: 2 }}>
          <p className="font-serif italic text-charcoal/55 text-base sm:text-lg mb-6">Still have questions?</p>
          <Link to="/contact" className="btn-gold !text-[#C8A45D] !border-[#C8A45D] hover:!text-white inline-flex">
            <span>Get in Touch</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
