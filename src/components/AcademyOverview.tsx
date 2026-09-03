import { motion } from "motion/react";
import { Scissors, Palette, Sparkles } from "lucide-react";
import TiltWrapper from "./TiltWrapper";

interface AcademyOverviewProps {
  onLearnMore: () => void;
}

export default function AcademyOverview({ onLearnMore }: AcademyOverviewProps) {
  const courses = [
    {
      icon: <Scissors size={24} strokeWidth={1.5} />,
      image: "/advanced hair styling.jpg",
      title: "Advanced Hair Styling & Cutting",
      desc: "Basic to pro cuts, coloring, and chemical treatments."
    },
    {
      icon: <Palette size={24} strokeWidth={1.5} />,
      image: "/professional makeup.jpg",
      title: "Professional Makeup Artistry",
      desc: "Bridal, editorial, and party makeup techniques."
    },
    {
      icon: <Sparkles size={24} strokeWidth={1.5} />,
      image: "/nail technology.jpg",
      title: "Nail Technology & Extensions",
      desc: "Gel, acrylic, and modern nail art."
    }
  ];

  return (
    <section id="academy" className="py-24 bg-black relative overflow-hidden">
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

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header / Intro */}
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-20 perspective-1000">
          <motion.div 
            initial={{ opacity: 0, x: -50, rotateY: 30, z: -100 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0, z: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, type: "spring", bounce: 0.3 }}
            className="w-full lg:w-1/2 relative preserve-3d"
          >
            <TiltWrapper maxRotation={10} scale={1.03} className="relative w-full aspect-[4/3] drop-shadow-[0_30px_60px_rgba(0,0,0,0.8)] preserve-3d">
               <img 
                 src="/academy-1.png" 
                 alt="Shibu Academy Training"
                 className="w-full h-full object-cover border-[6px] border-[#C5A000]"
                 style={{ transform: "translateZ(30px)" }}
               />
               {/* Text Overlay on Image */}
               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col items-start justify-end px-6 md:px-10 pb-2 md:pb-3 pt-12 text-left border-[6px] border-transparent pointer-events-none" style={{ transform: "translateZ(50px)" }}>
                  <div className="translate-y-1">
                    <h3 className="text-xl md:text-2xl text-[#C5A000] font-serif font-bold mb-1 ps-drop-shadow">
                      Shape Your Future in Beauty
                    </h3>
                    <p className="text-white/90 text-base md:text-lg italic font-serif ps-drop-shadow">
                      Master the Art with Shibu Academy
                    </p>
                  </div>
               </div>
            </TiltWrapper>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50, rotateY: -30 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.2, type: "spring", bounce: 0.3 }}
            className="w-full lg:w-1/2 flex flex-col justify-center preserve-3d"
          >
            <h2 className="text-3xl md:text-5xl font-serif text-[#C5A000] mb-6 ps-drop-shadow">Our Academy Vision</h2>
            <p className="text-parchment/90 font-serif leading-relaxed text-xl tracking-wide mb-8">
              At Shibu Academy, we believe in cultivating the next generation of beauty professionals through rigorous, hands-on training. Our comprehensive programs are designed by industry experts to provide you with the technical skills, creative vision, and business acumen needed to excel in the modern beauty industry.
            </p>
            <div className="hidden lg:block">
              <button 
                onClick={onLearnMore}
                className="px-8 py-4 bg-[#C5A000] text-[#8B0000] font-bold font-serif uppercase tracking-widest text-sm hover:bg-white transition-all duration-300"
              >
                Explore Courses
              </button>
            </div>
          </motion.div>
        </div>

        {/* Signature Courses Grid */}
        <div className="mb-16">
          <h3 className="text-2xl md:text-3xl text-center text-parchment font-serif mb-12">Our Signature Courses</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.map((course, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="border-[6px] border-[#C5A000] flex flex-col items-center text-center bg-black/40 backdrop-blur-sm hover:bg-[#C5A000]/10 transition-colors duration-500 overflow-hidden group"
              >
                <div className="w-full h-56 md:h-64 overflow-hidden relative border-b-[6px] border-[#C5A000]">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute bottom-4 right-4 text-[#C5A000] p-3 rounded-full border border-[#C5A000]/50 bg-black/80 backdrop-blur-md">
                    {course.icon}
                  </div>
                </div>
                <div className="p-8 flex flex-col items-center">
                  <h4 className="text-xl text-white font-serif mb-4">{course.title}</h4>
                  <p className="text-parchment/70 font-light text-sm">{course.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <button 
            onClick={onLearnMore}
            className="px-8 py-5 bg-[#C5A000] border-2 border-[#C5A000] text-[#8B0000] font-bold font-serif uppercase tracking-widest text-sm hover:bg-white hover:border-white transition-all duration-500 shadow-[0_0_20px_rgba(197,160,0,0.2)] hover:shadow-[0_0_30px_rgba(197,160,0,0.5)]"
          >
            View Detailed Curriculum & Fee Structure
          </button>
        </motion.div>

      </div>
    </section>
  );
}
