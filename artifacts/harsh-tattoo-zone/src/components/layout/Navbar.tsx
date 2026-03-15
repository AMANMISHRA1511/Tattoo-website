import { Link, useLocation } from "wouter";
import { Menu, X, Phone, MapPin, Clock } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const INSTAGRAM_URL = "https://www.instagram.com/harshtattoozone?igsh=Nm9kd2RweWZhcWlp";
const WHATSAPP_URL = "https://wa.me/917559168449";
const PHONE = "+91 75591 68449";

function InstagramIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location === "/";

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const goToSection = useCallback((sectionId: string) => {
    setMobileOpen(false);
    const doScroll = () => {
      if (sectionId === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        const offset = 80;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    };
    // Wait for menu close animation, then scroll
    setTimeout(doScroll, 320);
  }, []);

  const handleNavClick = useCallback((sectionId: string) => {
    if (isHome) {
      goToSection(sectionId);
    } else {
      setMobileOpen(false);
      const hash = sectionId === "top" ? "" : `#${sectionId}`;
      window.location.href = `/${hash}`;
    }
  }, [isHome, goToSection]);

  const navItems = [
    { label: "Studio", section: "top" },
    { label: "Services", section: "services" },
    { label: "Gallery", section: "gallery" },
    { label: "Contact", section: "contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled || mobileOpen
            ? "bg-[#080809]/95 backdrop-blur-xl border-b border-white/5 shadow-2xl py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-12 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" onClick={() => handleNavClick("top")} className="flex flex-col leading-none">
            <span className="font-serif text-xl md:text-2xl font-black tracking-[0.2em] text-white hover:text-primary transition-colors duration-300">
              HARSH
            </span>
            <span className="text-[0.5rem] tracking-[0.45em] text-zinc-500 uppercase font-light">
              Tattoo Zone
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.section)}
                className="px-4 py-2 text-[0.7rem] tracking-[0.2em] uppercase font-semibold text-zinc-400 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-200 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 text-[0.7rem] tracking-[0.2em] uppercase font-semibold text-zinc-400 hover:text-white rounded-lg hover:bg-white/5 transition-all duration-200"
            >
              Instagram
            </a>
            <div className="w-px h-5 bg-white/10 mx-2" />
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-all duration-300"
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)"; }}
            >
              <InstagramIcon size={15} />
            </a>
            <Link
              href="/book"
              className="ml-2 px-5 py-2.5 bg-primary text-white text-[0.7rem] font-black tracking-[0.2em] uppercase rounded-lg hover:bg-rose-700 transition-all duration-300 shadow-[0_0_20px_rgba(225,29,72,0.25)] hover:shadow-[0_0_30px_rgba(225,29,72,0.45)]"
            >
              Book Now
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden relative z-10 w-10 h-10 flex items-center justify-center text-white rounded-lg"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
                  <X size={22} />
                </motion.span>
              ) : (
                <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}>
                  <Menu size={22} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* Full-screen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden"
            style={{ background: "rgba(4,4,5,0.98)" }}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.28, ease: "easeInOut" }}
              className="absolute inset-0 flex flex-col"
            >
              {/* Header space */}
              <div className="h-16" />

              {/* Nav links */}
              <nav className="flex-1 flex flex-col justify-center px-8 gap-1">
                {navItems.map((item, i) => (
                  <motion.button
                    key={item.label}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, duration: 0.25 }}
                    onClick={() => handleNavClick(item.section)}
                    className="text-left py-4 text-2xl font-serif font-bold text-zinc-300 hover:text-white hover:pl-3 transition-all duration-200 border-b border-white/5 cursor-pointer"
                  >
                    {item.label}
                  </motion.button>
                ))}
                <motion.a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + navItems.length * 0.06, duration: 0.25 }}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 py-4 text-2xl font-serif font-bold text-zinc-300 hover:text-white hover:pl-3 transition-all duration-200 border-b border-white/5"
                >
                  <InstagramIcon size={20} /> Instagram
                </motion.a>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.3 }}
                  className="pt-8 space-y-3"
                >
                  <Link
                    href="/book"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center w-full py-4 bg-primary text-white text-sm font-black tracking-[0.25em] uppercase rounded-2xl hover:bg-rose-700 transition-all duration-300 shadow-[0_0_30px_rgba(225,29,72,0.3)]"
                  >
                    Book Appointment
                  </Link>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-4 border border-[#25D366]/40 text-[#25D366] text-sm font-bold tracking-[0.15em] uppercase rounded-2xl hover:bg-[#25D366] hover:text-white transition-all duration-300"
                  >
                    <WhatsAppIcon size={18} /> WhatsApp Us
                  </a>
                </motion.div>
              </nav>

              {/* Footer info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.3 }}
                className="px-8 pb-10 space-y-3"
              >
                <div className="h-px bg-white/5 mb-5" />
                <div className="flex items-center gap-2.5 text-zinc-600 text-xs">
                  <Clock size={13} className="text-primary shrink-0" />
                  Open Daily: 10 AM – 10 PM
                </div>
                <a href="tel:+917559168449" className="flex items-center gap-2.5 text-zinc-600 text-xs hover:text-white transition-colors">
                  <Phone size={13} className="text-primary shrink-0" /> {PHONE}
                </a>
                <div className="flex items-start gap-2.5 text-zinc-600 text-xs">
                  <MapPin size={13} className="text-primary shrink-0 mt-0.5" />
                  Naigaon East, Vasai-Virar, Maharashtra
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
