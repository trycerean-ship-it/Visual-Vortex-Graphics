import { motion } from "motion/react";

const clients = [
  { name: "TechNova", logo: "🚀" },
  { name: "Lumina", logo: "✨" },
  { name: "Vertex", logo: "⚡" },
  { name: "Aria", logo: "🎵" },
  { name: "Pulse", logo: "💗" },
  { name: "Nidra", logo: "🌙" },
  { name: "Koda", logo: "💻" }
];

export default function Clients() {
  return (
    <section className="py-20 border-y border-white/5 relative overflow-hidden bg-dark-bg">
      <div className="absolute inset-0 mask-gradient-to-r from-transparent via-white to-transparent pointer-events-none opacity-50" />
      <div className="container mx-auto px-6 mb-12 text-center">
        <p className="text-white/40 text-xs font-bold uppercase tracking-[0.3em] mb-4">
          Trusted by Industry Leaders
        </p>
      </div>

      <div className="flex overflow-hidden group">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex flex-nowrap shrink-0 gap-16 md:gap-32 px-16 md:px-32"
        >
          {[...clients, ...clients, ...clients].map((client, i) => (
            <div key={i} className="flex items-center gap-4 group/client cursor-default grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
              <span className="text-4xl">{client.logo}</span>
              <span className="text-2xl font-display font-bold tracking-tight">{client.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
