import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube } from "lucide-react";
import logoImg from "@/photos/ROYAL Tripuravasini logo pdf-07.webp";

export function Footer() {
  return (
    <footer className="relative bg-[#F5E8D3] text-[#2B2B2B] pt-20 sm:pt-24 pb-10 overflow-hidden grain">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 font-display italic text-[12rem] sm:text-[16rem] lg:text-[24rem] leading-none text-[#C8A45D]/[0.06] select-none pointer-events-none whitespace-nowrap">
        Royal
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
        <div className="grid sm:grid-cols-2 md:grid-cols-12 gap-10 sm:gap-12">
          <div className="sm:col-span-2 md:col-span-5">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="relative h-10 w-10 sm:h-12 sm:w-12 shrink-0">
                <div className="absolute inset-0 border border-gold/50 rotate-45" />
                <img
                  src={logoImg}
                  alt="Royal Tripuravasini logo"
                  className="relative h-full w-full object-contain"
                />
              </div>
              <div className="leading-none">
                <div className="font-mark text-[#2B2B2B] text-[11px] sm:text-[13px] tracking-[0.25em]">ROYAL TRIPURA VASINI</div>
                <div className="text-[8px] sm:text-[9px] uppercase tracking-[0.4em] sm:tracking-[0.45em] text-gold/70 mt-1 sm:mt-1.5">Palace · Grand Event Venue</div>
              </div>
            </div>
            <p className="mt-6 sm:mt-8 text-[#3A312A]/65 max-w-md font-serif italic text-base sm:text-lg leading-relaxed">
              "Where every celebration is woven into a tapestry of grandeur, tradition, and timeless royal elegance."
            </p>
            <div className="mt-6 sm:mt-8 inline-flex items-center gap-3 text-gold/70">
              <span className="h-px w-10 bg-gold/40" />
              <span className="font-mark text-[9px] sm:text-[10px] uppercase tracking-[0.4em]">Tripura · India</span>
            </div>

            {/* Social Icons */}
            <div className="mt-6 sm:mt-8 flex items-center gap-3">
              <a
                href="https://www.instagram.com/theroyal_tripuravasini?igsh=MTZobGNqbnA5dzZhYg%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="group grid place-items-center h-9 w-9 border border-[#C8A45D]/30 text-[#C8A45D]/70 hover:border-[#C8A45D] hover:text-[#C8A45D] hover:bg-[#C8A45D]/8 transition-all duration-500"
              >
                <Instagram className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
              <a
                href="https://www.facebook.com/share/1HeWZQKSNa/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="group grid place-items-center h-9 w-9 border border-[#C8A45D]/30 text-[#C8A45D]/70 hover:border-[#C8A45D] hover:text-[#C8A45D] hover:bg-[#C8A45D]/8 transition-all duration-500"
              >
                <Facebook className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
              <a
                href="https://youtube.com/@royaltripuravasini?si=-S7BmWK-G2qC1cyC"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="group grid place-items-center h-9 w-9 border border-[#C8A45D]/30 text-[#C8A45D]/70 hover:border-[#C8A45D] hover:text-[#C8A45D] hover:bg-[#C8A45D]/8 transition-all duration-500"
              >
                <Youtube className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mark text-[10px] uppercase tracking-[0.4em] text-gold mb-5 sm:mb-6">Navigate</h4>
            <ul className="space-y-3 sm:space-y-4 text-[14px] sm:text-[15px] text-[#3A312A]/75 font-serif">
              {[
                { label: "Home", to: "/" },
                { label: "About", to: "/about" },
                { label: "Occasions", to: "/occasions" },
                { label: "Gallery", to: "/gallery" },
                { label: "Contact", to: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="hover:text-gold transition-colors duration-500">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-mark text-[10px] uppercase tracking-[0.4em] text-gold mb-5 sm:mb-6">Visit</h4>
            <address className="not-italic text-[14px] sm:text-[15px] text-[#3A312A]/75 font-serif leading-relaxed space-y-2">
              <div>Bellary Rd, Armane Nagar 2</div>
              <div>Jayamahal, Bengaluru, Karnataka 560080</div>
              <div className="pt-3 text-gold/85">+91 90555 65565</div>
              <div className="text-[#3A312A]/65">royaltripuravasini@gmail.com</div>
            </address>
          </div>
        </div>

        <div className="mt-14 sm:mt-20 pt-8 border-t border-[#C8A45D]/25 flex flex-col sm:flex-row justify-between gap-3 text-[10px] sm:text-[11px] font-mark uppercase tracking-[0.3em] text-[#3A312A]/40">
          <span>© {new Date().getFullYear()} Royal Tripura Vasini</span>
          <span>
            Designed & Developed by{" "}
            <a
              href="https://www.dotdesigntech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C8A45D]/70 hover:text-[#B8863B] transition-colors duration-500"
            >
              Dot Design
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
