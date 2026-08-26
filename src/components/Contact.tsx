import AnimatedTagline from "./AnimatedTagline";
import { useState } from "react";
import { MapPin, Phone, Clock, CalendarCheck } from "lucide-react";
import BookingModal from "./BookingModal";

export default function Contact() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <section className="py-24 px-6 bg-charcoal font-serif relative" id="contact">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 md:gap-8 justify-between">
        
        {/* Left Column - Info */}
        <div className="md:w-1/2">
          <div className="mb-6">
             <AnimatedTagline text="Visit Us" />
           </div>
          <h2 className="text-4xl text-white mb-10 font-bold">Get in <span className="italic font-normal">Touch</span></h2>
          
          <div className="space-y-8">
            <div className="flex items-start gap-6 border-b border-parchment/30 pb-6">
              <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#C5A000] font-bold mb-2">Location</h3>
                <p className="text-white font-sans font-medium text-[15px] leading-relaxed">
                  1st Floor, Naidu Tower, 36<br/>
                  Delhi Darbar Road, SNP Area, Ambagan<br/>
                  Sakchi, Jamshedpur, Jharkhand 831001
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-6 border-b border-parchment/30 pb-6">
              <Phone className="w-5 h-5 text-gold flex-shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#C5A000] font-bold mb-2">Contact</h3>
                <p className="text-white font-sans font-bold tracking-widest text-[16px] leading-relaxed">
                  08789117870
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-6">
              <Clock className="w-5 h-5 text-gold flex-shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#C5A000] font-bold mb-2">Hours</h3>
                <p className="text-white font-sans font-medium text-[15px] leading-relaxed">
                  Mon — Sun: 10:00 AM – 8:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Column - CTA Block */}
        <div className="md:w-1/2 border-[6px] border-[#C5A000] p-2 md:p-3">
           <div className="w-full h-full bg-ash p-10 md:p-14 flex flex-col justify-center items-center text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A000]/10 rounded-full blur-3xl" />
             <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#C5A000]/10 rounded-full blur-3xl" />
             
             <CalendarCheck className="w-12 h-12 text-[#C5A000] mb-6 drop-shadow-[0_0_5px_rgba(197,160,0,0.5)]" strokeWidth={2} />
             <h3 className="text-3xl text-white mb-4 font-bold">Reserve Your <span className="italic text-[#C5A000] font-normal ps-drop-shadow">Slot</span></h3>
             <p className="text-white text-[15px] font-medium mb-10 max-w-sm leading-relaxed">
               Secure your appointment instantly. Select your preferred branch, service, and time slot for a seamless luxury experience.
             </p>
             
             <button 
               onClick={() => setIsBookingModalOpen(true)}
               className="inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-[#C5A000] hover:bg-white text-[#8B0000] px-10 py-5 font-bold uppercase tracking-[0.2em] text-[12px] transition-all duration-300 shadow-[0_0_20px_rgba(197,160,0,0.3)] hover:shadow-[0_0_30px_rgba(197,160,0,0.6)]"
             >
               Book Appointment
             </button>
           </div>
        </div>

      </div>

      {/* Booking Modal */}
      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
      />

    </section>
  );
}
