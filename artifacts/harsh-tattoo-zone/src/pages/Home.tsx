import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ChevronRight, PenTool, Focus, PaintBucket } from "lucide-react";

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
    /* traditional */
    "https://images.unsplash.com/photo-1598371839696-5e5bb00b059f?q=80&w=800&auto=format&fit=crop",
    /* back piece */
    "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=800&auto=format&fit=crop",
    /* close up shading */
    "https://images.unsplash.com/photo-1560707854-fb9a10efa810?q=80&w=800&auto=format&fit=crop",
    /* studio working */
    "https://images.unsplash.com/photo-1588602061214-7a91bfec7968?q=80&w=800&auto=format&fit=crop",
    /* rose tattoo */
    "https://images.unsplash.com/photo-1621360841013-c76831f47f2d?q=80&w=800&auto=format&fit=crop",
    /* skull/gothic */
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
        {/* Background Image with Overlay */}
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
              <Link 
                href="/#gallery" 
                className="px-8 py-4 bg-transparent border border-white/20 text-white font-medium tracking-widest uppercase text-sm hover:bg-white/5 transition-all duration-300 rounded-sm"
              >
                View Portfolio
              </Link>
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
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-sm tracking-widest uppercase text-zinc-400 hover:text-primary flex items-center gap-2 transition-colors">
              Follow on Instagram <ArrowRight size={16} />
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

      {/* CONTACT & MAP SECTION */}
      <section id="contact" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeIn}>
            <h2 className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-4">Location</h2>
            <h3 className="font-serif text-4xl md:text-5xl text-white mb-8">FIND THE STUDIO</h3>
            
            <div className="space-y-8 mb-12">
              <div>
                <h4 className="text-white uppercase tracking-widest text-sm mb-3">Address</h4>
                <p className="text-zinc-400 leading-relaxed">
                  Shop No.1, Wakipada, Chandika Niwas,<br />
                  Opp Naka, Naigaon East, Vasai-Virar,<br />
                  Bapane, Maharashtra 401208, India
                </p>
              </div>
              
              <div>
                <h4 className="text-white uppercase tracking-widest text-sm mb-3">Availability</h4>
                <p className="text-zinc-400">Open all day for appointments.</p>
              </div>
              
              <div>
                <h4 className="text-white uppercase tracking-widest text-sm mb-3">Direct Contact</h4>
                <a href="mailto:harshtattoozone77@gmail.com" className="text-primary hover:text-white transition-colors text-lg">
                  harshtattoozone77@gmail.com
                </a>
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
            {/* Dark overlay for map to match aesthetic */}
            <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-xl z-10 box-border mix-blend-overlay"></div>
            <iframe
              src="https://maps.google.com/maps?q=Shop%20No.1%2C%20Wakipada%2C%20Chandika%20Niwas%2C%20Opp%20Naka%2C%20Naigaon%20East%2C%20Vasai-Virar%2C%20Bapane%2C%20Maharashtra%20401208%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(100%)" }} // CSS trick to force dark mode on unauthenticated Maps iframe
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
