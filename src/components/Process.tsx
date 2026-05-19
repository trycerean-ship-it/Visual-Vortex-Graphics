import { motion } from "motion/react";
import { Search, Lightbulb, PenTool, Code, CheckCircle, Truck } from "lucide-react";

const steps = [
  {
    icon: <Search />,
    title: "Discovery",
    desc: "We dive deep into your brand's vision, goals, and target audience to define the path ahead.",
    color: "bg-brand-purple"
  },
  {
    icon: <Lightbulb />,
    title: "Research",
    desc: "Comprehensive market and competitor analysis to find your unique competitive edge.",
    color: "bg-brand-blue"
  },
  {
    icon: <PenTool />,
    title: "Concept Creation",
    desc: "Ideating and sketching the initial design directions for your brand's visual identity.",
    color: "bg-brand-pink"
  },
  {
    icon: <Code />,
    title: "Development",
    desc: "Transforming concepts into high-fidelity, polished visual and digital design assets.",
    color: "bg-brand-purple"
  },
  {
    icon: <CheckCircle />,
    title: "Revisions",
    desc: "Collaborative feedback loop to fine-tune every detail until it matches your perfection.",
    color: "bg-brand-blue"
  },
  {
    icon: <Truck />,
    title: "Delivery",
    desc: "Handing over final source files and brand guidelines ready for launch and scale.",
    color: "bg-brand-pink"
  }
];

export default function Process() {
  return (
    <section id="process" className="py-32 relative overflow-hidden bg-dark-surface/50">
      <div className="container mx-auto px-6">
        <div className="mb-24 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-white/40 text-sm font-bold uppercase tracking-[0.3em] mb-6">
              Our Workflow
            </h2>
            <h3 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">
              HOW WE BRING YOUR <br />
              <span className="text-gradient">IDEAS TO LIFE.</span>
            </h3>
          </motion.div>
        </div>

        <div className="relative">
          {/* Vertical line for desktop */}
          <div className="absolute left-[50%] top-0 bottom-0 w-[2px] bg-gradient-to-b from-brand-purple via-brand-blue to-brand-pink opacity-20 hidden lg:block" />

          <div className="grid lg:grid-cols-2 gap-x-24 gap-y-16">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex items-center ${i % 2 === 0 ? "lg:justify-end" : ""}`}
              >
                {/* Step indicator dot on the line */}
                <div className={`absolute top-1/2 ${i % 2 === 0 ? "-right-[59px]" : "-left-[59px]"} transform -translate-y-1/2 w-4 h-4 rounded-full ${step.color} shadow-lg shadow-black/20 hidden lg:block z-10`} />

                <div className={`glass p-10 rounded-[32px] w-full lg:w-[calc(100%-40px)] relative group transition-all hover:bg-white/10 ${i % 2 === 0 ? "text-right" : ""}`}>
                  <div className={`text-6xl font-black absolute top-5 ${i % 2 === 0 ? "left-10" : "right-10"} text-white/5 group-hover:text-white/10 transition-colors pointer-events-none`}>
                    0{i + 1}
                  </div>
                  <div className={`flex items-center gap-6 mb-6 ${i % 2 === 0 ? "flex-row-reverse" : ""}`}>
                    <div className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center text-white shrink-0`}>
                      {step.icon}
                    </div>
                    <h4 className="text-2xl font-bold">{step.title}</h4>
                  </div>
                  <p className="text-white/50 leading-relaxed max-w-md mx-auto lg:mx-0">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
