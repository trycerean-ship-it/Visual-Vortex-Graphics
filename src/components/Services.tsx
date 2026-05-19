import { motion } from "motion/react";
import { Palette, Zap, Globe, Package, LayoutTemplate, Video, Megaphone, Lightbulb, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: <Palette className="w-8 h-8" />,
    title: "Brand Identity",
    desc: "Complete visual systems that define your brand's DNA and market presence.",
    color: "from-brand-purple to-purple-400"
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Logo Design",
    desc: "Minimalist, iconic logos that stay memorable and scale across all platforms.",
    color: "from-brand-blue to-cyan-400"
  },
  {
    icon: <Video className="w-8 h-8" />,
    title: "Motion Graphics",
    desc: "Cinematic animations that bring your brand story to life in motion.",
    color: "from-brand-pink to-rose-400"
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Web Design",
    desc: "High-performance, futuristic websites built for high conversion.",
    color: "from-brand-purple to-brand-blue"
  },
  {
    icon: <Package className="w-8 h-8" />,
    title: "Packaging Design",
    desc: "Premium tactile experiences that make products stand out on shelves.",
    color: "from-brand-blue to-brand-pink"
  },
  {
    icon: <Lightbulb className="w-8 h-8" />,
    title: "Creative Strategy",
    desc: "Data-driven creative directions to dominate your industry niche.",
    color: "from-brand-pink to-brand-purple"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-white/40 text-sm font-bold uppercase tracking-[0.3em] mb-6">
                Our Expertise
              </h2>
              <h3 className="text-4xl md:text-6xl font-black leading-tight tracking-tighter">
                WE PROVIDE <span className="text-gradient">WORLD-CLASS</span> <br />
                DESIGN SOLUTIONS.
              </h3>
            </motion.div>
          </div>
          <button className="text-white/60 hover:text-white flex items-center gap-2 group transition-colors">
            <span className="font-bold border-b border-white/20 pb-1">View Full Capability</span>
            <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[32px] blur-2xl -z-10" />
              
              <div className="glass h-full p-10 rounded-[32px] border-white/5 group-hover:border-white/20 transition-all relative overflow-hidden">
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${service.color} w-fit mb-8 shadow-lg shadow-black/20 group-hover:scale-110 transition-transform`}>
                  {service.icon}
                </div>
                <h4 className="text-2xl font-bold mb-4">{service.title}</h4>
                <p className="text-white/50 leading-relaxed group-hover:text-white/80 transition-colors">
                  {service.desc}
                </p>
                
                <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-center opacity-40 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-bold uppercase tracking-widest leading-none">Learn More</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
