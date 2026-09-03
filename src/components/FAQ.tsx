import AnimatedTagline from "./AnimatedTagline";
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "How far in advance should I book my bridal makeup?",
    answer: "We recommend booking at least 3 to 6 months in advance, especially during the peak wedding season in Jamshedpur, to ensure your preferred dates and top artists are secured."
  },
  {
    question: "Do you offer trial sessions for bridal makeup?",
    answer: "Yes, we offer paid trial sessions for brides-to-be. This allows us to consult on your look, understand your skin type, and ensure you are completely satisfied before the big day."
  },
  {
    question: "What courses do you offer at Shibu Academy?",
    answer: "We offer a range of professional certification courses, including Advanced Hair Styling, Bridal & Editorial Makeup Artistry, and Nail Technology. Our courses are designed for both beginners and experienced professionals."
  },
  {
    question: "Are your academy certificates recognized in the industry?",
    answer: "Absolutely! Our academy provides industry-recognized certifications that will help you kickstart your career in top salons across India or as a freelance artist."
  },
  {
    question: "What brands of products do you use for skin and hair?",
    answer: "We use only premium, globally recognized brands such as L'Oréal Professionnel, MAC, Huda Beauty, Olaplex, and Bobbi Brown to ensure the highest quality results without compromising your skin and hair health."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative py-24 px-6 bg-[#0A0A0A] border-b border-parchment/10 font-serif overflow-hidden" id="faq">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <div className="sticky top-0 w-full h-screen">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover opacity-100 contrast-125"
          >
            <source src="/academy-video.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="mb-6">
            <AnimatedTagline text="Questions" />
          </div>
          <h2 className="text-4xl md:text-5xl text-white mb-4 font-bold">Frequently Asked <span className="italic font-normal">Questions</span></h2>
          <p className="text-white font-sans text-[15px] font-medium max-w-xl mx-auto">
            Find answers to common questions about our salon services, academy courses, and booking policies.
          </p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="border-2 border-[#C5A000] bg-black/40 backdrop-blur-sm overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(idx)}
                className="group w-full px-6 py-5 flex items-center justify-between text-left hover:bg-[#C5A000] transition-colors duration-300"
              >
                <h3 className="text-lg md:text-xl text-white group-hover:text-black font-serif font-bold">{faq.question}</h3>
                <motion.div
                  animate={{ rotate: openIndex === idx ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 ml-4 text-[#C5A000] group-hover:text-black"
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 pt-2 text-white font-sans text-[15px] font-medium leading-relaxed border-t border-[#C5A000]/30 mx-6">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
