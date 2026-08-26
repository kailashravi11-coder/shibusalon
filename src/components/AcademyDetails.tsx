import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Trophy, Handshake, Award, ArrowLeft } from "lucide-react";

interface AcademyDetailsProps {
  onBack: () => void;
}

export default function AcademyDetails({ onBack }: AcademyDetailsProps) {
  const [activeModule, setActiveModule] = useState<number | null>(0);

  const modules = [
    {
      title: "Module 1: Fundamentals of Hairdressing & Trichology",
      desc: "Deep dive into hair anatomy, scalp conditions, and the basic science of hair care to build a strong foundation."
    },
    {
      title: "Module 2: Advanced Hair Cutting & Styling Techniques",
      desc: "Learn precision cutting, layering, texturizing, and contemporary styling for all hair types and face shapes."
    },
    {
      title: "Module 3: Advanced Color Correction & Highlights",
      desc: "Master the color wheel, balayage, ombre, foil highlights, and complex color correction scenarios."
    },
    {
      title: "Module 4: Chemical Treatments (Smoothening, Keratin, Perming)",
      desc: "Professional techniques for altering hair structure safely, including rebonding, keratin treatments, and modern perms."
    }
  ];

  const usps = [
    {
      icon: <Trophy size={40} strokeWidth={1} />,
      title: "100% Practical Training",
      text: "Gain real-world experience working on live models under expert supervision."
    },
    {
      icon: <Handshake size={40} strokeWidth={1} />,
      title: "Placement Assistance",
      text: "Guidance for internships and job opportunities in top salons across the country."
    },
    {
      icon: <Award size={40} strokeWidth={1} />,
      title: "Certified Courses",
      text: "Industry-recognized certification upon completion to boost your professional profile."
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="bg-black min-h-screen pb-24 relative"
    >
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="fixed top-0 left-0 w-full h-full object-cover opacity-30 mix-blend-luminosity"
        >
          <source src="/academy-video.mp4" type="video/mp4" />
        </video>
        <div className="fixed inset-0 bg-black/70" />
      </div>

      <div className="relative z-10">
        {/* Back Navigation */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[#C5A000] hover:text-white transition-colors font-serif uppercase tracking-widest text-sm"
        >
          <ArrowLeft size={16} />
          Back to Home
        </button>
      </div>

      {/* Hero Banner */}
      <section className="relative w-full h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden mb-20">
        <div className="absolute inset-0">
           <img 
             src="https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
             alt="Academy Students"
             className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl text-[#C5A000] font-serif mb-6 leading-tight ps-drop-shadow"
          >
            Comprehensive Courses<br/>Designed for Your Success
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-parchment text-lg md:text-xl font-light italic"
          >
            Detailed Curriculum & Fee Structure
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Detailed Course Modules (Accordion) */}
          <div className="w-full lg:w-2/3">
            <h2 className="text-3xl text-white font-serif mb-8 border-b border-[#C5A000]/30 pb-4">
              Advanced Hair Mastery Program
            </h2>
            
            <div className="space-y-4">
              {modules.map((mod, idx) => (
                <div 
                  key={idx} 
                  className="border border-[#C5A000] bg-black/40 backdrop-blur-sm overflow-hidden"
                >
                  <button 
                    onClick={() => setActiveModule(activeModule === idx ? null : idx)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-[#C5A000]/10 transition-colors"
                  >
                    <span className="text-lg text-white font-serif">{mod.title}</span>
                    <ChevronDown 
                      className={`text-[#C5A000] transition-transform duration-300 ${activeModule === idx ? 'rotate-180' : ''}`} 
                    />
                  </button>
                  
                  <AnimatePresence>
                    {activeModule === idx && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="p-6 pt-0 text-parchment/70 font-light leading-relaxed border-t border-[#C5A000]/20 mt-2">
                          <p className="pt-4">{mod.desc}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Placeholder for other courses */}
            <div className="mt-12 opacity-50">
              <h2 className="text-2xl text-white font-serif mb-6 border-b border-[#C5A000]/30 pb-4">
                Professional Makeup Artistry (Coming Soon)
              </h2>
              <div className="border border-[#C5A000]/50 p-6 text-center">
                <p className="text-parchment/60 font-light italic">Curriculum details being updated.</p>
              </div>
            </div>
          </div>

          {/* Why Shibu Academy (USPs) */}
          <div className="w-full lg:w-1/3">
            <h3 className="text-2xl text-[#C5A000] font-serif mb-8 ps-drop-shadow">Why Shibu Academy?</h3>
            <div className="flex flex-col gap-6">
              {usps.map((usp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                  className="bg-black/40 border border-obsidian hover:border-[#C5A000]/50 p-8 flex flex-col items-center text-center transition-colors duration-300"
                >
                  <div className="text-[#C5A000] mb-6">
                    {usp.icon}
                  </div>
                  <h4 className="text-xl text-white font-serif mb-3">{usp.title}</h4>
                  <p className="text-parchment/70 font-light text-sm">{usp.text}</p>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-12 p-8 border border-[#C5A000] bg-[#C5A000]/5 text-center">
               <h4 className="text-lg text-white font-serif mb-4">Enrollment Open</h4>
               <p className="text-parchment/80 font-light mb-6 text-sm">Next batch starts next month. Limited seats available.</p>
               <a 
                 href="https://wa.me/918789117870?text=I%20want%20more%20details%20about%20your%20courses" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="block w-full py-4 bg-[#C5A000] text-[#8B0000] font-bold font-serif uppercase tracking-widest text-sm hover:bg-white transition-colors duration-300"
               >
                 Apply Now
               </a>
            </div>
          </div>
        </div>

        {/* Life at Academy Extra Sections */}
        <div className="mt-24 space-y-24 border-t border-[#C5A000]/20 pt-24">
          
          {/* Practical Training */}
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/2"
            >
              <div className="relative w-full drop-shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
                <img 
                  src="/practical training.png" 
                  alt="Practical Training" 
                  className="w-full h-auto border-[6px] border-[#C5A000]" 
                />
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/2 text-left"
            >
              <h3 className="text-3xl text-[#C5A000] font-serif mb-4 ps-drop-shadow">Hands-On Practical Training</h3>
              <p className="text-parchment/90 font-serif leading-relaxed text-xl tracking-wide">
                At Shibu Academy, theory meets practice. Our students gain invaluable real-world experience by working on live models in a professional salon environment. This immersive approach ensures you graduate salon-ready, highly confident, and equipped with the latest industry techniques.
              </p>
            </motion.div>
          </div>

          {/* Student Success & Certification */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/2"
            >
              <div className="relative w-full drop-shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
                <img 
                  src="/student sucess.png" 
                  alt="Student Success & Certification" 
                  className="w-full h-auto border-[6px] border-[#C5A000]" 
                />
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/2 text-left"
            >
              <h3 className="text-3xl text-[#C5A000] font-serif mb-4 ps-drop-shadow">Industry Recognized Certification</h3>
              <p className="text-parchment/90 font-serif leading-relaxed text-xl tracking-wide">
                Your success is our ultimate priority. Upon completing our rigorous programs, you receive a prestigious certification that carries weight across the beauty and wellness industry. This credential opens doors to top-tier salon placements, freelance opportunities, and a thriving career.
              </p>
            </motion.div>
          </div>

        </div>

      </div>
      </div>
    </motion.div>
  );
}
