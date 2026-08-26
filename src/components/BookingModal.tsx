import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, MessageSquare, Phone } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    service: '',
    instructions: '',
    stylist: 'Any Available Senior Stylist'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppSubmit = () => {
    // Validate required fields
    if (!formData.name || !formData.phone || !formData.date || !formData.time || !formData.service) {
      alert('Please fill all mandatory fields (*)');
      return;
    }

    const message = `*New Appointment Request* 🗓️

*Location:* Sakchi Branch (Flagship)
*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Date:* ${formData.date}
*Time:* ${formData.time}
*Service:* ${formData.service}
*Stylist Pref:* ${formData.stylist}
*Special Instructions:* ${formData.instructions || 'None'}

Please confirm my booking.`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/918789117870?text=${encodedMessage}`, '_blank');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-6xl bg-[#0a0a0a] rounded-3xl border-2 border-[#C5A000] shadow-[0_0_50px_rgba(197,160,0,0.2)] overflow-hidden max-h-[90vh] flex flex-col"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-[#C5A000] text-white hover:text-black rounded-full transition-colors"
          >
            <X size={24} />
          </button>

          <div className="w-full h-full overflow-y-auto custom-scrollbar">
            <div className="flex flex-col md:flex-row min-h-full w-full">
              {/* Left Column */}
              <div className="w-full md:w-[45%] p-8 md:p-12 border-b md:border-b-0 md:border-r border-[#C5A000]/20 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C5A000] text-black text-xs font-bold tracking-widest uppercase mb-8 shadow-[0_0_15px_rgba(197,160,0,0.4)]">
                <Clock size={14} />
                Online Slot & Stylist Booking
              </div>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-6 leading-tight whitespace-nowrap">
                Book Your <span className="text-[#C5A000] ps-drop-shadow">Salon Slot</span>
              </h2>
              
              <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-10">
                Step into a luxury realm of hair artistry & makeover perfection. Select your branch, service, date & time for instant WhatsApp confirmation.
              </p>

              <div className="mb-8">
                <h3 className="text-white text-xs font-bold tracking-widest uppercase mb-4">Our Location:</h3>
                <div className="p-4 rounded-xl text-left border-2 border-[#8B0000] bg-[#8B0000]/10">
                  <div className="text-[10px] uppercase font-bold text-gray-500 mb-1">Flagship Branch</div>
                  <div className="text-white font-serif text-lg mb-1">Sakchi Branch</div>
                  <div className="text-gray-500 text-xs">1st Floor, Naidu Tower, 36, Delhi Darbar Road, SNP Area, Ambagan, Sakchi, Jamshedpur</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl border border-[#C5A000]/30 bg-[#C5A000]/5">
                <MessageSquare className="text-[#C5A000] shrink-0" />
                <p className="text-sm text-gray-300">Direct WhatsApp confirmation with full appointment breakdown</p>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl border border-[#C5A000]/30 bg-[#C5A000]/5">
                <Phone className="text-[#C5A000] shrink-0" />
                <p className="text-sm text-gray-300">Need urgent booking? Call <span className="font-sans text-[#C5A000] text-lg font-bold tracking-widest block mt-1">+91 87891 17870</span></p>
              </div>
            </div>
          </div>

          {/* Right Column (Form) */}
          <div className="w-full md:w-[55%] p-8 md:p-12 bg-[#121212]">
            <div className="space-y-6">
              
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Location</label>
                <input 
                  type="text" 
                  readOnly 
                  value="📍 Sakchi Branch (Flagship • Jamshedpur)" 
                  className="w-full bg-[#1A1A1A] border border-[#C5A000]/30 rounded-lg p-4 text-white font-serif outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Full Name *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Enter your name" className="w-full bg-transparent border border-[#C5A000]/50 focus:border-[#C5A000] rounded-lg p-3 text-white outline-none transition-colors placeholder:text-gray-600" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Phone / Mobile No. *</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+91 XXXXX XXXXX" className="w-full bg-transparent border border-[#C5A000]/50 focus:border-[#C5A000] rounded-lg p-3 text-white outline-none transition-colors placeholder:text-gray-600" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Appointment Date *</label>
                  <input type="date" name="date" value={formData.date} onChange={handleInputChange} className="w-full bg-transparent border border-[#C5A000]/50 focus:border-[#C5A000] rounded-lg p-3 text-white outline-none transition-colors custom-date-input" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Preferred Time Slot *</label>
                  <input type="time" name="time" value={formData.time} onChange={handleInputChange} className="w-full bg-transparent border border-[#C5A000]/50 focus:border-[#C5A000] rounded-lg p-3 text-white outline-none transition-colors custom-time-input" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Select Service *</label>
                <select name="service" value={formData.service} onChange={handleInputChange} className="w-full bg-[#1A1A1A] border border-[#C5A000]/50 focus:border-[#C5A000] rounded-lg p-3 text-white outline-none transition-colors appearance-none">
                  <option value="" disabled>Select a service...</option>
                  <option value="HD Bridal Makeup & Makeover Package">HD Bridal Makeup & Makeover Package</option>
                  <option value="Nanoplastia Treatment (Organic Hair Smoothing)">Nanoplastia Treatment (Organic Hair Smoothing)</option>
                  <option value="Keratin Smoothing & Hair Shine">Keratin Smoothing & Hair Shine</option>
                  <option value="Botoplex / Hair Botox Treatment">Botoplex / Hair Botox Treatment</option>
                  <option value="Hair Perming & Straightening">Hair Perming & Straightening</option>
                  <option value="Precision Haircut, Blowdry & Styling">Precision Haircut, Blowdry & Styling</option>
                  <option value="Nourishing Hair Spa & Scalp Therapy">Nourishing Hair Spa & Scalp Therapy</option>
                  <option value="Premium Manicure & Nail Extensions">Premium Manicure & Nail Extensions</option>
                  <option value="Full Body Waxing & Hair Removal">Full Body Waxing & Hair Removal</option>
                  <option value="Skin Care & Facial Glow Spa">Skin Care & Facial Glow Spa</option>
                  <option value="Party Makeup & Pre-Bridal Care">Party Makeup & Pre-Bridal Care</option>
                  <option value="Others (Custom Service Request)">Others (अन्य सर्विस - Custom Service Request)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Special Instructions / Description (Optional)</label>
                <textarea 
                  name="instructions" 
                  value={formData.instructions} 
                  onChange={handleInputChange} 
                  placeholder="Kisi bhi vishesh instruction ya query ke liye yahan likhein..." 
                  rows={3}
                  className="w-full bg-transparent border border-[#C5A000]/50 focus:border-[#C5A000] rounded-lg p-3 text-white outline-none transition-colors placeholder:text-gray-600 resize-none"
                ></textarea>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Stylist Preference</label>
                <select name="stylist" value={formData.stylist} onChange={handleInputChange} className="w-full bg-[#1A1A1A] border border-[#C5A000]/50 focus:border-[#C5A000] rounded-lg p-3 text-white outline-none transition-colors appearance-none">
                  <option value="Any Available Senior Stylist">Any Available Senior Stylist</option>
                  <option value="Master Stylist">Master Stylist</option>
                  <option value="Specific Stylist (Mention in Instructions)">Specific Stylist (Mention in Instructions)</option>
                </select>
              </div>

              <button 
                onClick={handleWhatsAppSubmit}
                className="w-full bg-[#C5A000] hover:bg-[#D5B67A] text-[#8B0000] font-bold py-4 rounded-lg flex items-center justify-center gap-3 transition-colors uppercase tracking-widest text-sm mt-4 shadow-[0_0_20px_rgba(197,160,0,0.3)]"
              >
                <MessageSquare size={18} />
                Confirm Reservation on WhatsApp
              </button>

            </div>
          </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
