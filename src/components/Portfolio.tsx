import { motion } from "motion/react";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const categories = ["All", "Branding", "Logo", "Web", "Packaging", "Motion"];

const projects = [
  {
    id: 1,
    title: "Aetheria Cosmetics",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&q=80&w=800",
    size: "large"
  },
  {
    id: 2,
    title: "Nova Tech Identity",
    category: "Logo",
    image: "https://images.unsplash.com/photo-1541462608141-ad43b5af5e01?auto=format&fit=crop&q=80&w=800",
    size: "small"
  },
  {
    id: 3,
    title: "Zephyr Watch Co.",
    category: "Packaging",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
    size: "small"
  },
  {
    id: 4,
    title: "Nexus Dashboard",
    category: "Web",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    size: "large"
  },
  {
    id: 5,
    title: "Lumix Beverage",
    category: "Packaging",
    image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=800",
    size: "small"
  },
  {
    id: 6,
    title: "Quantum Motion",
    category: "Motion",
    image: "https://images.unsplash.com/photo-1633513280036-7c0a6b7d7607?auto=format&fit=crop&q=80&w=800",
    size: "small"
  }
];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects = activeTab === "All" 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <section id="portfolio" className="py-32 bg-dark-bg/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-white/40 text-sm font-bold uppercase tracking-[0.3em] mb-6">
              Our Showcase
            </h2>
            <h3 className="text-4xl md:text-6xl font-black mb-12 tracking-tighter">
              CHOSEN <span className="text-gradient">WORKS.</span>
            </h3>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${
                  activeTab === cat 
                    ? "bg-white text-black border-white" 
                    : "text-white/40 border-white/10 hover:border-white/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="break-inside-avoid group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-[32px] glass group-hover:shadow-2xl group-hover:shadow-brand-purple/10 transition-all">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700 brightness-75 group-hover:brightness-100"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-60" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs font-bold text-brand-blue uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {project.category}
                      </p>
                      <h4 className="text-2xl font-bold leading-none">{project.title}</h4>
                    </div>
                    <div className="w-12 h-12 glass rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 group-hover:duration-500">
                      <ArrowUpRight className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
