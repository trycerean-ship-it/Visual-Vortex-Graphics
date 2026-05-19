import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-20 border-t border-white/5 bg-dark-bg relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-purple via-brand-blue to-brand-pink p-[2px]">
                <div className="w-full h-full bg-dark-bg rounded-[6px] flex items-center justify-center">
                  <span className="font-display font-black text-xl italic leading-none">V</span>
                </div>
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                Visual<span className="text-brand-purple">Vortex</span>
              </span>
            </a>
            <p className="text-white/40 leading-relaxed max-w-sm text-lg">
              Crafting futuristic brands and cinematic experiences for industry leaders since 2017. Built on the edge of tomorrow.
            </p>
          </div>

          <div>
            <h5 className="font-bold uppercase tracking-widest text-xs mb-8 text-white/60">Sitemap</h5>
            <div className="flex flex-col gap-4">
              {["Services", "Portfolio", "Process", "Pricing", "Blog", "Contact"].map(link => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-white/40 hover:text-white transition-colors">{link}</a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-bold uppercase tracking-widest text-xs mb-8 text-white/60">Social</h5>
            <div className="flex flex-col gap-4">
              {["Instagram", "Twitter", "LinkedIn", "Dribbble", "Behance"].map(link => (
                <a key={link} href="#" className="text-white/40 hover:text-white transition-colors">{link}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/20 text-sm font-medium">
            © 2024 Visual Vortex Graphics. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2 text-white/20 text-sm font-medium">
            Designed with <Heart className="w-4 h-4 fill-brand-pink text-brand-pink" /> by Vortex Team
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-white/20 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/20 hover:text-white text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
