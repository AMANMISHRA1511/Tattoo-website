import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateBooking } from "@workspace/api-client-react";
import { useState } from "react";
import { CheckCircle, Send, MessageCircle, Calendar, User, Palette, FileText, ChevronRight, Mail } from "lucide-react";

const STUDIO_WHATSAPP = "917559168449";
const STUDIO_EMAIL = "harshtattoozone77@gmail.com";

const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  date: z.string().min(1, "Please select a preferred date"),
  time: z.string().min(1, "Please select a preferred time"),
  tattooStyle: z.string().min(1, "Please select a tattoo style"),
  bodyPart: z.string().min(1, "Please enter the body part"),
  size: z.string().min(1, "Please select a size"),
  description: z.string().min(15, "Please describe your tattoo in at least 15 characters"),
});

type BookingForm = z.infer<typeof bookingSchema>;

const TIME_SLOTS = [
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM",
  "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
  "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM",
  "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM",
  "08:00 PM", "08:30 PM", "09:00 PM", "09:30 PM",
  "10:00 PM",
];

const TATTOO_STYLES = [
  "Traditional", "Neo-Traditional", "Realism", "Geometric",
  "Tribal", "Japanese", "Blackwork", "Watercolor",
  "Script / Lettering", "Mandala", "Cover Up", "Custom / Not Sure",
];

const BODY_PARTS = [
  "Forearm", "Upper Arm", "Full Sleeve", "Wrist",
  "Hand", "Chest", "Back", "Shoulder",
  "Neck", "Calf", "Thigh", "Ankle",
  "Ribcage", "Behind Ear", "Other",
];

const SIZES = [
  "Small — Under 3 inches",
  "Medium — 3 to 6 inches",
  "Large — 6 to 10 inches",
  "Extra Large — Half/Full Sleeve or Back Piece",
];

function buildWhatsAppMessage(data: BookingForm, bookingId: string): string {
  const msg = [
    `🖋️ *New Booking — Harsh Tattoo Zone*`,
    `Booking ID: *${bookingId}*`,
    ``,
    `👤 *Name:* ${data.name}`,
    `📞 *Phone:* ${data.phone}`,
    data.email ? `📧 *Email:* ${data.email}` : null,
    ``,
    `📅 *Date:* ${data.date}`,
    `⏰ *Time:* ${data.time}`,
    ``,
    `🎨 *Style:* ${data.tattooStyle}`,
    `📍 *Body Part:* ${data.bodyPart}`,
    `📐 *Size:* ${data.size}`,
    ``,
    `📝 *Description:*`,
    data.description,
  ]
    .filter((line) => line !== null)
    .join("\n");
  return encodeURIComponent(msg);
}

function SuccessScreen({
  bookingId,
  formData,
  onReset,
}: {
  bookingId: string;
  formData: BookingForm;
  onReset: () => void;
}) {
  const waMessage = buildWhatsAppMessage(formData, bookingId);
  const waUrl = `https://wa.me/${STUDIO_WHATSAPP}?text=${waMessage}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="text-center py-12"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-500/10 border border-green-500/30 mb-8"
      >
        <CheckCircle size={48} className="text-green-400" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
      >
        <h2 className="font-serif text-3xl md:text-4xl text-white mb-3">Booking Received!</h2>
        <p className="text-zinc-400 text-base mb-2">
          Your appointment request has been submitted successfully.
        </p>
        <div className="inline-block bg-white/5 border border-white/10 rounded-lg px-6 py-3 mb-8">
          <p className="text-xs text-zinc-500 tracking-widest uppercase mb-1">Booking ID</p>
          <p className="text-white font-mono text-xl font-bold tracking-widest">{bookingId}</p>
        </div>

        <div className="bg-white/[0.03] border border-white/5 rounded-xl p-6 mb-8 text-left max-w-md mx-auto">
          <p className="text-zinc-500 text-xs tracking-widest uppercase mb-4">Your Booking Summary</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-zinc-500">Name</span>
              <span className="text-white font-medium">{formData.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Phone</span>
              <span className="text-white font-medium">{formData.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Date</span>
              <span className="text-white font-medium">{formData.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Time</span>
              <span className="text-white font-medium">{formData.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Style</span>
              <span className="text-white font-medium">{formData.tattooStyle}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Body Part</span>
              <span className="text-white font-medium">{formData.bodyPart}</span>
            </div>
          </div>
        </div>

        <div className="space-y-3 mb-8">
          <p className="text-zinc-400 text-sm mb-4">
            Also send your booking details directly to the studio via WhatsApp for a faster confirmation:
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-3 w-full max-w-sm mx-auto py-4 px-6 rounded-xl font-bold tracking-wide text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(37,211,102,0.4)]"
            style={{ background: "#25D366" }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Send Booking on WhatsApp
          </a>

          <a
            href={`mailto:${STUDIO_EMAIL}?subject=Booking Request — ${bookingId}&body=Hi, I just submitted a booking (ID: ${bookingId}) on your website. Please confirm my appointment for ${formData.date} at ${formData.time}.`}
            className="flex items-center justify-center gap-3 w-full max-w-sm mx-auto py-4 px-6 rounded-xl font-bold tracking-wide text-white bg-primary/20 border border-primary/40 hover:bg-primary transition-all duration-300"
          >
            <Mail size={20} />
            Email the Studio
          </a>
        </div>

        <p className="text-zinc-600 text-xs mb-6">
          We will call or WhatsApp you within a few hours to confirm your appointment.
        </p>

        <button
          onClick={onReset}
          className="text-zinc-500 hover:text-zinc-300 text-sm underline underline-offset-4 transition-colors"
        >
          Submit another booking
        </button>
      </motion.div>
    </motion.div>
  );
}

const SectionHeading = ({ icon: Icon, title }: { icon: React.ElementType; title: string }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
      <Icon size={18} className="text-primary" />
    </div>
    <h3 className="text-white font-semibold tracking-wide text-sm uppercase">{title}</h3>
    <div className="flex-1 h-px bg-white/5"></div>
  </div>
);

const today = new Date().toISOString().split("T")[0];

export default function Booking() {
  const [submittedData, setSubmittedData] = useState<{ bookingId: string; form: BookingForm } | null>(null);

  const { mutate: createBooking, isPending } = useCreateBooking({
    mutation: {
      onSuccess: (response, variables) => {
        setSubmittedData({ bookingId: response.bookingId ?? "HTZ-00001", form: variables.data });
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = (data: BookingForm) => {
    createBooking({ data });
  };

  const inputCls =
    "w-full bg-[#0d0d10] border border-white/8 rounded-lg px-4 py-3 text-white placeholder:text-zinc-700 focus:outline-none focus:border-primary/60 focus:bg-[#110006] transition-all duration-200 text-sm";
  const selectCls = `${inputCls} cursor-pointer`;
  const errorCls = "mt-1.5 text-rose-400 text-xs flex items-center gap-1";
  const labelCls = "block text-xs font-semibold tracking-widest uppercase text-zinc-400 mb-2";

  if (submittedData) {
    return (
      <div className="bg-background min-h-screen pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(225,29,72,0.04)_0%,transparent_70%)]"></div>
        </div>
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <SuccessScreen
            bookingId={submittedData.bookingId}
            formData={submittedData.form}
            onReset={() => { setSubmittedData(null); reset(); }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen pt-32 pb-24 relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={`${import.meta.env.BASE_URL}images/ink-texture.png`}
          alt=""
          className="w-full h-full object-cover opacity-[0.04] mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(225,29,72,0.05)_0%,transparent_60%)]"></div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-primary text-xs font-bold tracking-[0.35em] uppercase mb-4 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5">
            Studio Hours: 10 AM – 10 PM Daily
          </span>
          <h1 className="font-serif text-5xl md:text-6xl text-white mb-5 leading-tight">
            Book Your Appointment
          </h1>
          <p className="text-zinc-400 text-base max-w-xl mx-auto leading-relaxed">
            Fill in your details below. We'll reach out via call or WhatsApp within a few hours to confirm your slot.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="bg-[#080809] border border-white/[0.06] rounded-2xl shadow-[0_0_80px_rgba(0,0,0,0.9)] overflow-hidden"
        >
          <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="p-6 sm:p-10 space-y-10">

            {/* SECTION 1: Personal Info */}
            <section>
              <SectionHeading icon={User} title="Your Details" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelCls}>Full Name <span className="text-primary">*</span></label>
                  <input
                    type="text"
                    {...register("name")}
                    className={inputCls}
                    placeholder="e.g. Rahul Sharma"
                    autoComplete="name"
                  />
                  {errors.name && <p className={errorCls}><ChevronRight size={12} />{errors.name.message}</p>}
                </div>
                <div>
                  <label className={labelCls}>Phone Number <span className="text-primary">*</span></label>
                  <input
                    type="tel"
                    {...register("phone")}
                    className={inputCls}
                    placeholder="+91 XXXXX XXXXX"
                    autoComplete="tel"
                  />
                  {errors.phone && <p className={errorCls}><ChevronRight size={12} />{errors.phone.message}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>Email Address <span className="text-zinc-600">(Optional)</span></label>
                  <input
                    type="email"
                    {...register("email")}
                    className={inputCls}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                  {errors.email && <p className={errorCls}><ChevronRight size={12} />{errors.email.message}</p>}
                </div>
              </div>
            </section>

            <div className="h-px bg-white/[0.04]"></div>

            {/* SECTION 2: Appointment */}
            <section>
              <SectionHeading icon={Calendar} title="Appointment Details" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelCls}>Preferred Date <span className="text-primary">*</span></label>
                  <input
                    type="date"
                    {...register("date")}
                    className={inputCls}
                    min={today}
                    style={{ colorScheme: "dark" }}
                  />
                  {errors.date && <p className={errorCls}><ChevronRight size={12} />{errors.date.message}</p>}
                </div>
                <div>
                  <label className={labelCls}>Preferred Time <span className="text-primary">*</span></label>
                  <select {...register("time")} className={selectCls}>
                    <option value="">Select a time slot...</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                  {errors.time && <p className={errorCls}><ChevronRight size={12} />{errors.time.message}</p>}
                </div>
              </div>
            </section>

            <div className="h-px bg-white/[0.04]"></div>

            {/* SECTION 3: Tattoo Details */}
            <section>
              <SectionHeading icon={Palette} title="Tattoo Details" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelCls}>Tattoo Style <span className="text-primary">*</span></label>
                  <select {...register("tattooStyle")} className={selectCls}>
                    <option value="">Select a style...</option>
                    {TATTOO_STYLES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.tattooStyle && <p className={errorCls}><ChevronRight size={12} />{errors.tattooStyle.message}</p>}
                </div>
                <div>
                  <label className={labelCls}>Body Part <span className="text-primary">*</span></label>
                  <select {...register("bodyPart")} className={selectCls}>
                    <option value="">Select body part...</option>
                    {BODY_PARTS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                  {errors.bodyPart && <p className={errorCls}><ChevronRight size={12} />{errors.bodyPart.message}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>Approximate Size <span className="text-primary">*</span></label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {SIZES.map((s) => {
                      const [short, detail] = s.split("—");
                      return (
                        <label
                          key={s}
                          className="flex items-start gap-3 p-3.5 rounded-lg border border-white/5 bg-white/[0.02] hover:border-primary/30 hover:bg-primary/5 cursor-pointer transition-all duration-200 has-[:checked]:border-primary/50 has-[:checked]:bg-primary/10"
                        >
                          <input type="radio" {...register("size")} value={s} className="mt-0.5 accent-rose-600" />
                          <div>
                            <p className="text-white text-sm font-medium">{short.trim()}</p>
                            {detail && <p className="text-zinc-500 text-xs mt-0.5">{detail.trim()}</p>}
                          </div>
                        </label>
                      );
                    })}
                  </div>
                  {errors.size && <p className={`${errorCls} mt-2`}><ChevronRight size={12} />{errors.size.message}</p>}
                </div>
              </div>
            </section>

            <div className="h-px bg-white/[0.04]"></div>

            {/* SECTION 4: Description */}
            <section>
              <SectionHeading icon={FileText} title="Design Description" />
              <div>
                <label className={labelCls}>
                  Describe your tattoo vision <span className="text-primary">*</span>
                </label>
                <textarea
                  {...register("description")}
                  className={`${inputCls} min-h-[140px] resize-y leading-relaxed`}
                  placeholder="Describe your tattoo idea in detail — elements, placement, shading style, color preferences, references, etc. The more detail you share, the better we can prepare."
                />
                {errors.description && <p className={errorCls}><ChevronRight size={12} />{errors.description.message}</p>}
              </div>
            </section>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isPending}
                className="group w-full relative overflow-hidden bg-primary hover:bg-rose-700 text-white font-bold tracking-[0.15em] uppercase py-5 rounded-xl transition-all duration-300 shadow-[0_0_30px_rgba(225,29,72,0.15)] hover:shadow-[0_0_40px_rgba(225,29,72,0.35)] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-base"
              >
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                {isPending ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin relative z-10"></span>
                    <span className="relative z-10">Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} className="relative z-10" />
                    <span className="relative z-10">Submit Booking Request</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-6 mt-5 text-xs text-zinc-600">
                <span className="flex items-center gap-1.5">
                  <MessageCircle size={12} className="text-[#25D366]" />
                  WhatsApp confirmation
                </span>
                <span className="w-1 h-1 rounded-full bg-zinc-700"></span>
                <span className="flex items-center gap-1.5">
                  <Mail size={12} className="text-primary" />
                  Email notification
                </span>
              </div>
            </div>
          </form>

          <div className="px-6 sm:px-10 pb-8">
            <div className="bg-white/[0.02] border border-white/5 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: "#25D366" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-white text-sm font-medium mb-0.5">Prefer to book directly?</p>
                <p className="text-zinc-500 text-xs">Message us on WhatsApp for instant confirmation</p>
              </div>
              <a
                href={`https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent("Hi! I'd like to book a tattoo appointment at Harsh Tattoo Zone.")}`}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 px-5 py-2.5 rounded-lg text-white text-sm font-semibold transition-all duration-200 hover:brightness-110"
                style={{ background: "#25D366" }}
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
