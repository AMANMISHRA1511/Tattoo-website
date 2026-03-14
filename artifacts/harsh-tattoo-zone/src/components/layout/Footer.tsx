import { Link } from "wouter";
import { MapPin, Mail, Phone, Clock, Instagram } from "lucide-react";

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

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#050507] border-t border-white/5">
      {/* Top strip */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-5">
              <div className="font-serif text-2xl font-black tracking-[0.2em] text-white">HARSH</div>
              <div className="text-[0.6rem] tracking-[0.45em] text-zinc-500 uppercase">Tattoo Zone</div>
            </Link>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6 max-w-xs">
              Premium custom tattooing in Naigaon East. We transform your ideas into timeless
              body art. Open daily 10 AM – 10 PM.
            </p>
            <div className="flex gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                title="@harshtattoozone on Instagram"
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-all duration-300 hover:shadow-md"
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.05)";
                }}
              >
                <Instagram size={17} />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                title="WhatsApp us"
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-zinc-400 hover:bg-[#25D366] hover:text-white transition-all duration-300"
              >
                <WhatsAppIcon size={17} />
              </a>
              <a
                href="mailto:harshtattoozone77@gmail.com"
                title="Email us"
                className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white transition-all duration-300"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-[0.3em] uppercase mb-6">Navigate</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-zinc-500 hover:text-primary text-sm transition-colors duration-200">
                  Home
                </Link>
              </li>
              {[
                { label: "Services", id: "services" },
                { label: "Gallery", id: "gallery" },
                { label: "Instagram", id: "instagram" },
                { label: "Contact & Map", id: "contact" },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className="text-zinc-500 hover:text-primary text-sm transition-colors duration-200 cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <Link href="/book" className="text-primary hover:text-white text-sm transition-colors duration-200 font-medium">
                  Book Appointment →
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-[0.3em] uppercase mb-6">Services</h4>
            <ul className="space-y-3">
              {["Custom Design", "Realism & Portraits", "Cover-Up", "Geometric & Mandala", "Fine Line & Script", "Tribal"].map((s) => (
                <li key={s}>
                  <Link href="/book" className="text-zinc-500 hover:text-primary text-sm transition-colors duration-200">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-xs font-bold tracking-[0.3em] uppercase mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                <a
                  href="https://maps.google.com/?q=Naigaon+East+Vasai-Virar+Maharashtra+401208"
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-500 text-sm leading-relaxed hover:text-white transition-colors"
                >
                  Shop No.1, Wakipada, Chandika Niwas, Opp Naka, Naigaon East, Vasai-Virar, Maharashtra 401208
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-primary shrink-0" />
                <span className="text-zinc-500 text-sm">10 AM – 10 PM · Daily</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-primary shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+917559168449" className="text-zinc-500 text-sm hover:text-white transition-colors">
                    {PHONE_NUMBER}
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#25D366] text-xs hover:text-white transition-colors flex items-center gap-1"
                  >
                    <WhatsAppIcon size={11} /> WhatsApp
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-primary shrink-0" />
                <a href="mailto:harshtattoozone77@gmail.com" className="text-zinc-500 text-xs hover:text-primary transition-colors break-all">
                  harshtattoozone77@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-700 text-xs tracking-widest uppercase">
            &copy; {year} Harsh Tattoo Zone. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-zinc-700 hover:text-zinc-400 text-xs transition-colors"
            >
              <Instagram size={13} /> @harshtattoozone
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-zinc-700 hover:text-[#25D366] text-xs transition-colors"
            >
              <WhatsAppIcon size={13} /> +91 75591 68449
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
