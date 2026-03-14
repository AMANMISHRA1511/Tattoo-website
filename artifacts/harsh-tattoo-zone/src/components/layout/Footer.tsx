import { Instagram, MapPin, Mail, Phone } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-[#050507] border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        
        {/* Brand */}
        <div>
          <h3 className="font-serif text-2xl font-bold tracking-[0.2em] text-white mb-2">
            HARSH
          </h3>
          <p className="text-xs tracking-[0.4em] text-zinc-500 font-light mb-6">
            TATTOO ZONE
          </p>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-sm mb-6">
            Premium custom tattooing. We transform your ideas into timeless body art. Specializing in realism, traditional, and custom designs.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white transition-all duration-300">
              <Instagram size={18} />
            </a>
            <a href="mailto:harshtattoozone77@gmail.com" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white transition-all duration-300">
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-serif tracking-widest uppercase mb-6 text-sm">Explore</h4>
          <ul className="space-y-4">
            <li><Link href="/" className="text-zinc-400 hover:text-primary text-sm transition-colors">Studio</Link></li>
            <li><Link href="/#services" className="text-zinc-400 hover:text-primary text-sm transition-colors">Services</Link></li>
            <li><Link href="/#gallery" className="text-zinc-400 hover:text-primary text-sm transition-colors">Gallery</Link></li>
            <li><Link href="/book" className="text-zinc-400 hover:text-primary text-sm transition-colors">Book Appointment</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-serif tracking-widest uppercase mb-6 text-sm">Contact</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-zinc-400 text-sm">
              <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
              <span>Shop No.1, Wakipada, Chandika Niwas, Opp Naka, Naigaon East, Vasai-Virar, Bapane, Maharashtra 401208, India</span>
            </li>
            <li className="flex items-center gap-3 text-zinc-400 text-sm">
              <Phone size={18} className="text-primary shrink-0" />
              <span>Available all day</span>
            </li>
            <li className="flex items-center gap-3 text-zinc-400 text-sm">
              <Mail size={18} className="text-primary shrink-0" />
              <a href="mailto:harshtattoozone77@gmail.com" className="hover:text-primary transition-colors">
                harshtattoozone77@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between">
        <p className="text-zinc-600 text-xs tracking-widest">
          &copy; {new Date().getFullYear()} HARSH TATTOO ZONE. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
