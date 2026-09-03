import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 h-[105px] md:h-[100px] border-b border-parchment/20 flex items-center justify-between px-6 md:px-12 bg-black overflow-hidden"
    >
      <div className="flex items-center h-full"> 
        <img src="https://i.ibb.co/w2C56wb/logo.jpg" alt="Shibu Salon Logo" className="h-16 md:h-20 w-auto object-contain mix-blend-lighten scale-[2] sm:scale-[2.5] md:scale-[3] origin-left translate-y-5 sm:translate-y-6 md:translate-y-6 -translate-x-4 sm:-translate-x-6 md:-translate-x-10" />
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-10 text-[12px] uppercase tracking-[0.2em] font-serif">
        <a href="#services" className="text-[#d8b042] font-bold ps-drop-shadow hover:text-white transition-colors">Services</a>
        <a href="#about" className="text-[#d8b042] font-bold ps-drop-shadow hover:text-white transition-colors">About Us</a>
        <a href="#academy" className="text-[#d8b042] font-bold ps-drop-shadow hover:text-white transition-colors">Academy</a>
        <a href="#gallery" className="text-[#d8b042] font-bold ps-drop-shadow hover:text-white transition-colors">Gallery</a>
        <a href="#contact" className="text-[#d8b042] font-bold ps-drop-shadow hover:text-white transition-colors">Contact</a>
        <button 
          onClick={() => {
            setIsOpen(false);
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="bg-[#C5A000] text-[#8B0000] px-4 py-1.5 text-[10px] uppercase tracking-[0.1em] rounded-sm font-bold hover:bg-white transition-colors ml-4 shadow-[0_0_10px_rgba(197,160,0,0.3)] hover:shadow-[0_0_15px_rgba(255,255,255,0.5)]"
        >
          BOOK NOW
        </button>
      </div>

      {/* Mobile Hamburger Icon */}
      <button 
        className="md:hidden text-[#d8b042] z-[60] relative p-2"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>
    </motion.nav>

    {/* Mobile Menu Overlay */}
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="fixed top-[105px] md:top-[100px] left-0 w-full bg-[#0a0a0a] shadow-[0_20px_40px_rgba(0,0,0,0.9)] border-b-2 border-[#C5A000] p-6 flex flex-col gap-6 md:hidden z-[49] font-serif"
        >
          <a href="#services" onClick={() => setIsOpen(false)} className="text-white font-bold text-base uppercase tracking-[0.2em] hover:text-[#C5A000] transition-colors">Services</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="text-white font-bold text-base uppercase tracking-[0.2em] hover:text-[#C5A000] transition-colors">About Us</a>
          <a href="#academy" onClick={() => setIsOpen(false)} className="text-white font-bold text-base uppercase tracking-[0.2em] hover:text-[#C5A000] transition-colors">Academy</a>
          <a href="#gallery" onClick={() => setIsOpen(false)} className="text-white font-bold text-base uppercase tracking-[0.2em] hover:text-[#C5A000] transition-colors">Gallery</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="text-white font-bold text-base uppercase tracking-[0.2em] hover:text-[#C5A000] transition-colors">Contact</a>
          <button 
            onClick={() => {
              setIsOpen(false);
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-[#C5A000] text-black px-4 py-3 mt-4 rounded-sm text-[13px] font-bold uppercase tracking-[0.1em] hover:bg-white transition-colors shadow-[0_0_15px_rgba(197,160,0,0.4)] text-center w-full"
          >
            BOOK NOW
          </button>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
