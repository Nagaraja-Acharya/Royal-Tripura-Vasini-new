import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import logoImg from "@/photos/ROYAL Tripuravasini logo pdf-07.webp";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Occasions", to: "/occasions" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

const BRAND_NAME = "ROYAL TRIPURA VASINI";
const BRAND_SUB = "Palace · Grand Event Venue";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled || !isHome
          ? "bg-noir/95 backdrop-blur-xl border-b border-gold/15 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-12">
        <Link to="/" className="flex items-center gap-3 sm:gap-4">
          <div className="h-10 w-auto sm:h-12">
            <img
              src={logoImg}
              alt="Royal Tripuravasini logo"
              className="h-full w-auto object-contain"
            />
          </div>
          <div className="leading-none hidden sm:block">
            <div className="font-mark text-ivory text-[11px] sm:text-[13px] tracking-[0.25em]">{BRAND_NAME}</div>
            <div className="text-[8px] sm:text-[9px] uppercase tracking-[0.4em] sm:tracking-[0.45em] text-gold/70 mt-1 sm:mt-1.5">{BRAND_SUB}</div>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-10 xl:gap-12">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="font-mark text-[11px] uppercase tracking-[0.35em] text-ivory/85 hover:text-gold transition-colors duration-500 relative group"
            >
              {l.label}
              <span className="absolute -bottom-2 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <Link to={isHome ? "/#contact" : "/contact"} className="btn-gold !py-3 !px-7">
            <span>Book Your Date</span>
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          className="lg:hidden text-ivory p-2 rounded-md border border-gold/20 bg-noir/80 hover:border-gold/40 transition-colors duration-300"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-noir/98 backdrop-blur-xl border-t border-gold/15">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12 py-6">
            <div className="flex items-center justify-between gap-4 mb-6">
              <Link to="/" className="flex items-center gap-3">
                <img src={logoImg} alt="Royal Tripuravasini logo" className="h-10 w-auto object-contain" />
                <span className="font-mark text-sm uppercase tracking-[0.35em] text-ivory">Menu</span>
              </Link>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="text-ivory p-2 rounded-md border border-gold/20 hover:border-gold/40 transition-colors duration-300"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <ul className="flex flex-col gap-3">
              {links.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="block w-full rounded-[0.85rem] border border-gold/20 bg-noir/90 px-4 py-3 text-ivory/90 text-sm font-mark uppercase tracking-[0.35em] hover:bg-gold/10 transition-colors duration-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-[0.85rem] bg-gold px-4 py-3 text-sm font-mark uppercase tracking-[0.35em] text-noir shadow-lg shadow-gold/20 hover:bg-gold/95 transition-all duration-300"
              >
                Book Your Date
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
