import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateBooking } from "@workspace/api-client-react";
import { useState } from "react";
import {
  CheckCircle, Send, Mail, ChevronLeft, ChevronRight,
  User, Calendar, Palette, FileText, Phone, MessageSquare,
} from "lucide-react";

const STUDIO_WHATSAPP = "917559168449";
const STUDIO_EMAIL = "harshtattoozone77@gmail.com";
const STUDIO_PHONE = "+91 75591 68449";

const schema = z.object({
  name: z.string().min(2, "Enter your full name"),
  phone: z.string().min(10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  date: z.string().min(1, "Select a date"),
  time: z.string().min(1, "Select a time slot"),
  tattooStyle: z.string().min(1, "Select a tattoo style"),
  bodyPart: z.string().min(1, "Select a body part"),
  size: z.string().min(1, "Select a size"),
  description: z.string().min(15, "Describe your idea in at least 15 characters"),
});

type FormData = z.infer<typeof schema>;

const STEP_FIELDS: Record<number, (keyof FormData)[]> = {
  1: ["name", "phone", "email"],
  2: ["date", "time", "tattooStyle", "bodyPart", "size"],
  3: ["description"],
};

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
  "Traditional", "Neo-Traditional", "Realism / Portrait",
  "Geometric", "Tribal", "Japanese", "Blackwork",
  "Watercolor", "Script / Lettering", "Mandala",
  "Cover Up", "Custom / Not Sure",
];

const BODY_PARTS = [
  "Forearm", "Upper Arm", "Full Sleeve", "Wrist",
  "Hand / Fingers", "Chest", "Back", "Shoulder",
  "Neck", "Calf", "Thigh", "Ankle",
  "Ribcage", "Behind Ear", "Other",
];

const SIZES = [
  { label: "Small", detail: "Under 3 inches", value: "Small — Under 3 inches" },
  { label: "Medium", detail: "3 to 6 inches", value: "Medium — 3 to 6 inches" },
  { label: "Large", detail: "6 to 10 inches", value: "Large — 6 to 10 inches" },
  { label: "Extra Large", detail: "Half/Full Sleeve or Back", value: "Extra Large — Half/Full Sleeve or Back Piece" },
];

const STEPS = [
  { num: 1, label: "Your Details", icon: User },
  { num: 2, label: "Appointment", icon: Calendar },
  { num: 3, label: "Your Design", icon: Palette },
];

const today = new Date().toISOString().split("T")[0];

const inp = "w-full bg-[#0f0f12] border border-white/8 rounded-xl px-4 py-3.5 text-white placeholder:text-zinc-700 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-200 text-sm";
const lbl = "block text-[0.65rem] font-bold tracking-[0.25em] uppercase text-zinc-500 mb-2";
const err = "mt-1.5 text-rose-400 text-xs flex items-center gap-1.5";

function buildWaMsg(data: FormData, id: string) {
  return encodeURIComponent([
    `🖋️ *New Booking — Harsh Tattoo Zone*`,
    `Booking ID: *${id}*`,
    ``,
    `👤 Name: ${data.name}`,
    `📞 Phone: ${data.phone}`,
    data.email ? `📧 Email: ${data.email}` : null,
    `📅 Date: ${data.date}`,
    `⏰ Time: ${data.time}`,
    `🎨 Style: ${data.tattooStyle}`,
    `📍 Body Part: ${data.bodyPart}`,
    `📐 Size: ${data.size}`,
    ``,
    `📝 Description:`,
    data.description,
  ].filter(Boolean).join("\n"));
}

function SuccessScreen({ bookingId, data, onReset }: { bookingId: string; data: FormData; onReset: () => void }) {
  const waMsg = buildWaMsg(data, bookingId);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-lg mx-auto text-center py-10 px-4"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, type: "spring", stiffness: 220, damping: 16 }}
        className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 mb-6"
      >
        <CheckCircle size={40} className="text-emerald-400" />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <h2 className="font-serif text-3xl md:text-4xl text-white mb-2">You're Booked!</h2>
        <p className="text-zinc-400 text-sm mb-6">We've received your request and will confirm shortly.</p>

        <div className="inline-block bg-white/[0.04] border border-white/10 rounded-2xl px-8 py-4 mb-8">
          <p className="text-zinc-600 text-[0.6rem] tracking-[0.3em] uppercase mb-1">Booking ID</p>
          <p className="text-white font-mono text-2xl font-black tracking-[0.2em]">{bookingId}</p>
        </div>

        {/* Summary card */}
        <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-5 mb-8 text-left space-y-2.5">
          <p className="text-zinc-600 text-[0.6rem] tracking-[0.25em] uppercase mb-3">Booking Summary</p>
          {[
            { label: "Name", value: data.name },
            { label: "Phone", value: data.phone },
            { label: "Date", value: data.date },
            { label: "Time", value: data.time },
            { label: "Style", value: data.tattooStyle },
            { label: "Body Part", value: data.bodyPart },
            { label: "Size", value: data.size.split("—")[0].trim() },
          ].map((row) => (
            <div key={row.label} className="flex justify-between items-start gap-4">
              <span className="text-zinc-600 text-xs shrink-0">{row.label}</span>
              <span className="text-white text-xs font-medium text-right">{row.value}</span>
            </div>
          ))}
        </div>

        <div className="space-y-3 mb-8">
          <p className="text-zinc-500 text-xs mb-4">Confirm your booking directly via WhatsApp or Email:</p>
          <a
            href={`https://wa.me/${STUDIO_WHATSAPP}?text=${waMsg}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl font-bold text-white tracking-wide text-sm hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(37,211,102,0.35)] transition-all duration-300"
            style={{ background: "#25D366" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Confirm on WhatsApp
          </a>
          <a
            href={`mailto:${STUDIO_EMAIL}?subject=Booking Confirmation — ${bookingId}&body=Hi, I submitted booking ID: ${bookingId} on ${data.date} at ${data.time}. Please confirm.`}
            className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-bold text-primary border border-primary/30 bg-primary/5 hover:bg-primary hover:text-white tracking-wide text-sm transition-all duration-300"
          >
            <Mail size={18} /> Email the Studio
          </a>
        </div>

        <p className="text-zinc-700 text-xs mb-6">We'll call or WhatsApp you to confirm within a few hours.</p>
        <button onClick={onReset} className="text-zinc-600 hover:text-zinc-300 text-xs underline underline-offset-4 transition-colors">
          Submit another booking
        </button>
      </motion.div>
    </motion.div>
  );
}

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

export default function Booking() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [submitted, setSubmitted] = useState<{ id: string; data: FormData } | null>(null);

  const { mutate: createBooking, isPending } = useCreateBooking({
    mutation: {
      onSuccess: (res, vars) => {
        setSubmitted({ id: res.bookingId ?? "HTZ-00001", data: vars.data });
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
    },
  });

  const { register, handleSubmit, trigger, getValues, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onTouched",
  });

  const watchedStyle = watch("tattooStyle");
  const watchedSize = watch("size");

  const goNext = async () => {
    const valid = await trigger(STEP_FIELDS[step]);
    if (!valid) return;
    setDirection(1);
    setStep((s) => Math.min(s + 1, 3));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onSubmit = (data: FormData) => createBooking({ data });

  if (submitted) {
    return (
      <div className="bg-background min-h-screen pt-24 pb-20">
        <div className="max-w-2xl mx-auto px-4">
          <SuccessScreen bookingId={submitted.id} data={submitted.data} onReset={() => { setSubmitted(null); setStep(1); }} />
        </div>
      </div>
    );
  }

  const progress = (step / 3) * 100;

  return (
    <div className="bg-background min-h-screen pt-24 pb-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(225,29,72,0.04)_0%,transparent_60%)]" />
      </div>

      <div className="relative max-w-xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <span className="inline-block text-primary text-[0.65rem] font-bold tracking-[0.35em] uppercase mb-4 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5">
            Open Daily · 10 AM – 10 PM
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-white mb-3">Book Appointment</h1>
          <p className="text-zinc-500 text-sm">We'll confirm your slot within a few hours via call or WhatsApp.</p>
        </motion.div>

        {/* Step indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const done = step > s.num;
              const active = step === s.num;
              return (
                <div key={s.num} className="flex items-center gap-0">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                      done ? "bg-primary border-primary" : active ? "border-primary bg-primary/10" : "border-white/10 bg-white/3"
                    }`}>
                      {done
                        ? <CheckCircle size={18} className="text-white" />
                        : <Icon size={16} className={active ? "text-primary" : "text-zinc-600"} />
                      }
                    </div>
                    <span className={`text-[0.6rem] font-bold tracking-widest uppercase mt-1.5 transition-colors ${active ? "text-white" : done ? "text-primary" : "text-zinc-700"}`}>
                      {s.label}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="flex-1 mx-3 mb-4">
                      <div className="h-px w-full bg-white/8 relative overflow-hidden rounded-full" style={{ minWidth: 40 }}>
                        <div className="absolute inset-y-0 left-0 bg-primary transition-all duration-500 rounded-full" style={{ width: step > s.num ? "100%" : "0%" }} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {/* Progress bar */}
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-rose-500 rounded-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
          <p className="text-right text-zinc-700 text-xs mt-1.5">Step {step} of 3</p>
        </div>

        {/* Form card */}
        <div className="bg-[#080809] border border-white/[0.06] rounded-3xl shadow-[0_0_60px_rgba(0,0,0,0.8)] overflow-hidden">
          <div className="h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="p-6 sm:p-8 overflow-hidden">
              <AnimatePresence custom={direction} mode="wait">
                {step === 1 && (
                  <motion.div key="step1" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit"
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                  >
                    <div className="mb-6">
                      <h2 className="text-white text-xl font-serif font-bold mb-1">Your Details</h2>
                      <p className="text-zinc-500 text-xs">Tell us who you are so we can reach out to confirm.</p>
                    </div>
                    <div className="space-y-5">
                      <div>
                        <label className={lbl}>Full Name <span className="text-primary">*</span></label>
                        <div className="relative">
                          <input {...register("name")} type="text" className={inp} placeholder="e.g. Rahul Sharma" autoComplete="name" />
                        </div>
                        {errors.name && <p className={err}><ChevronRight size={11} />{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className={lbl}>WhatsApp / Phone <span className="text-primary">*</span></label>
                        <input {...register("phone")} type="tel" className={inp} placeholder="+91 XXXXX XXXXX" autoComplete="tel" />
                        {errors.phone && <p className={err}><ChevronRight size={11} />{errors.phone.message}</p>}
                      </div>
                      <div>
                        <label className={lbl}>Email Address <span className="text-zinc-700">(Optional)</span></label>
                        <input {...register("email")} type="email" className={inp} placeholder="you@example.com" autoComplete="email" />
                        {errors.email && <p className={err}><ChevronRight size={11} />{errors.email.message}</p>}
                      </div>
                    </div>

                    {/* Quick contact info */}
                    <div className="mt-8 p-4 bg-white/[0.02] rounded-2xl border border-white/5 flex flex-col sm:flex-row gap-3 text-xs text-zinc-600">
                      <div className="flex items-center gap-2">
                        <Phone size={12} className="text-primary shrink-0" />
                        <a href="tel:+917559168449" className="hover:text-white transition-colors">{STUDIO_PHONE}</a>
                      </div>
                      <div className="hidden sm:block w-px bg-white/5" />
                      <div className="flex items-center gap-2">
                        <MessageSquare size={12} className="text-[#25D366] shrink-0" />
                        <a href="https://wa.me/917559168449" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">WhatsApp direct</a>
                      </div>
                      <div className="hidden sm:block w-px bg-white/5" />
                      <div className="flex items-center gap-2">
                        <Mail size={12} className="text-primary shrink-0" />
                        <a href={`mailto:${STUDIO_EMAIL}`} className="hover:text-white transition-colors">Email studio</a>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit"
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                  >
                    <div className="mb-6">
                      <h2 className="text-white text-xl font-serif font-bold mb-1">Appointment Details</h2>
                      <p className="text-zinc-500 text-xs">Pick your preferred date, time, style and placement.</p>
                    </div>
                    <div className="space-y-5">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className={lbl}>Preferred Date <span className="text-primary">*</span></label>
                          <input {...register("date")} type="date" className={inp} min={today} style={{ colorScheme: "dark" }} />
                          {errors.date && <p className={err}><ChevronRight size={11} />{errors.date.message}</p>}
                        </div>
                        <div>
                          <label className={lbl}>Time Slot <span className="text-primary">*</span></label>
                          <select {...register("time")} className={`${inp} cursor-pointer`}>
                            <option value="">Select time…</option>
                            {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
                          </select>
                          {errors.time && <p className={err}><ChevronRight size={11} />{errors.time.message}</p>}
                        </div>
                      </div>

                      <div>
                        <label className={lbl}>Tattoo Style <span className="text-primary">*</span></label>
                        <div className="grid grid-cols-3 gap-2">
                          {TATTOO_STYLES.map((style) => {
                            return (
                              <label
                                key={style}
                                className={`flex items-center justify-center text-center p-2.5 rounded-xl border text-xs cursor-pointer transition-all duration-200 ${
                                  watchedStyle === style
                                    ? "border-primary bg-primary/15 text-white font-semibold"
                                    : "border-white/5 bg-white/[0.02] text-zinc-500 hover:border-primary/30 hover:text-white"
                                }`}
                              >
                                <input type="radio" {...register("tattooStyle")} value={style} className="sr-only" />
                                {style}
                              </label>
                            );
                          })}
                        </div>
                        {errors.tattooStyle && <p className={err}><ChevronRight size={11} />{errors.tattooStyle.message}</p>}
                      </div>

                      <div>
                        <label className={lbl}>Body Part / Placement <span className="text-primary">*</span></label>
                        <select {...register("bodyPart")} className={`${inp} cursor-pointer`}>
                          <option value="">Select placement…</option>
                          {BODY_PARTS.map((b) => <option key={b} value={b}>{b}</option>)}
                        </select>
                        {errors.bodyPart && <p className={err}><ChevronRight size={11} />{errors.bodyPart.message}</p>}
                      </div>

                      <div>
                        <label className={lbl}>Approximate Size <span className="text-primary">*</span></label>
                        <div className="grid grid-cols-2 gap-3">
                          {SIZES.map((s) => {
                            return (
                              <label
                                key={s.value}
                                className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                                  watchedSize === s.value
                                    ? "border-primary bg-primary/10 text-white"
                                    : "border-white/5 bg-white/[0.02] hover:border-primary/30 hover:bg-primary/5"
                                }`}
                              >
                                <input type="radio" {...register("size")} value={s.value} className="mt-0.5 accent-rose-600 shrink-0" />
                                <div>
                                  <p className="text-white text-sm font-semibold">{s.label}</p>
                                  <p className="text-zinc-500 text-xs">{s.detail}</p>
                                </div>
                              </label>
                            );
                          })}
                        </div>
                        {errors.size && <p className={err}><ChevronRight size={11} />{errors.size.message}</p>}
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step3" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit"
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                  >
                    <div className="mb-6">
                      <h2 className="text-white text-xl font-serif font-bold mb-1">Your Tattoo Vision</h2>
                      <p className="text-zinc-500 text-xs">The more detail you share, the better we can prepare for your session.</p>
                    </div>

                    {/* Summary of previous steps */}
                    <div className="mb-6 p-4 bg-white/[0.03] border border-white/5 rounded-2xl space-y-2">
                      <p className="text-zinc-600 text-[0.6rem] tracking-[0.25em] uppercase mb-3">Booking Summary</p>
                      {[
                        { label: "Name", value: getValues("name") },
                        { label: "Phone", value: getValues("phone") },
                        { label: "Date", value: getValues("date") },
                        { label: "Time", value: getValues("time") },
                        { label: "Style", value: getValues("tattooStyle") },
                        { label: "Placement", value: getValues("bodyPart") },
                      ].filter(r => r.value).map((r) => (
                        <div key={r.label} className="flex justify-between">
                          <span className="text-zinc-600 text-xs">{r.label}</span>
                          <span className="text-white text-xs font-medium">{r.value}</span>
                        </div>
                      ))}
                      <button type="button" onClick={goBack} className="text-primary text-xs hover:underline mt-1">Edit details</button>
                    </div>

                    <div>
                      <label className={lbl}>
                        Describe your tattoo idea <span className="text-primary">*</span>
                      </label>
                      <textarea
                        {...register("description")}
                        rows={6}
                        className={`${inp} resize-none leading-relaxed`}
                        placeholder="Describe your tattoo concept — elements, shading style, color or black & grey, reference images (share links if any), any special meaning, etc. The more detail, the better we can prepare."
                      />
                      {errors.description && <p className={err}><ChevronRight size={11} />{errors.description.message}</p>}
                    </div>

                    <div className="mt-5 p-4 bg-amber-500/5 border border-amber-500/15 rounded-xl">
                      <p className="text-amber-400/80 text-xs leading-relaxed">
                        💡 <strong>Tip:</strong> Mention any reference images, artists you like, or Instagram posts. Feel free to share WhatsApp links to reference images after booking!
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="px-6 sm:px-8 pb-8">
              <div className="flex gap-3">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={goBack}
                    className="flex items-center gap-2 px-5 py-4 bg-white/5 border border-white/8 text-white text-sm font-semibold rounded-2xl hover:bg-white/10 transition-all duration-200"
                  >
                    <ChevronLeft size={16} /> Back
                  </button>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={goNext}
                    className="flex-1 flex items-center justify-center gap-2 py-4 bg-primary text-white text-sm font-black tracking-[0.15em] uppercase rounded-2xl hover:bg-rose-700 transition-all duration-300 shadow-[0_0_25px_rgba(225,29,72,0.2)] hover:shadow-[0_0_35px_rgba(225,29,72,0.4)]"
                  >
                    Continue <ChevronRight size={16} />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isPending}
                    className="flex-1 flex items-center justify-center gap-2 py-4 bg-primary text-white text-sm font-black tracking-[0.15em] uppercase rounded-2xl hover:bg-rose-700 transition-all duration-300 shadow-[0_0_25px_rgba(225,29,72,0.2)] hover:shadow-[0_0_35px_rgba(225,29,72,0.4)] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isPending ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Submitting…
                      </>
                    ) : (
                      <><Send size={16} /> Confirm Booking</>
                    )}
                  </button>
                )}
              </div>

              {step === 3 && (
                <p className="text-center text-zinc-700 text-xs mt-4">
                  By submitting, you agree that our team will contact you to confirm the appointment.
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Bottom quick contact */}
        <div className="mt-6 p-5 bg-white/[0.02] border border-white/5 rounded-2xl flex flex-col sm:flex-row items-center gap-4">
          <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: "#25D366" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
          </div>
          <div className="flex-1 text-center sm:text-left">
            <p className="text-white text-sm font-semibold">Prefer instant booking?</p>
            <p className="text-zinc-600 text-xs">Chat with us directly on WhatsApp</p>
          </div>
          <a
            href={`https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent("Hi! I'd like to book a tattoo appointment at Harsh Tattoo Zone.")}`}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 px-5 py-2.5 rounded-xl text-white text-sm font-bold transition-all hover:brightness-110"
            style={{ background: "#25D366" }}
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  );
}
