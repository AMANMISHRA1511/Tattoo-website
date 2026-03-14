import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ChevronRight, PenTool, Focus, PaintBucket, Clock, MapPin, Phone, Mail } from "lucide-react";

const INSTAGRAM_URL = "https://www.instagram.com/harshtattoozone?igsh=Nm9kd2RweWZhcWlp";
const WHATSAPP_URL = "https://wa.me/917559168449";
const PHONE_NUMBER = "+91 75591 68449";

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

export default function Home() {
  const services = [
    {
      title: "Custom Design",
      desc: "Unique artwork tailored exclusively to your body and vision.",
      icon: <PenTool size={32} className="text-primary mb-6" />
    },
    {
      title: "Realism",
      desc: "Hyper-realistic portraits and nature designs with stunning detail.",
      icon: <Focus size={32} className="text-primary mb-6" />
    },
    {
      title: "Cover Ups",
      desc: "Expert transformation of old tattoos into beautiful new artwork.",
      icon: <PaintBucket size={32} className="text-primary mb-6" />
    }
  ];

  const gallery = [
    "https://images.unsplash.com/photo-1598371839696-5e5bb00b059f?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1560707854-fb9a10efa810?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1588602061214-7a91bfec7968?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1621360841013-c76831f47f2d?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1583002621008-8e6f1fbf0465?q=80&w=800&auto=format&fit=crop"
  ];

  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  return (
    <div className="bg-background min-h-screen">
      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
            alt="Harsh Tattoo Zone Studio"
            className="w-full h-full object-cover object-center opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="text-primary text-sm md:text-base font-bold tracking-[0.5em] uppercase mb-6">
              Welcome to the Zone
            </h2>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tight mb-8 drop-shadow-2xl">
              INK WITH <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-rose-600">SOUL</span>
            </h1>
            <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
              Premium custom tattooing in Naigaon East. We turn your vision into
              timeless, masterful body art that demands attention.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                href="/book"
                className="group relative px-8 py-4 bg-primary text-white font-medium tracking-widest uppercase text-sm flex items-center gap-3 overflow-hidden rounded-sm"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                <span className="relative z-10">Book Appointment</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 bg-transparent border border-white/20 text-white font-medium tracking-widest uppercase text-sm hover:bg-white/5 transition-all duration-300 rounded-sm flex items-center gap-2"
              >
                <InstagramIcon size={18} />
                @harshtattoozone
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div {...fadeIn} className="text-center mb-20">
            <h2 className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-4">Our Expertise</h2>
            <h3 className="font-serif text-4xl md:text-5xl text-white">WORLD-CLASS TATTOOING</h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="group p-10 bg-white/[0.02] border border-white/5 hover:border-primary/50 transition-all duration-500 rounded-lg hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(225,29,72,0.1)] relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  {service.icon}
                  <h4 className="text-xl font-serif text-white mb-4 tracking-wide">{service.title}</h4>
                  <p className="text-zinc-400 leading-relaxed mb-8">{service.desc}</p>
                  <Link href="/book" className="inline-flex items-center text-sm tracking-widest uppercase text-white group-hover:text-primary transition-colors">
                    Book Now <ChevronRight size={16} className="ml-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="gallery" className="py-20 bg-[#050507]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div {...fadeIn} className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-4">Portfolio</h2>
              <h3 className="font-serif text-4xl md:text-5xl text-white">RECENT WORK</h3>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="text-sm tracking-widest uppercase text-zinc-400 hover:text-primary flex items-center gap-2 transition-colors"
            >
              <InstagramIcon size={16} />
              Follow @harshtattoozone <ArrowRight size={16} />
            </a>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {gallery.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="aspect-square overflow-hidden group rounded-sm relative"
              >
                <img
                  src={img}
                  alt="Tattoo Work"
                  className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white tracking-widest uppercase text-sm border border-white/30 px-6 py-2">View</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM SECTION */}
      <section id="instagram" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0010] via-background to-[#0d001a] opacity-80"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div {...fadeIn}>
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)" }}>
                <InstagramIcon size={32} className="text-white" />
              </div>
            </div>
            <h2 className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-4">Social</h2>
            <h3 className="font-serif text-4xl md:text-5xl text-white mb-4">@harshtattoozone</h3>
            <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto font-light">
              Follow us on Instagram to see our latest tattoo work, behind-the-scenes, and fresh designs straight from the studio.
            </p>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-10 py-4 text-white font-bold tracking-[0.15em] uppercase text-sm rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(225,29,72,0.4)]"
              style={{ background: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)" }}
            >
              <InstagramIcon size={20} />
              View Instagram Photos
            </a>

            <div className="mt-12 grid grid-cols-3 sm:grid-cols-6 gap-2 max-w-3xl mx-auto">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <a
                  key={i}
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="aspect-square rounded-lg overflow-hidden group relative border border-white/5 hover:border-white/20 transition-all duration-300"
                  style={{ background: "linear-gradient(135deg, #1a0010, #0d001a)" }}
                >
                  <div className="w-full h-full flex items-center justify-center opacity-30 group-hover:opacity-60 transition-opacity duration-300">
                    <InstagramIcon size={24} className="text-white" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-xs tracking-widest uppercase">View</span>
                  </div>
                </a>
              ))}
            </div>
            <p className="text-zinc-600 text-xs mt-4 tracking-wide">Tap any tile to browse our Instagram photos</p>
          </motion.div>
        </div>
      </section>

      {/* CONTACT & MAP SECTION */}
      <section id="contact" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeIn}>
            <h2 className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-4">Location</h2>
            <h3 className="font-serif text-4xl md:text-5xl text-white mb-8">FIND THE STUDIO</h3>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <MapPin size={20} className="text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="text-white uppercase tracking-widest text-sm mb-2">Address</h4>
                  <p className="text-zinc-400 leading-relaxed">
                    Shop No.1, Wakipada, Chandika Niwas,<br />
                    Opp Naka, Naigaon East, Vasai-Virar,<br />
                    Bapane, Maharashtra 401208, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock size={20} className="text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="text-white uppercase tracking-widest text-sm mb-2">Studio Hours</h4>
                  <p className="text-zinc-400">10:00 AM – 10:00 PM (Daily)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone size={20} className="text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="text-white uppercase tracking-widest text-sm mb-2">Call / WhatsApp</h4>
                  <div className="flex flex-col gap-2">
                    <a href={`tel:+917559168449`} className="text-zinc-400 hover:text-primary transition-colors">
                      {PHONE_NUMBER}
                    </a>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] rounded-full text-sm font-medium hover:bg-[#25D366]/20 transition-all duration-300 w-fit"
                    >
                      <WhatsAppIcon size={16} />
                      Message on WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail size={20} className="text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="text-white uppercase tracking-widest text-sm mb-2">Email</h4>
                  <a href="mailto:harshtattoozone77@gmail.com" className="text-primary hover:text-white transition-colors">
                    harshtattoozone77@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <InstagramIcon size={20} className="text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="text-white uppercase tracking-widest text-sm mb-2">Instagram</h4>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-zinc-400 hover:text-primary transition-colors"
                  >
                    @harshtattoozone
                  </a>
                </div>
              </div>
            </div>

            <Link
              href="/book"
              className="inline-block px-8 py-4 bg-primary/10 border border-primary text-primary font-medium tracking-widest uppercase text-sm hover:bg-primary hover:text-white transition-all duration-300 rounded-sm"
            >
              Book Your Spot
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[500px] w-full rounded-xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] relative"
          >
            <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-xl z-10 box-border mix-blend-overlay"></div>
            <iframe
              src="https://maps.google.com/maps?q=Shop%20No.1%2C%20Wakipada%2C%20Chandika%20Niwas%2C%20Opp%20Naka%2C%20Naigaon%20East%2C%20Vasai-Virar%2C%20Bapane%2C%20Maharashtra%20401208%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(100%)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Harsh Tattoo Zone Location"
            ></iframe>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
