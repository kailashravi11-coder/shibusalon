import { useState } from "react";
import LegalModal from "./LegalModal";

export default function Footer() {
  const [modalType, setModalType] = useState<"terms" | "privacy" | null>(null);

  return (
    <footer className="bg-[#0F0F0F] border-t border-white/10 font-serif text-white">
      <div className="h-auto md:h-24 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
        <div className="flex flex-col items-center justify-center text-center px-12 py-6 md:py-0">
          <span className="text-[9px] font-sans font-semibold uppercase tracking-[0.2em] text-[#C5A000] mb-1">Location</span>
          <p className="text-[12px] font-sans font-bold">36, Delhi Darbar Road, Sakchi, Jamshedpur</p>
        </div>
        <div className="flex flex-col items-center justify-center text-center px-12 py-6 md:py-0">
          <span className="text-[9px] font-sans font-semibold uppercase tracking-[0.2em] text-[#C5A000] mb-1">Hours</span>
          <p className="text-[12px] font-sans font-bold">Mon — Sun: 10:00 am – 8:00 pm</p>
        </div>
        <div className="flex flex-col items-center justify-center text-center px-12 py-6 md:py-0">
          <span className="text-[9px] font-sans font-semibold uppercase tracking-[0.2em] text-[#C5A000] mb-1">Join Our Academy</span>
          <p className="text-[12px] font-sans font-bold">Professional Beauty & Grooming Courses</p>
        </div>
      </div>
      
      {/* Bottom Bar: Copyright & Legal */}
      <div className="border-t border-white/10 py-4 grid grid-cols-1 md:grid-cols-3 gap-y-4 md:gap-y-0 text-[11px] font-sans font-medium text-white/50">
        <div className="flex items-center justify-center px-6">
          <p className="text-center">&copy; {new Date().getFullYear()} Shibu Salon & Academy. All rights reserved.</p>
        </div>
        
        <div className="flex items-center justify-center px-6">
          <p className="text-center">
            Designed by <span className="text-[#C5A000]">SHYAM CREATIVE LABS</span> (Kailashh Prasaad)
          </p>
        </div>

        <div className="flex items-center justify-center gap-6 px-6">
          <button 
            onClick={() => setModalType("terms")}
            className="hover:text-[#C5A000] transition-colors"
          >
            Terms of Service
          </button>
          <button 
            onClick={() => setModalType("privacy")}
            className="hover:text-[#C5A000] transition-colors"
          >
            Privacy Policy
          </button>
        </div>
      </div>

      <LegalModal 
        isOpen={modalType !== null} 
        onClose={() => setModalType(null)} 
        type={modalType || "terms"} 
      />
    </footer>
  );
}
