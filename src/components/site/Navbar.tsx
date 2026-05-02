import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Occasions", to: "/occasions" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

const BRAND_INITIAL = "R";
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

  // Close mobile menu on route change
  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled || !isHome
          ? "bg-noir/90 backdrop-blur-xl border-b border-gold/15 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-12">
        <Link to="/" className="flex items-center gap-3 sm:gap-4 group">
          <div className="relative h-10 w-10 sm:h-12 sm:w-12">
            <div className="absolute inset-0 border border-gold/50 rotate-45 group-hover:rotate-[135deg] transition-transform duration-700" />
            <div className="absolute inset-0 grid place-items-center font-mark text-gold text-base sm:text-lg">{BRAND_INITIAL}</div>
          </div>
          <div className="leading-none">
            <div className="font-mark text-ivory text-[11px] sm:text-[13px] tracking-[0.25em]">{BRAND_NAME}</div>
            <div className="text-[8px] sm:text-[9px] uppercase tracking-[0.4em] sm:tracking-[0.45em] text-gold/70 mt-1 sm:mt-1.5">{BRAND_SUB}</div>
          </div>
        </Link>

        <ul className="hidden lg:flex items-center gap-10 xl:gap-12">
          {links.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                className="font-mark text-[11px] uppercase tracking-[0.35em] text-ivory/85 hover:text-gold transition-colors duration-500 relative group [&.active]:text-gold"
              >
                {l.label}
                <span className="absolute -bottom-2 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        <Link to={isHome ? "/#contact" : "/contact"} className="hidden lg:inline-flex btn-gold !py-3 !px-7">
          <span>Book Your Date</span>
        </Link>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          className="lg:hidden text-ivory p-1"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-noir/98 backdrop-blur-xl border-t border-gold/15">
          <ul className="flex flex-col px-6 py-8 gap-6">
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="text-ivory/90 font-mark uppercase tracking-[0.3em] text-sm hover:text-gold [&.active]:text-gold"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-gold mt-2 w-full text-center">
              <span>Book Your Date</span>
            </Link>
          </ul>
        </div>
      )}
    </header>
  );
}
