import { motion } from "motion/react";
import { Menu, X, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

const navLinks = [
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Process", href: "#process" },
  { name: "Pricing", href: "#pricing" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "py-4" : "py-6"
      }`}
    >
      <div className="container mx-auto px-6">
        <nav className={`glass-dark rounded-2xl px-6 py-4 flex items-center justify-between transition-all duration-300 ${
          isScrolled ? "scale-95 shadow-2xl shadow-brand-purple/10" : "scale-100"
        }`}>
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-purple via-brand-blue to-brand-pink p-[2px]">
              <div className="w-full h-full bg-dark-bg rounded-[6px] flex items-center justify-center group-hover:bg-transparent transition-colors">
                <span className="font-display font-black text-xl italic leading-none group-hover:text-white">V</span>
              </div>
            </div>
            <span className="font-display font-bold text-xl tracking-tight hidden sm:block">
              Visual<span className="text-brand-purple">Vortex</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-white text-black px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-brand-purple hover:text-white transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2">
              Start Project
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden glass-dark border-t border-white/5 overflow-hidden"
      >
        <div className="flex flex-col gap-4 p-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-white/70"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button className="bg-brand-purple text-white px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2 mt-4">
            Start Project
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </header>
  );
}
