import { motion } from "motion/react";
import { ArrowRight, Sparkles, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-mesh">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-brand-purple/20 blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-brand-blue/20 blur-[150px] animate-pulse-slow" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8">
                <Sparkles className="w-4 h-4 text-brand-blue" />
                <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  Elite Creative Agency
                </span>
              </div>

              <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
                WE CREATE DESIGNS THAT <br />
                <span className="text-gradient">DOMINATE ATTENTION.</span>
              </h1>

              <p className="text-lg md:text-xl text-white/60 mb-10 max-w-xl leading-relaxed">
                Visual Vortex is a premium design studio building cinematic brands, futuristic digital experiences, and high-converting visual identity systems for global industry leaders.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-brand-purple hover:bg-brand-purple/80 text-white px-8 py-5 rounded-2xl text-lg font-bold flex items-center justify-center gap-3 transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-brand-purple/20">
                  Book a Free Consultation
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="glass hover:bg-white/10 text-white px-8 py-5 rounded-2xl text-lg font-bold flex items-center justify-center gap-3 transition-all">
                  <PlayCircle className="w-5 h-5" />
                  View Showreel
                </button>
              </div>

              {/* Stats/Trust indicators */}
              <div className="mt-16 pt-16 border-t border-white/10 grid grid-cols-3 gap-8">
                <div>
                  <div className="text-3xl font-display font-bold mb-1">500+</div>
                  <div className="text-sm text-white/40 uppercase tracking-widest font-medium">Projects</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-bold mb-1">120+</div>
                  <div className="text-sm text-white/40 uppercase tracking-widest font-medium">Clients</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-bold mb-1">98%</div>
                  <div className="text-sm text-white/40 uppercase tracking-widest font-medium">Success</div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative z-10"
            >
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-brand-purple to-brand-blue rounded-[32px] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative glass rounded-[28px] overflow-hidden aspect-[4/5] shadow-2xl">
                  {/* Geometric Shapes Decoration */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/40 blur-3xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-blue/40 blur-3xl" />
                  
                  {/* Main Visual Placeholder */}
                  <img 
                    src="https://images.unsplash.com/photo-1635405074683-96d6921a2a68?auto=format&fit=crop&q=80&w=1000" 
                    alt="Abstract 3D Design"
                    className="w-full h-full object-cover opacity-80 mix-blend-screen"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />
                  
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="glass-dark p-6 rounded-2xl">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-brand-purple" />
                        <div>
                          <p className="text-sm font-bold">Aura Branding</p>
                          <p className="text-[10px] text-white/40 uppercase font-bold tracking-tighter">Case Study 2024</p>
                        </div>
                      </div>
                      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="h-full bg-brand-blue" 
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Element */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 glass-dark p-5 rounded-2xl shadow-2xl z-20"
              >
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-dark-bg bg-dark-accent overflow-hidden">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="Avatar" />
                      </div>
                    ))}
                  </div>
                  <div className="text-xs">
                    <p className="font-bold">Project Team</p>
                    <p className="text-white/40 text-[10px]">Active now</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
