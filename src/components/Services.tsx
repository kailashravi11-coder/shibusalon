import AnimatedTagline from "./AnimatedTagline";
import { motion } from "motion/react";
import TiltWrapper from "./TiltWrapper";

const services = [
  {
    title: "Precision Haircuts",
    desc: "Expert styling for both men and women, tailored to your unique features and lifestyle.",
    image: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Color & Highlights",
    desc: "From subtle balayage to complete color transformations using premium products.",
    image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Luxury Treatments",
    desc: "Restorative hair spas, keratin, and deep conditioning for ultimate hair health.",
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Beauty Academy",
    desc: "Professional courses and hands-on training to jumpstart your career in the beauty industry.",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Services() {
  return (
    <section className="relative py-24 px-6 font-serif overflow-hidden" id="services">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover contrast-125"
        >
          <source src="/gallery-video.mp4" type="video/mp4" />
        </video>
        {/* Light Overlay */}
        <div className="absolute inset-0 bg-[#F9F8F6]/85 backdrop-blur-[2px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="mb-6"> 
            <AnimatedTagline text="Offerings" /> 
          </div>
          <h2 className="text-4xl md:text-5xl text-black mb-4 font-bold drop-shadow-sm">Our <span className="italic font-normal">Services</span></h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((svc, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 50, rotateX: -20, rotateY: 10, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, type: "spring", bounce: 0.4 }}
              className="group cursor-pointer flex flex-col perspective-1000"
            >
              <TiltWrapper maxRotation={15} scale={1.02} className="h-full flex flex-col preserve-3d">
                <div className="relative h-[160px] md:h-[400px] mb-2 md:mb-6 overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.4)] border-[2px] md:border-[6px] border-[#C5A000]" style={{ transform: "translateZ(30px)" }}>
                  <img 
                    src={svc.image} 
                    alt={svc.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <div className="px-4 text-center md:px-0 md:text-left flex flex-col items-center md:items-start" style={{ transform: "translateZ(50px)" }}>
                  <h3 className="text-[15px] md:text-xl text-[#C5A000] mb-1 md:mb-2 tracking-wide font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">{svc.title}</h3>
                  <p className="text-[#600000] font-sans font-bold text-[11px] md:text-[15px] leading-snug md:leading-relaxed max-w-[260px] md:max-w-none">{svc.desc}</p>
                </div>
              </TiltWrapper>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
