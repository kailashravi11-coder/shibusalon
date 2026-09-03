import AnimatedTagline from "./AnimatedTagline";
import { motion } from "motion/react";
import TiltWrapper from "./TiltWrapper";

const galleryImages = [
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800",
  "/bridal 1.jpg",
  "/1.jpg",
  "/2.jpg",
  "/3.jpg",
];

export default function Gallery() {
  return (
    <section className="relative py-24 px-6 font-serif overflow-hidden" id="gallery">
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
             <AnimatedTagline text="Our Work" />
           </div>
          <h2 className="text-4xl md:text-5xl text-black mb-4 font-bold drop-shadow-sm">Beauty <span className="italic font-normal">Gallery</span></h2>
          <p className="text-[#600000] font-sans font-bold max-w-xl mx-auto text-[15px] leading-relaxed drop-shadow-sm">
            A glimpse into our luxurious makeovers, precision styling, and the art of beauty.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryImages.map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.5, rotateY: 60, z: -100 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0, z: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, type: "spring", bounce: 0.4 }}
              className="perspective-1000"
            >
              <TiltWrapper maxRotation={20} scale={1.05} className="group relative h-64 md:h-80 overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.3)] preserve-3d border-[6px] border-[#C5A000]">
                <img 
                  src={img} 
                  alt={`Gallery image ${idx + 1}`}
                  style={{ transform: "translateZ(30px)" }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#C5A000]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ transform: "translateZ(40px)" }}></div>
              </TiltWrapper>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
