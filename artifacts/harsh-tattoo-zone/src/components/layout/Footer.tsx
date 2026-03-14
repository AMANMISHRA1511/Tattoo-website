import { Instagram, MapPin, Mail, Phone, Clock } from "lucide-react";
import { Link } from "wouter";

const INSTAGRAM_URL = "https://www.instagram.com/harshtattoozone?igsh=Nm9kd2RweWZhcWlp";
const WHATSAPP_URL = "https://wa.me/917559168449";
const PHONE_NUMBER = "+91 75591 68449";

function WhatsAppIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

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
            Premium custom tattooing in Naigaon East. We transform your ideas into timeless body art. Specializing in realism, traditional, and custom designs.
          </p>
          <div className="flex gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              title="Follow us on Instagram @harshtattoozone"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-all duration-300"
              style={{ background: undefined }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.05)";
              }}
            >
              <Instagram size={18} />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              title="Chat on WhatsApp"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:bg-[#25D366] hover:text-white transition-all duration-300"
            >
              <WhatsAppIcon size={18} />
            </a>
            <a
              href="mailto:harshtattoozone77@gmail.com"
              title="Email us"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white transition-all duration-300"
            >
              <Mail size={18} />
            </a>
          </div>
          <p className="text-zinc-600 text-xs mt-4">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="hover:text-zinc-400 transition-colors">
              @harshtattoozone
            </a>
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-serif tracking-widest uppercase mb-6 text-sm">Explore</h4>
          <ul className="space-y-4">
            <li><Link href="/" className="text-zinc-400 hover:text-primary text-sm transition-colors">Studio</Link></li>
            <li><Link href="/#services" className="text-zinc-400 hover:text-primary text-sm transition-colors">Services</Link></li>
            <li><Link href="/#gallery" className="text-zinc-400 hover:text-primary text-sm transition-colors">Gallery</Link></li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-primary text-sm transition-colors flex items-center gap-1.5">
                <Instagram size={14} /> Instagram Photos
              </a>
            </li>
            <li><Link href="/book" className="text-zinc-400 hover:text-primary text-sm transition-colors">Book Appointment</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-serif tracking-widest uppercase mb-6 text-sm">Contact</h4>
          <ul className="space-y-5">
            <li className="flex items-start gap-3 text-zinc-400 text-sm">
              <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
              <span>Shop No.1, Wakipada, Chandika Niwas, Opp Naka, Naigaon East, Vasai-Virar, Bapane, Maharashtra 401208, India</span>
            </li>
            <li className="flex items-center gap-3 text-zinc-400 text-sm">
              <Clock size={18} className="text-primary shrink-0" />
              <span>10:00 AM – 10:00 PM (Daily)</span>
            </li>
            <li className="flex items-start gap-3 text-zinc-400 text-sm">
              <Phone size={18} className="text-primary shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1.5">
                <a href="tel:+917559168449" className="hover:text-primary transition-colors">{PHONE_NUMBER}</a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#25D366] hover:text-white transition-colors text-xs"
                >
                  <WhatsAppIcon size={13} /> WhatsApp
                </a>
              </div>
            </li>
            <li className="flex items-center gap-3 text-zinc-400 text-sm">
              <Mail size={18} className="text-primary shrink-0" />
              <a href="mailto:harshtattoozone77@gmail.com" className="hover:text-primary transition-colors break-all">
                harshtattoozone77@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-zinc-600 text-xs tracking-widest">
          &copy; {new Date().getFullYear()} HARSH TATTOO ZONE. ALL RIGHTS RESERVED.
        </p>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-zinc-600 hover:text-zinc-400 text-xs transition-colors"
        >
          <Instagram size={14} /> @harshtattoozone
        </a>
      </div>
    </footer>
  );
}
