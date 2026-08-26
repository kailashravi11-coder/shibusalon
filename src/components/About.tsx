import AnimatedTagline from "./AnimatedTagline";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import TiltWrapper from "./TiltWrapper";

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const imgRotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);
  return (
    <section ref={containerRef} className="relative bg-obsidian border-b border-parchment/10 overflow-hidden font-serif" id="about">
      <div className="flex flex-col md:flex-row w-full min-h-screen">
        {/* Left Side: Video + Image */}
        <div className="w-full md:w-1/2 relative min-h-[50vh] md:min-h-screen border-r border-parchment/10 overflow-hidden">
          {/* Background Video */}
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover opacity-70 contrast-125 z-0"
          >
            <source src="/about-video.mp4" type="video/mp4" />
          </video>
          
          {/* Image Overlay */}
          <div className="absolute inset-0 p-4 md:p-6 lg:p-8 flex items-center justify-center z-10 pointer-events-none perspective-1000">
            <motion.div 
              style={{ y: imgY, rotateZ: imgRotate }}
              initial={{ opacity: 0, scale: 0.8, rotateX: 30 }}
              whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, type: "spring", bounce: 0.4 }}
              className="relative w-full max-w-[320px] sm:max-w-[400px] md:max-w-md lg:max-w-lg aspect-[3/4] pointer-events-auto group md:ml-auto md:mr-10 lg:mr-16 drop-shadow-[0_30px_60px_rgba(0,0,0,0.8)] preserve-3d"
            >
              <TiltWrapper maxRotation={15} scale={1.05} className="w-full h-full preserve-3d">
                <img 
                  src="/about-image.png.png" 
                  alt="About Shibu Salon" 
                  style={{ transform: "translateZ(50px)" }}
                  className="w-full h-full object-cover object-[20%_50%] border-[6px] border-[#d8b042] transition-transform duration-1000"
                />
              </TiltWrapper>
            </motion.div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-obsidian via-obsidian/40 to-transparent z-20 md:hidden pointer-events-none"></div>
        </div>

        {/* Right Side: Content */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-24 relative z-20 bg-black overflow-hidden">
          {/* Background Video for Right Side */}
          <div className="absolute inset-0 w-full h-full pointer-events-none z-0 perspective-1000">
            <motion.video 
              style={{ scale: useTransform(scrollYProgress, [0, 1], [1, 1.2]) }}
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover opacity-40 mix-blend-luminosity origin-center"
            >
              <source src="/academy-video.mp4" type="video/mp4" />
            </motion.video>
            <div className="absolute inset-0 bg-black/70" />
          </div>

           <motion.div
            initial={{ opacity: 0, x: 50, rotateY: -30, z: -100 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0, z: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, type: "spring", bounce: 0.3 }}
            className="max-w-xl relative z-10 preserve-3d"
          >
            <div className="mb-6 flex items-start">
              <AnimatedTagline text="About Us" /> 
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-white mb-8 font-bold leading-tight">
              A Legacy of <br />
              <span className="italic font-normal text-[#d8b042] ps-drop-shadow">Elegance</span> & Mastery
            </h2>
            
            <div className="space-y-6 text-white font-medium text-[15px] leading-relaxed">
              <p>
                Established as the premier salon and beauty destination in Jamshedpur, Shibu Salon & Academy is where artistry meets precision. We believe that grooming is not just a routine, but a transformative experience that elevates your confidence and personal style.
              </p>
              <p>
                Our expert stylists and educators bring decades of collective experience, offering bespoke hair treatments, bridal transformations, and cutting-edge styling for both men and women. 
              </p>
              <p>
                Beyond our salon services, the <strong className="text-white font-bold">Shibu Academy</strong> is a center of excellence, nurturing the next generation of beauty professionals with world-class techniques, passion, and an uncompromising standard of perfection.
              </p>
            </div>
            
            <div className="mt-12 pt-12 border-t border-parchment/30 grid grid-cols-3 gap-4 text-center md:text-left">
              <div>
                <h4 className="text-[#d8b042] text-3xl md:text-4xl font-bold mb-2">10+</h4>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">Years of<br/>Excellence</span>
              </div>
              <div>
                <h4 className="text-[#d8b042] text-3xl md:text-4xl font-bold mb-2">5k+</h4>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">Happy<br/>Clients</span>
              </div>
              <div>
                <h4 className="text-[#d8b042] text-3xl md:text-4xl font-bold mb-2">100+</h4>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">Academy<br/>Students</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
