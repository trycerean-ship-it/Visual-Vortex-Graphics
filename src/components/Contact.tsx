import { motion } from "motion/react";
import { Send, MapPin, Mail, Phone, ArrowRight, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-brand-purple/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="glass p-8 md:p-20 rounded-[64px] border-white/5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple/10 blur-[150px] animate-pulse-slow" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/10 blur-[150px] animate-pulse-slow" />

          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-4xl md:text-7xl font-black mb-8 leading-none tracking-tighter">
                  LET'S START <br />
                  <span className="text-gradient">SOMETHING NEW.</span>
                </h3>
                <p className="text-xl text-white/50 mb-12 max-w-md">
                  Ready to evolve your brand? Tell us about your vision and let's craft something legendary together.
                </p>

                <div className="space-y-8">
                  <div className="flex items-center gap-6 group">
                    <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-all">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white/30 uppercase tracking-widest leading-none mb-2">Email Us</p>
                      <p className="text-xl font-bold">hello@visualvortex.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group">
                    <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white/30 uppercase tracking-widest leading-none mb-2">Studio</p>
                      <p className="text-xl font-bold">Downtown Creative Hub, NY</p>
                    </div>
                  </div>
                </div>

                <div className="mt-16 flex gap-4">
                  {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                    <a key={i} href="#" className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:bg-white hover:text-black transition-all">
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="glass p-10 md:p-14 rounded-[40px] border-white/10 bg-white/5 relative z-10"
            >
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-white/40 uppercase tracking-widest ml-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white outline-none focus:border-brand-purple transition-all"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-white/40 uppercase tracking-widest ml-1">Email</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white outline-none focus:border-brand-purple transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-white/40 uppercase tracking-widest ml-1">Project Category</label>
                  <select className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white outline-none focus:border-brand-purple transition-all appearance-none">
                    <option className="bg-dark-bg">Branding & Identity</option>
                    <option className="bg-dark-bg">Web Design & Dev</option>
                    <option className="bg-dark-bg">Motion Design</option>
                    <option className="bg-dark-bg">Packaging</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-white/40 uppercase tracking-widest ml-1">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white outline-none focus:border-brand-purple transition-all resize-none"
                  ></textarea>
                </div>

                <button className="w-full py-6 rounded-2xl bg-gradient-to-r from-brand-purple to-brand-blue text-white font-black text-xl flex items-center justify-center gap-4 hover:shadow-2xl hover:shadow-brand-purple/30 transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-black/20">
                  Send Inquiry
                  <Send className="w-6 h-6" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
