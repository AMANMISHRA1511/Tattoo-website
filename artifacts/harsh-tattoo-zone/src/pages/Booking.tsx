import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateBooking } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

// Schema based on OpenAPI specification
const bookingSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email required").optional().or(z.literal('')),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  tattooStyle: z.string().min(1, "Style is required"),
  bodyPart: z.string().min(1, "Body part is required"),
  size: z.string().min(1, "Size estimate is required"),
  description: z.string().min(10, "Please provide some details about your vision"),
});

type BookingForm = z.infer<typeof bookingSchema>;

export default function Booking() {
  const { toast } = useToast();
  const { mutate: createBooking, isPending } = useCreateBooking({
    mutation: {
      onSuccess: () => {
        toast({
          title: "Request Submitted Successfully",
          description: "We'll review your design and contact you to confirm the appointment.",
          variant: "default",
        });
        reset();
      },
      onError: () => {
        toast({
          title: "Submission Failed",
          description: "There was an error sending your request. Please try again or email us directly.",
          variant: "destructive",
        });
      }
    }
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = (data: BookingForm) => {
    createBooking({ data });
  };

  const inputClass = "w-full bg-black/40 border border-white/10 rounded px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300";
  const labelClass = "block text-xs font-bold tracking-[0.1em] uppercase text-zinc-400 mb-2";

  return (
    <div className="bg-background min-h-screen pt-32 pb-24 relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img 
          src={`${import.meta.env.BASE_URL}images/ink-texture.png`} 
          alt="" 
          className="w-full h-full object-cover opacity-10 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="font-serif text-5xl md:text-6xl text-white mb-6">BOOK APPOINTMENT</h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto font-light">
            Ready to get inked? Fill out the details below. We are available <strong className="text-white">10 AM – 10 PM daily</strong>.
            Once received, we'll reach out to discuss your design and finalize your slot.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-[#0a0a0c]/80 backdrop-blur-xl border border-white/5 p-8 md:p-12 rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.8)] relative"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            
            {/* Personal Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={labelClass}>Full Name *</label>
                <input type="text" {...register("name")} className={inputClass} placeholder="John Doe" />
                {errors.name && <p className="text-primary text-xs mt-2">{errors.name.message}</p>}
              </div>
              <div>
                <label className={labelClass}>Phone Number *</label>
                <input type="tel" {...register("phone")} className={inputClass} placeholder="+91 XXXXX XXXXX" />
                {errors.phone && <p className="text-primary text-xs mt-2">{errors.phone.message}</p>}
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>Email Address (Optional)</label>
                <input type="email" {...register("email")} className={inputClass} placeholder="john@example.com" />
                {errors.email && <p className="text-primary text-xs mt-2">{errors.email.message}</p>}
              </div>
            </div>

            <div className="h-px w-full bg-white/5 my-8"></div>

            {/* Appointment Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={labelClass}>Preferred Date *</label>
                <input type="date" {...register("date")} className={inputClass} style={{ colorScheme: "dark" }} />
                {errors.date && <p className="text-primary text-xs mt-2">{errors.date.message}</p>}
              </div>
              <div>
                <label className={labelClass}>Preferred Time * (10 AM – 10 PM)</label>
                <input type="time" {...register("time")} className={inputClass} style={{ colorScheme: "dark" }} />
                {errors.time && <p className="text-primary text-xs mt-2">{errors.time.message}</p>}
              </div>
            </div>

            <div className="h-px w-full bg-white/5 my-8"></div>

            {/* Tattoo Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className={labelClass}>Tattoo Style *</label>
                <select {...register("tattooStyle")} className={inputClass}>
                  <option value="">Select Style...</option>
                  <option value="Traditional">Traditional</option>
                  <option value="Neo-Traditional">Neo-Traditional</option>
                  <option value="Realism">Realism</option>
                  <option value="Geometric">Geometric</option>
                  <option value="Tribal">Tribal</option>
                  <option value="Japanese">Japanese</option>
                  <option value="Blackwork">Blackwork</option>
                  <option value="Watercolor">Watercolor</option>
                  <option value="Script/Lettering">Script/Lettering</option>
                  <option value="Custom">Custom / Not Sure</option>
                </select>
                {errors.tattooStyle && <p className="text-primary text-xs mt-2">{errors.tattooStyle.message}</p>}
              </div>
              <div>
                <label className={labelClass}>Body Part *</label>
                <input type="text" {...register("bodyPart")} className={inputClass} placeholder="e.g. Forearm, Back" />
                {errors.bodyPart && <p className="text-primary text-xs mt-2">{errors.bodyPart.message}</p>}
              </div>
              <div>
                <label className={labelClass}>Approximate Size *</label>
                <select {...register("size")} className={inputClass}>
                  <option value="">Select Size...</option>
                  <option value="Small (Under 3 inches)">Small (Under 3 inches)</option>
                  <option value="Medium (3 - 6 inches)">Medium (3 - 6 inches)</option>
                  <option value="Large (6 - 10 inches)">Large (6 - 10 inches)</option>
                  <option value="Extra Large (Half/Full Sleeve, Back)">Extra Large (Half/Full Sleeve, Back)</option>
                </select>
                {errors.size && <p className="text-primary text-xs mt-2">{errors.size.message}</p>}
              </div>
            </div>

            <div>
              <label className={labelClass}>Design Description *</label>
              <textarea 
                {...register("description")} 
                className={`${inputClass} min-h-[150px] resize-y`} 
                placeholder="Describe what you want to get tattooed. Be as detailed as possible regarding elements, layout, shading, etc..."
              ></textarea>
              {errors.description && <p className="text-primary text-xs mt-2">{errors.description.message}</p>}
            </div>

            <div className="pt-6">
              <button 
                type="submit" 
                disabled={isPending}
                className="w-full bg-primary hover:bg-rose-700 text-white font-bold tracking-[0.2em] uppercase py-5 rounded transition-all duration-300 shadow-[0_0_20px_rgba(225,29,72,0.2)] hover:shadow-[0_0_30px_rgba(225,29,72,0.4)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isPending ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Submitting...
                  </>
                ) : (
                  "Submit Booking Request"
                )}
              </button>
              <p className="text-zinc-500 text-xs text-center mt-4 tracking-wide">
                By submitting this form, you agree to be contacted via email or phone regarding your appointment.
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
