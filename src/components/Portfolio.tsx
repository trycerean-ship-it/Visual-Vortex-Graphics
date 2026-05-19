import { motion, AnimatePresence } from "motion/react";
import { useState, useRef } from "react";
import { ArrowUpRight, Upload, Sparkles, RefreshCw, Eye, Check, Cpu } from "lucide-react";

const categories = ["All", "Branding", "Logo", "Web", "Packaging", "Motion"];

const projects = [
  {
    id: 1,
    title: "Velocity Auto Sales",
    category: "Logo",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800",
    size: "large",
    challenge: "Rebranding a high-end automotive sales firm to reflect raw power, speed, premium chrome aesthetics, and ultimate trust.",
    outcome: "A gorgeous cyber-infused metallic 3D shield emblem featuring a striking sports car silhouette, paired with solid bold premium sans-serif typography on a deep crimson & luxury dark ocean background.",
    stats: "+42% Conversion Rate"
  },
  {
    id: 2,
    title: "Aetheria Cosmetics",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&q=80&w=800",
    size: "large",
    challenge: "Developing a clean, ethereal luxury identity for premium skincare.",
    outcome: "Soft pastel gradients matched with minimalist structural typography and glowing metallic glass packaging.",
    stats: "Sold Out in 4 Hours"
  },
  {
    id: 3,
    title: "Nova Tech Identity",
    category: "Logo",
    image: "https://images.unsplash.com/photo-1541462608141-ad43b5af5e01?auto=format&fit=crop&q=80&w=800",
    size: "small",
    challenge: "Modern software startup seeking high-memorability tech mark.",
    outcome: "An infinite loop design rendered in geometric neon tubes.",
    stats: "Acquired for $12M"
  },
  {
    id: 4,
    title: "Zephyr Watch Co.",
    category: "Packaging",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
    size: "small",
    challenge: "Bespoke titanium watchbox design for physical retail presence.",
    outcome: "Matte-carve carbon architecture with integrated soft-pulse glowing ambient lighting.",
    stats: "Best Design Award 2025"
  },
  {
    id: 5,
    title: "Nexus Dashboard",
    category: "Web",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    size: "large",
    challenge: "Creating a high-load futuristic trading interface.",
    outcome: "Dark-mode, cyber-grid interactive dashboard with sub-millisecond real-time updates.",
    stats: "2.5M Active Monthly Users"
  },
  {
    id: 6,
    title: "Lumix Beverage",
    category: "Packaging",
    image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=800",
    size: "small",
    challenge: "Designing eco-conscious but visually vibrant cocktail cans.",
    outcome: "Hyper-saturated neon graphics printed directly onto raw brushed aluminum.",
    stats: "Featured in Vogue"
  }
];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [customLogoUrl, setCustomLogoUrl] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredProjects = activeTab === "All" 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setCustomLogoUrl(URL.createObjectURL(file));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setCustomLogoUrl(URL.createObjectURL(file));
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const resetCustomLogo = () => {
    setCustomLogoUrl(null);
  };

  return (
    <section id="portfolio" className="py-32 bg-dark-bg/50 relative">
      <div className="absolute top-[20%] left-0 w-80 h-80 bg-brand-pink/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-0 w-80 h-80 bg-brand-blue/10 blur-[130px] pointer-events-none" />

      <div className="container mx-auto px-6">
        
        {/* Header Section */}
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

          {/* Categories Tab navigation */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-6 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all border ${
                  activeTab === cat 
                    ? "bg-white text-black border-white shadow-xl shadow-white/10" 
                    : "text-white/40 border-white/5 hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 mb-32">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              onClick={() => setSelectedProject(project)}
              className="break-inside-avoid group cursor-pointer relative"
            >
              <div className="relative overflow-hidden rounded-[32px] glass border-white/5 group-hover:border-white/20 transition-all">
                
                {/* Visual Image */}
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-75 group-hover:brightness-100"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Neon Glow Corner Overlay */}
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white/90 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-white/10 flex items-center gap-1.5 z-10">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse" />
                    {project.category}
                  </div>
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent opacity-90" />
                
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs font-black text-brand-purple uppercase tracking-widest mb-1">
                        Featured Case Study
                      </p>
                      <h4 className="text-2xl font-black leading-tight">{project.title}</h4>
                      {project.stats && (
                        <p className="text-xs font-bold text-brand-blue mt-1 uppercase tracking-wider">{project.stats}</p>
                      )}
                    </div>
                    <div className="w-12 h-12 glass rounded-full flex items-center justify-center group-hover:bg-brand-purple group-hover:text-white transition-all transform group-hover:scale-110">
                      <ArrowUpRight className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* DYNAMIC LOGO MOCKUP PLAYGROUND SECTION */}
        <div className="glass p-10 md:p-16 rounded-[48px] border-white/5 relative overflow-hidden bg-gradient-mesh mb-12">
          
          <div className="absolute top-0 left-0 w-80 h-80 bg-brand-purple/10 blur-[130px] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-blue/10 blur-[130px] pointer-events-none" />

          <div className="max-w-4xl mx-auto text-center mb-16">
            <span className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
              <Cpu className="w-4 h-4 text-brand-purple" />
              <span className="text-xs font-bold uppercase tracking-widest text-brand-purple">Real-time Visualization Sandbox</span>
            </span>
            <h3 className="text-3xl md:text-5xl font-black mb-6 leading-none tracking-tighter">
              PLAYGROUND: <span className="text-gradient">PREVIEW YOUR LOGOS LIVE!</span>
            </h3>
            <p className="text-white/55 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              Upload any logo design (including your brand-new <strong>Velocity Auto Sales</strong> logo, or a quick brand file) to instantly visualize how it transforms in real-time under three high-end luxurious agency preview environments.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Upload Controls */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              
              <div 
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={triggerFileInput}
                className={`border-2 border-dashed rounded-[32px] p-10 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[250px] ${
                  dragActive 
                    ? "border-brand-purple bg-brand-purple/15 scale-[1.02]" 
                    : customLogoUrl 
                      ? "border-brand-blue/30 bg-white/5" 
                      : "border-white/10 hover:border-white/30 hover:bg-white/[0.02]"
                }`}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  className="hidden" 
                />

                {customLogoUrl ? (
                  <div className="space-y-6">
                    <p className="text-xs font-bold uppercase tracking-widest text-brand-blue">ACTIVE FILE LOADED</p>
                    <div className="w-24 h-24 mx-auto glass p-3 rounded-2xl flex items-center justify-center overflow-hidden">
                      <img src={customLogoUrl} alt="User Uploaded Logo" className="max-w-full max-h-full object-contain" />
                    </div>
                    <p className="text-xs text-white/40">Ready to build interactive luxury mockups!</p>
                    
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        resetCustomLogo();
                      }}
                      className="px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center gap-2 mx-auto transition-all"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Clear & Try Another
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto text-white/50">
                      <Upload className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Drag & Drop Your Logo</h4>
                      <p className="text-xs text-white/40 max-w-xs mx-auto">Supports JPG, PNG, and WebP. You can upload the <strong>Velocity</strong> logo image right here!</p>
                    </div>
                    <button className="bg-white text-black font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-xl hover:bg-brand-purple hover:text-white transition-all">
                      Select File
                    </button>
                  </div>
                )}
              </div>

              {/* Instant Try-Me Presets for Demo */}
              <div className="mt-8">
                <p className="text-xs font-bold uppercase tracking-widest text-white/30 text-center mb-4">Or Quick-Load Demo Branding</p>
                <div className="flex justify-center gap-4">
                  <button 
                    onClick={() => setCustomLogoUrl("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=300")}
                    className="glass hover:bg-white/10 px-5 py-2.5 rounded-xl text-xs font-bold transition-all"
                  >
                    🚀 Galactic Logo
                  </button>
                  <button 
                    onClick={() => setCustomLogoUrl("https://images.unsplash.com/photo-1635405074683-96d6921a2a68?auto=format&fit=crop&q=80&w=300")}
                    className="glass hover:bg-white/10 px-5 py-2.5 rounded-xl text-xs font-bold transition-all"
                  >
                    🔥 Aura Logo
                  </button>
                </div>
              </div>
            </div>

            {/* Right Live 3D Mockup Renderer */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              
              <div className="grid md:grid-cols-2 gap-8">
                
                {/* Mockup 1: Dark Glassmorphic Signage */}
                <div className="relative group overflow-hidden rounded-[32px] glass p-8 border-white/5 min-h-[220px] flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-brand-purple">Environment A</span>
                    <h5 className="font-extrabold text-lg mt-1">Neon Cyber Glass</h5>
                  </div>
                  
                  <div className="relative bg-black/60 rounded-2xl h-28 flex items-center justify-center overflow-hidden border border-white/5 shadow-inner">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-brand-purple/20 blur-2xl rounded-full" />
                    
                    {customLogoUrl ? (
                      <motion.img 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        src={customLogoUrl} 
                        alt="Preview mockup" 
                        className="h-14 max-w-[80%] object-contain relative z-10 brightness-110 contrast-110 drop-shadow-[0_0_15px_rgba(127,90,240,0.5)]" 
                      />
                    ) : (
                      <span className="text-xs text-white/30 italic relative z-10">Upload a logo to preview</span>
                    )}
                  </div>
                </div>

                {/* Mockup 2: Luxury Leather / Apparel Stamp */}
                <div className="relative group overflow-hidden rounded-[32px] glass p-8 border-white/5 min-h-[220px] flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-brand-blue">Environment B</span>
                    <h5 className="font-extrabold text-lg mt-1">Premium Fabric Stamp</h5>
                  </div>
                  
                  <div className="relative bg-[#111111] rounded-2xl h-28 flex items-center justify-center overflow-hidden border border-white/5 shadow-inner" style={{ backgroundImage: "radial-gradient(#1a1a1a 1px, transparent 1px)", backgroundSize: "8px 8px" }}>
                    <div className="absolute inset-0 bg-black/40" />
                    {customLogoUrl ? (
                      <motion.img 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 0.95, opacity: 0.85 }}
                        src={customLogoUrl} 
                        alt="Preview mockup" 
                        className="h-12 max-w-[85%] object-contain relative z-10 mix-blend-color-dodge grayscale opacity-80" 
                      />
                    ) : (
                      <span className="text-xs text-white/30 italic relative z-10">Upload a logo to preview</span>
                    )}
                  </div>
                </div>

              </div>

              {/* Mockup 3: Wide Cinematic Corporate Stationery */}
              <div className="relative group overflow-hidden rounded-[32px] glass p-8 border-white/5 min-h-[220px] flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold tracking-widest uppercase text-brand-pink">Environment C</span>
                  <h5 className="font-extrabold text-lg mt-1">Sleek Metal Business Card</h5>
                </div>
                
                <div className="relative bg-gradient-to-tr from-[#111] via-[#151515] to-[#222] rounded-2xl h-28 flex items-center justify-center overflow-hidden border border-white/10 shadow-inner">
                  <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-brand-pink/10 to-transparent blur-xl" />
                  
                  <div className="w-[80%] h-16 bg-black/30 backdrop-blur-md rounded-xl flex items-center justify-between px-8 border border-white/5">
                    <div className="flex items-center gap-3">
                      {customLogoUrl ? (
                        <motion.img 
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          src={customLogoUrl} 
                          alt="Business card preview" 
                          className="h-8 w-12 object-contain" 
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-white/10" />
                      )}
                      <div>
                        <div className="h-2 w-16 bg-white/20 rounded-full mb-1.5" />
                        <div className="h-1.5 w-10 bg-white/10 rounded-full" />
                      </div>
                    </div>
                    <span className="text-[8px] font-black uppercase tracking-widest text-brand-pink">Visual Vortex Studio Spec</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* CASE STUDY DETAIL DIALOG */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass p-8 md:p-12 rounded-[40px] border-white/10 max-w-4xl w-full bg-[#111]/95 relative overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="grid md:grid-cols-2 gap-10">
                <div className="rounded-3xl overflow-hidden aspect-[4/3] relative">
                  <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                </div>
                
                <div className="flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-black text-brand-purple uppercase tracking-widest">{selectedProject.category} Case Study</span>
                    <h3 className="text-3xl md:text-4xl font-black mt-2 mb-6 tracking-tight">{selectedProject.title}</h3>
                    
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-1">Creative Challenge</h4>
                        <p className="text-white/80 text-sm leading-relaxed">{selectedProject.challenge}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-1">Our Solution</h4>
                        <p className="text-white/80 text-sm leading-relaxed">{selectedProject.outcome}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-8 border-t border-white/5 flex gap-4 items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-white/40">Success Metric</h4>
                      <p className="text-2xl font-black text-brand-blue">{selectedProject.stats}</p>
                    </div>
                    <button 
                      onClick={() => setSelectedProject(null)}
                      className="px-6 py-3 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-brand-purple hover:text-white transition-all"
                    >
                      Close Case Study
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

