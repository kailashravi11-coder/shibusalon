import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { useEffect } from "react";

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "terms" | "privacy";
}

export default function LegalModal({ isOpen, onClose, type }: LegalModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const title = type === "terms" ? "Terms of Service" : "Privacy Policy";

  const termsContent = (
    <div className="space-y-6 text-white/80 font-sans text-sm leading-relaxed">
      <p>
        Welcome to Shibu Salon & Academy. By booking an appointment, enrolling in our academy, or using our services, you agree to comply with and be bound by the following terms and conditions.
      </p>
      
      <h3 className="text-white font-bold text-base border-b border-[#C5A000]/30 pb-2 mt-8">Booking & Appointments</h3>
      <p>
        All appointments are subject to availability. We request that you arrive at least 10 minutes prior to your scheduled time. Late arrivals may result in a shortened service time to ensure the next client is not delayed.
      </p>
      <p>
        A non-refundable deposit may be required for certain premium services (such as bridal makeup or intensive chemical treatments) to secure your booking.
      </p>

      <h3 className="text-white font-bold text-base border-b border-[#C5A000]/30 pb-2 mt-8">Cancellations & Rescheduling</h3>
      <p>
        We kindly request a minimum of 24 hours' notice for any cancellations or rescheduling. Failure to provide adequate notice or "no-shows" may result in a cancellation fee or forfeiture of your deposit.
      </p>

      <h3 className="text-white font-bold text-base border-b border-[#C5A000]/30 pb-2 mt-8">Academy Enrollments</h3>
      <p>
        Enrollment in Shibu Academy requires a registration fee. Course fees are non-refundable once the batch commences. We reserve the right to modify the curriculum to ensure it meets the latest industry standards.
      </p>

      <h3 className="text-white font-bold text-base border-b border-[#C5A000]/30 pb-2 mt-8">Liability</h3>
      <p>
        While we use premium quality products and highly trained professionals, we are not liable for any allergic reactions or damages resulting from undisclosed medical conditions or previous chemical treatments. Please disclose all relevant information during your consultation.
      </p>
    </div>
  );

  const privacyContent = (
    <div className="space-y-6 text-white/80 font-sans text-sm leading-relaxed">
      <p>
        At Shibu Salon & Academy, we take your privacy seriously. This policy outlines how we collect, use, and protect your personal information.
      </p>
      
      <h3 className="text-white font-bold text-base border-b border-[#C5A000]/30 pb-2 mt-8">Information We Collect</h3>
      <p>
        We may collect personal information such as your name, contact details (phone number, email address), service history, and physical traits (hair/skin type) when you book an appointment, consult with us, or enroll in our academy.
      </p>

      <h3 className="text-white font-bold text-base border-b border-[#C5A000]/30 pb-2 mt-8">How We Use Your Information</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li>To schedule and manage your appointments.</li>
        <li>To personalize your salon experience and recommend suitable treatments.</li>
        <li>To communicate with you regarding bookings, promotions, and updates.</li>
        <li>To maintain internal records and manage academy enrollments.</li>
      </ul>

      <h3 className="text-white font-bold text-base border-b border-[#C5A000]/30 pb-2 mt-8">Data Protection & Sharing</h3>
      <p>
        Your personal data is stored securely. We do not sell, trade, or rent your personal information to third parties. We may only share information with trusted service providers who assist us in operating our business, provided they agree to keep the information confidential.
      </p>

      <h3 className="text-white font-bold text-base border-b border-[#C5A000]/30 pb-2 mt-8">Photography & Social Media</h3>
      <p>
        We frequently take before-and-after photographs of our work. We will always seek your verbal or written consent before posting any identifiable images of you on our social media channels or marketing materials.
      </p>
    </div>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          
          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="relative w-full max-w-3xl bg-[#0A0A0A] border-[4px] border-[#C5A000] shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden max-h-full flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black sticky top-0 z-10">
              <h2 className="text-2xl md:text-3xl text-white font-bold font-serif">{title}</h2>
              <button 
                onClick={onClose}
                className="p-2 text-white/50 hover:text-[#C5A000] transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            {/* Scrollable Content Body */}
            <div className="p-6 md:p-8 overflow-y-auto" style={{ maxHeight: "calc(100vh - 120px)" }}>
              {type === "terms" ? termsContent : privacyContent}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
