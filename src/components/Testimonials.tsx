import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Marcus Thorne",
    company: "Founder, TechNova",
    text: "Visual Vortex didn't just design a logo; they built us a futuristic identity that immediately positioned us as leaders in our space. Their cinematic approach is exactly what we needed.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus"
  },
  {
    name: "Elena Rodriguez",
    company: "Marketing Director, Lumina",
    text: "The motion graphics work produced by this team was mind-blowing. Our social media engagement spiked by 240% within the first month of lunching the new campaign.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena"
  },
  {
    name: "Silas Vance",
    company: "CEO, Quantum Dynamics",
    text: "Professional, fast, and incredibly creative. They understand modern aesthetics like no one else. They've become our go-to partner for all things creative.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Silas"
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((index + 1) % testimonials.length);
  const prev = () => setIndex((index - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-white/40 text-sm font-bold uppercase tracking-[0.3em] mb-6 text-center">
              Social Proof
            </h2>
            <h3 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">
              BEYOND <span className="text-gradient">EXPECTATIONS.</span>
            </h3>
          </motion.div>
        </div>

        <div className="max-w-5xl mx-auto relative px-12 md:px-24">
          <div className="absolute top-0 left-0 text-brand-purple/20">
            <Quote className="w-32 h-32 rotate-180" />
          </div>

          <div className="relative z-10 glass p-12 md:p-20 rounded-[48px] overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-purple/10 blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-blue/10 blur-[100px]" />

            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center text-center"
              >
                <div className="flex gap-1 mb-8">
                  {[...Array(testimonials[index].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-brand-purple text-brand-purple" />
                  ))}
                </div>

                <p className="text-2xl md:text-3xl font-medium leading-relaxed mb-12 italic text-white/90">
                  "{testimonials[index].text}"
                </p>

                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-full border-2 border-brand-purple/30 p-1">
                    <img 
                      src={testimonials[index].avatar} 
                      alt={testimonials[index].name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <p className="text-xl font-bold">{testimonials[index].name}</p>
                    <p className="text-sm text-white/40 font-bold uppercase tracking-widest">{testimonials[index].company}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-6 mt-12">
            <button 
              onClick={prev}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={next}
              className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
