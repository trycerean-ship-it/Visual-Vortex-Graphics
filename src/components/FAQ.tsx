import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "What is your typical turnaround time?",
    a: "Our standard turnaround for a complete brand identity package is 3-5 weeks. For high-fidelity web experiences, it ranges from 6-10 weeks depending on complexity. We prioritize quality over speed, but we move fast."
  },
  {
    q: "Do you offer revision rounds?",
    a: "Absolutely. Our Starter plan includes 2 comprehensive revision rounds, while our Professional and Enterprise plans include unlimited revisions or strategic fine-tuning to ensure the final result is exactly what you envisioned."
  },
  {
    q: "How do you handle communication during the project?",
    a: "We use a dedicated project portal (typically Slack and Notion) where you'll have direct access to your creative director and designers. We provide weekly video updates and a transparent progress dashboard."
  },
  {
    q: "What files will I receive at the end?",
    a: "You'll receive all industry-standard source files (Figma, Adobe Illustrator, After Effects), high-resolution exports (SVG, PNG, JPG), and a comprehensive Brand Guidelines document to ensure consistent implementation."
  },
  {
    q: "Do you help with printing and production?",
    a: "Yes, for packaging and print design, we work directly with your printers or can recommend our network of premium production partners to ensure the physical result matches the digital design perfection."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 bg-dark-surface/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-20">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-white/40 text-sm font-bold uppercase tracking-[0.3em] mb-6">
                F.A.Q.
              </h2>
              <h3 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">
                COMMON <span className="text-gradient">ENQUIRIES.</span>
              </h3>
              <p className="text-white/40 leading-relaxed max-w-sm mb-10">
                Got questions? We've got answers. If you don't find what you're looking for, feel free to reach out directly.
              </p>
              <button className="bg-white/5 hover:bg-white/10 px-8 py-4 rounded-2xl font-bold transition-all border border-white/5">
                Still Unsure? Contact Us
              </button>
            </motion.div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className={`w-full flex items-center justify-between p-8 rounded-[32px] text-left transition-all ${
                    openIndex === i ? "bg-white/10 border-white/20" : "bg-white/5 border-white/5 hover:bg-white/[0.07]"
                  } border`}
                >
                  <span className="text-xl font-bold tracking-tight pr-8">{faq.q}</span>
                  <div className={`p-2 rounded-full border border-white/20 transition-transform ${openIndex === i ? "rotate-180" : ""}`}>
                    {openIndex === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-8 text-white/50 leading-relaxed border-x border-b border-white/10 rounded-b-[32px] bg-white/[0.02]">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
