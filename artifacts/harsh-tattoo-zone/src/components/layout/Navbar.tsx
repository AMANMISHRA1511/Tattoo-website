import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const INSTAGRAM_URL = "https://www.instagram.com/harshtattoozone?igsh=Nm9kd2RweWZhcWlp";

function InstagramIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = location === "/";

  const navLinks = [
    { label: "Studio", action: () => isHome ? window.scrollTo({ top: 0, behavior: "smooth" }) : (window.location.href = "/") },
    { label: "Services", action: () => isHome ? scrollToSection("services") : (window.location.href = "/#services") },
    { label: "Gallery", action: () => isHome ? scrollToSection("gallery") : (window.location.href = "/#gallery") },
    { label: "Instagram", action: () => window.open(INSTAGRAM_URL, "_blank") },
    { label: "Contact", action: () => isHome ? scrollToSection("contact") : (window.location.href = "/#contact") },
  ];

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-white/5 py-3 shadow-2xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="group flex flex-col leading-none gap-0.5">
          <span className="font-serif text-2xl md:text-3xl font-black tracking-[0.2em] text-white group-hover:text-primary transition-colors duration-300">
            HARSH
          </span>
          <span className="text-[0.55rem] tracking-[0.45em] text-zinc-500 font-light uppercase">
            Tattoo Zone
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={link.action}
              className="px-4 py-2 text-xs tracking-[0.2em] uppercase font-medium text-zinc-400 hover:text-white transition-colors duration-200 rounded-md hover:bg-white/5 cursor-pointer"
            >
              {link.label}
            </button>
          ))}

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            title="Instagram @harshtattoozone"
            className="ml-2 w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-all duration-300"
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.05)";
            }}
          >
            <InstagramIcon size={16} />
          </a>

          <Link
            href="/book"
            className="ml-3 px-5 py-2.5 bg-primary text-white text-xs font-bold tracking-[0.2em] uppercase rounded-md hover:bg-rose-700 transition-all duration-300 shadow-[0_0_20px_rgba(225,29,72,0.2)] hover:shadow-[0_0_30px_rgba(225,29,72,0.4)]"
          >
            Book Now
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden w-10 h-10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors rounded-lg hover:bg-white/5"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-[#080809] border-t border-white/5 shadow-2xl"
          >
            <div className="flex flex-col px-6 py-8 gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => { link.action(); closeMobile(); }}
                  className="text-left py-3 px-4 text-sm tracking-[0.2em] uppercase text-zinc-400 hover:text-white hover:bg-white/5 transition-all rounded-lg cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
              <div className="h-px bg-white/5 my-3" />
              <Link
                href="/book"
                onClick={closeMobile}
                className="text-center py-4 bg-primary text-white text-sm font-bold tracking-[0.2em] uppercase rounded-xl hover:bg-rose-700 transition-all duration-300"
              >
                Book Appointment
              </Link>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                onClick={closeMobile}
                className="flex items-center justify-center gap-2 py-3 text-zinc-500 hover:text-white text-xs tracking-widest uppercase transition-colors"
              >
                <InstagramIcon size={14} /> @harshtattoozone
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
