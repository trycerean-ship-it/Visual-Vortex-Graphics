import { motion } from "motion/react";
import { Check, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "1,499",
    desc: "Perfect for startups and small brands ready to launch.",
    features: [
      "Logo Core Identity",
      "Brand Color Palette",
      "Basic UI/UX Audit",
      "3 Social Media Templates",
      "Standard Turnaround",
      "2 Revision Rounds"
    ],
    color: "white"
  },
  {
    name: "Professional",
    price: "3,999",
    desc: "Complete branding and digital experience for growth.",
    features: [
      "Everything in Starter",
      "Full Identity Guidelines",
      "Custom Typography",
      "5 Page Premium Website",
      "Motion Identity Intro",
      "Unlimited Revisions",
      "Priority Strategy Support"
    ],
    popular: true,
    color: "brand-purple"
  },
  {
    name: "Enterprise",
    price: "Custom",
    desc: "A bespoke creative partnership for industry leaders.",
    features: [
      "Custom Creative Direction",
      "Full Motion Design Suite",
      "High-End Web Experience",
      "Packaging & Print Suite",
      "Ad Creative Strategy",
      "Dedicated Project Manager",
      "24/7 Priority Access"
    ],
    color: "#FF3CAC"
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 relative overflow-hidden backdrop-blur-3xl">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-white/40 text-sm font-bold uppercase tracking-[0.3em] mb-6">
              Investment
            </h2>
            <h3 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">
              CHOOSE YOUR <span className="text-gradient">ASCENSION.</span>
            </h3>
            <p className="text-white/40 max-w-2xl mx-auto">
              We don't just sell designs; we invest in your brand's market domination. Every plan is engineered for maximum conversion.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`relative h-full group ${plan.popular ? "scale-105 z-10" : "scale-100 opacity-80"}`}
            >
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-purple to-brand-blue text-white px-6 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-xl">
                  Most Popular
                </div>
              )}

              <div className={`h-full glass p-10 rounded-[48px] border-white/5 group-hover:border-white/20 transition-all flex flex-col ${plan.popular ? "bg-white/10 shadow-2xl shadow-brand-purple/20" : ""}`}>
                <div className="mb-8">
                  <h4 className="text-xl font-bold uppercase tracking-widest text-white/50 mb-4">{plan.name}</h4>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black">{plan.price === "Custom" ? "" : "$"}</span>
                    <span className="text-6xl font-black">{plan.price}</span>
                    {plan.price !== "Custom" && <span className="text-white/40 font-bold">/project</span>}
                  </div>
                  <p className="mt-6 text-white/50 leading-relaxed min-h-[50px]">
                    {plan.desc}
                  </p>
                </div>

                <div className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${plan.popular ? "bg-brand-purple" : "bg-white/10"}`}>
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-white/70">{feature}</span>
                    </div>
                  ))}
                </div>

                <button 
                  className={`w-full py-5 rounded-2xl font-black flex items-center justify-center gap-3 transition-all transform hover:scale-105 active:scale-95 ${
                    plan.popular 
                      ? "bg-brand-purple shadow-lg shadow-brand-purple/30 text-white" 
                      : "bg-white text-black hover:bg-brand-purple hover:text-white"
                  }`}
                >
                  {plan.price === "Custom" ? "Contact Support" : "Start Ascension"}
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
