import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { useEffect, useState } from "react";
import {
  ArrowRight, ChevronRight, PenTool, Focus, PaintBucket,
  Clock, MapPin, Phone, Mail, Star, X, ZoomIn, Shield, Award, Heart,
} from "lucide-react";

const INSTAGRAM_URL = "https://www.instagram.com/harshtattoozone?igsh=Nm9kd2RweWZhcWlp";
const WHATSAPP_URL = "https://wa.me/917559168449";
const PHONE_NUMBER = "+91 75591 68449";
const STUDIO_EMAIL = "harshtattoozone77@gmail.com";

function InstagramIcon({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function WhatsAppIcon({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

const BASE = import.meta.env.BASE_URL;

const GALLERY_IMAGES = [
  { src: `${BASE}instagram/photo_01.jpg`, label: "Custom Tattoo Work", postUrl: "https://www.instagram.com/p/DQErZ06Ek3-/" },
  { src: `${BASE}instagram/photo_02.jpg`, label: "Tattoo Art", postUrl: "https://www.instagram.com/p/DNqNZYPS1Bq/" },
  { src: `${BASE}instagram/photo_03.jpg`, label: "Studio Work", postUrl: "https://www.instagram.com/p/DLXaN_8S-F6/" },
  { src: `${BASE}instagram/photo_04.jpg`, label: "Ink Design", postUrl: "https://www.instagram.com/p/DVtLv9nDHf-/" },
  { src: `${BASE}instagram/photo_05.jpg`, label: "Custom Design", postUrl: "https://www.instagram.com/p/DVD9-K-DB-h/" },
  { src: `${BASE}instagram/photo_06.jpg`, label: "Tattoo Art", postUrl: "https://www.instagram.com/p/DUniKIrkrm7/" },
];

const INSTAGRAM_PREVIEW_PHOTOS = [
  { src: `${BASE}instagram/photo_07.jpg`, postUrl: "https://www.instagram.com/p/DUdXDVWjPYj/" },
  { src: `${BASE}instagram/photo_08.jpg`, postUrl: "https://www.instagram.com/p/DUVntqZjIqW/" },
  { src: `${BASE}instagram/photo_09.jpg`, postUrl: "https://www.instagram.com/p/DUGDqnljP3L/" },
  { src: `${BASE}instagram/photo_10.jpg`, postUrl: "https://www.instagram.com/p/DTz0mzFjKvJ/" },
  { src: `${BASE}instagram/photo_11.jpg`, postUrl: "https://www.instagram.com/p/DTK25ssjC-z/" },
  { src: `${BASE}instagram/photo_12.jpg`, postUrl: "https://www.instagram.com/p/DS7ZjI3DBKg/" },
];

const TESTIMONIALS = [
  {
    name: "Rohan Mehta",
    text: "Harsh bhai is an absolute master. Got my sleeve done here — cleanest lines I've ever seen. The studio is hygienic and the vibe is great. 10/10 would recommend to anyone!",
    rating: 5,
    tag: "Full Sleeve",
  },
  {
    name: "Priya Sharma",
    text: "I was nervous about getting my first tattoo but they made me so comfortable. The design came out even better than what I had imagined. Brilliant artist!",
    rating: 5,
    tag: "First Tattoo",
  },
  {
    name: "Aniket Patil",
    text: "Came in for a cover-up of an old tattoo I hated. Walked out with a piece I'm absolutely in love with. Very skilled and patient artist. Highly recommended!",
    rating: 5,
    tag: "Cover-Up",
  },
];

const SERVICES = [
  {
    title: "Custom Design",
    desc: "Unique artwork crafted exclusively for your body. Every piece is a one-of-a-kind collaboration between you and our artist.",
    icon: <PenTool size={28} className="text-primary" />,
  },
  {
    title: "Realism & Portraits",
    desc: "Hyper-realistic portraits, animals, and nature scenes rendered with photographic precision and stunning detail.",
    icon: <Focus size={28} className="text-primary" />,
  },
  {
    title: "Cover-Up Expert",
    desc: "Transform an old tattoo you no longer love into beautiful, fresh artwork. Our expert cover-up techniques are seamless.",
    icon: <PaintBucket size={28} className="text-primary" />,
  },
  {
    title: "Geometric & Mandala",
    desc: "Precision geometric patterns and mandala designs that flow perfectly with the natural curves of your body.",
    icon: <Award size={28} className="text-primary" />,
  },
  {
    title: "Fine Line & Script",
    desc: "Delicate fine-line work and elegant lettering — from minimalist designs to complex illustrative styles.",
    icon: <Heart size={28} className="text-primary" />,
  },
  {
    title: "Safe & Hygienic",
    desc: "We use only single-use needles, premium inks, and maintain strict sterilization protocols for your complete safety.",
    icon: <Shield size={28} className="text-primary" />,
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, ease: "easeOut" },
};

function Lightbox({ images, index, onClose, onNext, onPrev }: {
  images: typeof GALLERY_IMAGES;
  index: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNext, onPrev]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="relative max-w-3xl max-h-[85vh] w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={images[index].src}
          alt={images[index].label}
          className="w-full h-full object-contain rounded-xl"
          style={{ maxHeight: "75vh" }}
        />
        <div className="absolute bottom-0 left-0 right-0 text-center p-4 flex items-center justify-center gap-3">
          <span className="inline-block bg-black/60 backdrop-blur-sm text-white text-sm px-4 py-2 rounded-full tracking-widest uppercase border border-white/10">
            {images[index].label}
          </span>
          <a
            href={images[index].postUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-black/60 backdrop-blur-sm text-white text-xs px-4 py-2 rounded-full border border-white/10 hover:border-white/40 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <InstagramIcon size={13} /> View on Instagram
          </a>
        </div>
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 w-10 h-10 bg-white/10 hover:bg-primary rounded-full flex items-center justify-center text-white transition-colors duration-200 border border-white/10"
        >
          <X size={18} />
        </button>
        <button
          onClick={onPrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-primary rounded-full flex items-center justify-center text-white transition-colors duration-200 border border-white/10"
        >
          <ChevronRight size={20} className="rotate-180" />
        </button>
        <button
          onClick={onNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-primary rounded-full flex items-center justify-center text-white transition-colors duration-200 border border-white/10"
        >
          <ChevronRight size={20} />
        </button>
        <p className="text-center text-zinc-600 text-xs mt-3 tracking-widest">
          {index + 1} / {images.length} — Press ESC to close, ← → to navigate
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function Home() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const id = hash.replace("#", "");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, []);

  const openLightbox = (idx: number) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);
  const nextImg = () => setLightboxIdx((i) => (i !== null ? (i + 1) % GALLERY_IMAGES.length : 0));
  const prevImg = () => setLightboxIdx((i) => (i !== null ? (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length : 0));

  return (
    <div className="bg-background min-h-screen overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1598371839696-5e5bb00b059f?q=80&w=1920&auto=format&fit=crop"
            alt="Tattoo studio"
            className="w-full h-full object-cover object-center opacity-30 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.7)_100%)]" />
        </div>

        <div className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 text-center pt-24 md:pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <motion.span
              initial={{ opacity: 0, letterSpacing: "0.2em" }}
              animate={{ opacity: 1, letterSpacing: "0.5em" }}
              transition={{ duration: 1, delay: 0.1 }}
              className="inline-block text-primary text-[0.65rem] font-bold tracking-[0.4em] uppercase mb-6"
            >
              Welcome to the Zone
            </motion.span>
            <h1 className="font-serif text-[2.8rem] sm:text-6xl md:text-8xl lg:text-9xl font-black text-white leading-none tracking-tight mb-6 md:mb-8 drop-shadow-2xl">
              INK WITH{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-rose-500 to-rose-700">
                SOUL
              </span>
            </h1>
            <p className="text-zinc-300 text-base md:text-xl max-w-2xl mx-auto mb-10 md:mb-12 font-light leading-relaxed px-2">
              Premium custom tattooing in Naigaon East. We turn your vision into
              timeless, masterful body art that demands attention.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
              <Link
                href="/book"
                className="group relative px-8 py-4 bg-primary text-white font-bold tracking-[0.2em] uppercase text-sm flex items-center justify-center gap-3 overflow-hidden rounded-xl shadow-[0_0_30px_rgba(225,29,72,0.3)] hover:shadow-[0_0_50px_rgba(225,29,72,0.5)] transition-all duration-300"
              >
                <span className="absolute inset-0 bg-white/15 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                <span className="relative z-10">Book Appointment</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 border border-white/20 text-white font-medium tracking-[0.2em] uppercase text-sm hover:border-white/50 hover:bg-white/5 transition-all duration-300 rounded-xl flex items-center justify-center gap-2"
              >
                <InstagramIcon size={17} />
                @harshtattoozone
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-zinc-600 text-xs tracking-[0.3em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-px h-10 bg-gradient-to-b from-primary/60 to-transparent"
          />
        </motion.div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="bg-[#0a0a0c] border-y border-white/5 py-8">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
          {[
            { num: "500+", label: "Tattoos Done" },
            { num: "8+", label: "Years Experience" },
            { num: "10AM–10PM", label: "Open Daily" },
            { num: "100%", label: "Custom Designs" },
          ].map((stat) => (
            <motion.div key={stat.label} {...fadeInUp} className="flex flex-col items-center">
              <p className="text-2xl sm:text-3xl font-serif font-black text-primary mb-1 leading-tight">{stat.num}</p>
              <p className="text-[0.6rem] sm:text-xs text-zinc-500 tracking-widest uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-20 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12">
          <motion.div {...fadeInUp} className="text-center mb-12 md:mb-20">
            <span className="text-primary text-xs font-bold tracking-[0.4em] uppercase">Our Expertise</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mt-4">WHAT WE DO BEST</h2>
            <p className="text-zinc-500 mt-4 max-w-xl mx-auto text-sm leading-relaxed px-2">
              Every tattoo is a deeply personal piece. We specialize in a wide range of styles
              to bring your exact vision to life.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {SERVICES.map((svc, idx) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative p-8 bg-white/[0.02] border border-white/5 hover:border-primary/40 rounded-xl hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(225,29,72,0.1)] transition-all duration-400 cursor-default"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                    {svc.icon}
                  </div>
                  <h3 className="text-lg font-serif text-white mb-3 tracking-wide">{svc.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-5">{svc.desc}</p>
                  <Link
                    href="/book"
                    className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase text-zinc-500 group-hover:text-primary transition-colors duration-300 font-medium"
                  >
                    Book This Style <ChevronRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeInUp} className="text-center mt-14">
            <Link
              href="/book"
              className="inline-flex items-center gap-3 px-10 py-4 bg-primary/10 border border-primary/40 text-primary font-bold tracking-[0.2em] uppercase text-sm rounded-xl hover:bg-primary hover:text-white transition-all duration-300 hover:shadow-[0_0_30px_rgba(225,29,72,0.3)]"
            >
              Book Your Appointment <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="py-16 md:py-20 bg-[#050507]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12">
          <motion.div {...fadeInUp} className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14 gap-4">
            <div>
              <span className="text-primary text-xs font-bold tracking-[0.4em] uppercase">Portfolio</span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mt-3">RECENT WORK</h2>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm tracking-widest uppercase text-zinc-400 hover:text-primary transition-colors duration-300 group"
            >
              <InstagramIcon size={16} />
              See Full Portfolio
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
            {GALLERY_IMAGES.map((img, idx) => (
              <motion.button
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="aspect-square overflow-hidden group rounded-xl relative focus:outline-none focus:ring-2 focus:ring-primary"
                onClick={() => openLightbox(idx)}
                aria-label={`View ${img.label}`}
              >
                <img
                  src={img.src}
                  alt={img.label}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 rounded-xl">
                  <ZoomIn size={28} className="text-white" />
                  <span className="text-white text-xs tracking-[0.2em] uppercase font-medium">{img.label}</span>
                </div>
              </motion.button>
            ))}
          </div>

          <motion.p {...fadeInUp} className="text-center text-zinc-600 text-xs mt-6 tracking-widest uppercase">
            Click any image to view full size · Follow us on{" "}
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="text-primary hover:text-white transition-colors">
              Instagram
            </a>{" "}
            for more work
          </motion.p>
        </div>
      </section>

      {/* ── INSTAGRAM ── */}
      <section id="instagram" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0010] via-background to-[#0d001a] opacity-90" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div {...fadeInUp}>
            <div className="flex items-center justify-center mb-6">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                style={{ background: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)" }}
              >
                <InstagramIcon size={30} className="text-white" />
              </div>
            </div>
            <span className="text-primary text-xs font-bold tracking-[0.4em] uppercase">Follow Us</span>
            <h2 className="font-serif text-4xl md:text-5xl text-white mt-3 mb-4">@harshtattoozone</h2>
            <p className="text-zinc-400 max-w-lg mx-auto leading-relaxed mb-10">
              Stay updated with our freshest tattoo work, studio moments, and flash designs.
              Follow us for daily ink inspiration.
            </p>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 text-white font-bold tracking-[0.15em] uppercase text-sm rounded-full hover:scale-105 hover:shadow-[0_0_40px_rgba(225,29,72,0.4)] transition-all duration-300"
              style={{ background: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)" }}
            >
              <InstagramIcon size={20} />
              Follow on Instagram
            </a>

            <div className="mt-12 grid grid-cols-3 sm:grid-cols-6 gap-2 max-w-3xl mx-auto">
              {INSTAGRAM_PREVIEW_PHOTOS.map((photo, i) => (
                <a
                  key={i}
                  href={photo.postUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="aspect-square rounded-xl overflow-hidden group relative border border-white/5 hover:border-white/30 transition-all duration-300"
                >
                  <img
                    src={photo.src}
                    alt={`Instagram post ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl">
                    <InstagramIcon size={18} className="text-white" />
                  </div>
                </a>
              ))}
            </div>
            <p className="text-zinc-600 text-xs mt-4 tracking-wide">Tap any photo to view it on Instagram</p>
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-[#050507]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-primary text-xs font-bold tracking-[0.4em] uppercase">Client Love</span>
            <h2 className="font-serif text-4xl md:text-5xl text-white mt-4">WHAT CLIENTS SAY</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="bg-white/[0.02] border border-white/5 rounded-xl p-7 hover:border-primary/20 transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                  </div>
                  <span className="text-xs bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full tracking-wide">
                    {t.tag}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-950/40 via-background to-rose-950/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(225,29,72,0.1)_0%,transparent_70%)]" />
        <motion.div
          {...fadeInUp}
          className="relative z-10 max-w-3xl mx-auto px-6 text-center"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
            Ready to Get Inked?
          </h2>
          <p className="text-zinc-400 mb-10 text-base leading-relaxed max-w-xl mx-auto">
            Book your appointment online in minutes, or reach out directly on WhatsApp.
            We're open every day from 10 AM to 10 PM.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center gap-3 px-10 py-4 bg-primary text-white font-bold tracking-[0.2em] uppercase text-sm rounded-xl hover:bg-rose-700 transition-all duration-300 shadow-[0_0_30px_rgba(225,29,72,0.3)] hover:shadow-[0_0_50px_rgba(225,29,72,0.5)]"
            >
              Book Your Appointment <ArrowRight size={16} />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-10 py-4 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] font-bold tracking-[0.2em] uppercase text-sm rounded-xl hover:bg-[#25D366] hover:text-white transition-all duration-300"
            >
              <WhatsAppIcon size={18} /> WhatsApp Us
            </a>
          </div>
        </motion.div>
      </section>

      {/* ── CONTACT & MAP ── */}
      <section id="contact" className="py-32 bg-[#050507] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="text-primary text-xs font-bold tracking-[0.4em] uppercase">Location</span>
            <h2 className="font-serif text-4xl md:text-5xl text-white mt-4">FIND THE STUDIO</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              {/* Info Cards */}
              {[
                {
                  icon: <MapPin size={20} className="text-primary shrink-0" />,
                  title: "Address",
                  content: (
                    <a
                      href="https://maps.google.com/?q=Shop+No.1,+Wakipada,+Chandika+Niwas,+Opp+Naka,+Naigaon+East,+Vasai-Virar,+Maharashtra+401208"
                      target="_blank"
                      rel="noreferrer"
                      className="text-zinc-400 text-sm leading-relaxed hover:text-white transition-colors"
                    >
                      Shop No.1, Wakipada, Chandika Niwas,<br />
                      Opp Naka, Naigaon East, Vasai-Virar,<br />
                      Bapane, Maharashtra 401208, India
                    </a>
                  ),
                },
                {
                  icon: <Clock size={20} className="text-primary shrink-0" />,
                  title: "Studio Hours",
                  content: <span className="text-zinc-400 text-sm">10:00 AM – 10:00 PM, Open Daily (7 days a week)</span>,
                },
                {
                  icon: <Phone size={20} className="text-primary shrink-0" />,
                  title: "Call / WhatsApp",
                  content: (
                    <div className="flex flex-col gap-2">
                      <a href="tel:+917559168449" className="text-zinc-400 text-sm hover:text-white transition-colors">
                        {PHONE_NUMBER}
                      </a>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] rounded-full text-sm font-medium hover:bg-[#25D366] hover:text-white transition-all duration-300 w-fit"
                      >
                        <WhatsAppIcon size={15} /> Message on WhatsApp
                      </a>
                    </div>
                  ),
                },
                {
                  icon: <Mail size={20} className="text-primary shrink-0" />,
                  title: "Email",
                  content: (
                    <a href={`mailto:${STUDIO_EMAIL}`} className="text-primary hover:text-white transition-colors text-sm">
                      {STUDIO_EMAIL}
                    </a>
                  ),
                },
                {
                  icon: <InstagramIcon size={20} className="text-primary shrink-0" />,
                  title: "Instagram",
                  content: (
                    <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-primary transition-colors text-sm">
                      @harshtattoozone
                    </a>
                  ),
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-5 bg-white/[0.02] border border-white/5 rounded-xl hover:border-white/10 transition-colors">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-white text-xs font-bold tracking-[0.2em] uppercase mb-1.5">{item.title}</p>
                    {item.content}
                  </div>
                </div>
              ))}

              <Link
                href="/book"
                className="flex items-center justify-center gap-3 w-full py-4 bg-primary/10 border border-primary text-primary font-bold tracking-[0.2em] uppercase text-sm rounded-xl hover:bg-primary hover:text-white transition-all duration-300 hover:shadow-[0_0_30px_rgba(225,29,72,0.3)]"
              >
                Book Your Appointment <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.6)] h-[520px]"
            >
              <iframe
                src="https://maps.google.com/maps?q=Naigaon+East+Vasai-Virar+Maharashtra+401208&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(90%) brightness(0.9)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Harsh Tattoo Zone Location"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <Lightbox
            images={GALLERY_IMAGES}
            index={lightboxIdx}
            onClose={closeLightbox}
            onNext={nextImg}
            onPrev={prevImg}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
