import AnimatedTagline from "./AnimatedTagline";
import { motion, AnimatePresence } from "motion/react";
import TiltWrapper from "./TiltWrapper";
import { useState, useEffect } from "react";

const slides = [
  {
    id: 1,
    type: "video",
    background: "/hero-video-1.mp4",
    hasBlueFrame: false,
    tagline: "Premier Salon & Beauty",
    title: "The Art of <br/> <span class='italic font-normal'>Perfection</span>",
    description: "Your premier salon and beauty destination in Jamshedpur. Experience style and expertise all in one place.",
    buttonLabel: "Book Appointment",
    buttonAction: "contact",
    rating: true,
    rightCard: {
      image: "/hero-1.jpg",
      icon: "✨",
      text: "Experience the pinnacle of luxury grooming, where elegance meets expert craftsmanship.",
      subtext: "The Shibu Experience",
      hasBorder: true
    }
  },
  {
    id: 2,
    type: "video",
    background: "/about-video.mp4",
    hasBlueFrame: true,
    isBannerOnly: true,
    bannerImage: "/hero-slider.jpg",
    tagline: "Exquisite Makeovers",
    title: "Unveil Your <br/> <span class='italic font-normal'>True Beauty</span>",
    description: "Step into a realm of luxury. Our expert stylists curate bespoke looks tailored to enhance your natural grace.",
    buttonLabel: "Our Services",
    buttonAction: "services"
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-obsidian">
      {slides.map((slide, index) => (
        <div 
          key={slide.id} 
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${current === index ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
        >
          {/* BACKGROUND */}
          {slide.type === "video" ? (
            <video 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="absolute inset-0 w-full h-full object-cover contrast-150 z-0"
            >
              <source src={slide.background} type="video/mp4" />
            </video>
          ) : (
            <img 
              src={slide.background} 
              alt="Hero Background" 
              className="absolute inset-0 w-full h-full object-cover contrast-125 z-0"
            />
          )}
          
          {slide.hasBlueFrame && (
            <div className="absolute inset-4 md:inset-8 border border-blue-500/30 rounded-2xl overflow-hidden z-0 pointer-events-none shadow-[0_0_40px_rgba(59,130,246,0.2)]">
              <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(59,130,246,0.25)]"></div>
              <motion.div animate={{ x: ['-100%', '100%'] }} transition={{ repeat: Infinity, duration: 4, ease: 'linear' }} className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-[0_0_20px_#60a5fa]" />
              <motion.div animate={{ x: ['100%', '-100%'] }} transition={{ repeat: Infinity, duration: 4, ease: 'linear' }} className="absolute bottom-0 left-0 w-full h-[4px] bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-[0_0_20px_#60a5fa]" />
              <motion.div animate={{ y: ['100%', '-100%'] }} transition={{ repeat: Infinity, duration: 4, ease: 'linear' }} className="absolute top-0 left-0 w-[4px] h-full bg-gradient-to-b from-transparent via-blue-400 to-transparent shadow-[0_0_20px_#60a5fa]" />
              <motion.div animate={{ y: ['-100%', '100%'] }} transition={{ repeat: Infinity, duration: 4, ease: 'linear' }} className="absolute top-0 right-0 w-[4px] h-full bg-gradient-to-b from-transparent via-blue-400 to-transparent shadow-[0_0_20px_#60a5fa]" />
            </div>
          )}

          <div className="absolute inset-0 bg-black/40 z-0 pointer-events-none"></div>

          {/* CONTENT */}
          <AnimatePresence mode="wait">
            {current === index && (
              <motion.div 
                key={slide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2 }}
                className="absolute inset-0 flex w-full h-full perspective-1000"
              >
                {slide.isBannerOnly ? (
                  <div className="w-full h-full flex items-center justify-center z-20 pointer-events-auto relative">
                    <TiltWrapper maxRotation={3} scale={1.02}>
                      <img 
                        src={slide.bannerImage} 
                        alt="Hero Banner" 
                        className="w-[90vw] h-[90vh] object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.9)]"
                      />
                    </TiltWrapper>
                    
                    {slide.title && (
                      <div className="absolute bottom-[8vh] md:bottom-[12vh] left-[15vw] md:left-[15vw] z-30 max-w-[280px] md:max-w-sm p-5 md:p-6 bg-obsidian/70 backdrop-blur-md border-l-4 border-[#d8b042] shadow-[0_20px_40px_rgba(0,0,0,0.8)] pointer-events-auto">
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                          className="mb-3 flex scale-90 origin-left"
                        >
                          <AnimatedTagline text={slide.tagline || ""} />
                        </motion.div>
                        
                        <motion.h2 
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 1, delay: 0.4 }}
                          className="font-serif text-2xl sm:text-3xl md:text-4xl leading-tight font-light mb-3 text-[#d8b042] drop-shadow-lg"
                          dangerouslySetInnerHTML={{ __html: slide.title }}
                        />
                        
                        <motion.p 
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 1, delay: 0.6 }}
                          className="text-xs md:text-sm leading-relaxed mb-5 text-white font-serif font-medium"
                        >
                          {slide.description}
                        </motion.p>
                        
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.8, delay: 0.8 }}
                        >
                          <button
                            className="bg-[#C5A000] border border-[#C5A000] text-[#8B0000] px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] font-bold font-serif hover:bg-white hover:border-white hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(197,160,0,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.6)]"
                            onClick={() => {
                              document.getElementById(slide.buttonAction)?.scrollIntoView({ behavior: 'smooth' });
                            }}
                          >
                            {slide.buttonLabel}
                          </button>
                        </motion.div>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    {/* Left Side */}
                    <div className="w-full md:w-1/2 relative flex flex-col justify-center border-r border-parchment/10 z-10">
                      <div className="relative z-10 px-8 pb-8 pt-24 md:px-16 md:pb-16 md:pt-32 flex flex-col justify-center h-full">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="mb-6 flex"
                    >
                      <AnimatedTagline text={slide.tagline} />
                    </motion.div>
                    
                    <motion.h2 
                      initial={{ opacity: 0, rotateX: -60, y: 100, scale: 0.8 }}
                      animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                      transition={{ duration: 1.2, delay: 0.4, type: "spring", bounce: 0.3 }}
                      className="font-serif text-4xl sm:text-5xl md:text-7xl leading-tight font-light mb-8 text-[#d8b042] ps-drop-shadow preserve-3d"
                      style={{ transformOrigin: "bottom center" }}
                      dangerouslySetInnerHTML={{ __html: slide.title }}
                    />
                    
                    <motion.p 
                      initial={{ opacity: 0, x: -50, rotateY: 30 }}
                      animate={{ opacity: 1, x: 0, rotateY: 0 }}
                      transition={{ duration: 1, delay: 0.6, type: "spring" }}
                      className="text-[15px] md:text-lg leading-relaxed mb-10 max-w-sm text-white font-serif preserve-3d font-medium"
                    >
                      {slide.description}
                    </motion.p>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.8 }}
                      className="flex flex-col sm:flex-row gap-6 items-start sm:items-center"
                    >
                      <button
                        className="bg-[#C5A000] border-2 border-[#C5A000] text-[#8B0000] px-8 py-4 text-[11px] uppercase tracking-[0.2em] font-bold font-serif hover:bg-white hover:border-white hover:text-black transition-all duration-300 relative z-20 pointer-events-auto shadow-[0_0_20px_rgba(197,160,0,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
                        onClick={() => {
                          document.getElementById(slide.buttonAction)?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        {slide.buttonLabel}
                      </button>
                      {slide.rating && (
                        <div className="flex items-center gap-3">
                          <div className="flex text-gold text-lg drop-shadow-[0_0_5px_rgba(197,160,0,0.8)]">★★★★★</div>
                          <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-white font-serif">5.0 Rating</span>
                        </div>
                      )}
                    </motion.div>
                  </div>
                </div>

                {/* Right Side */}
                <div className="absolute inset-0 md:relative md:w-1/2 flex items-center justify-start z-10 pointer-events-none md:pointer-events-auto pl-4 md:pl-6 lg:pl-10 pr-4 lg:pr-12 pb-4 pt-24 md:pb-8 md:pt-32">
                  <div className="relative z-10 w-full h-full hidden md:flex items-center justify-start perspective-1000">
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.5, rotateY: 45, z: -200 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0, z: 0 }}
                      transition={{ duration: 1.5, delay: 0.4, type: "spring", bounce: 0.3 }}
                      className="drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex justify-start preserve-3d"
                    >
                      <TiltWrapper maxRotation={12} scale={1.03}>
                      {slide.rightCard?.image ? (
                        <img 
                          src={slide.rightCard.image} 
                          alt="Showcase" 
                          className="w-auto h-auto max-w-[550px] lg:max-w-[700px] xl:max-w-[800px] max-h-[80vh] object-contain block border-[6px] border-[#d8b042] shadow-[0_30px_60px_rgba(0,0,0,0.8)]" 
                          style={{ transform: "translateZ(40px)" }} 
                        />
                      ) : (
                        <div className="w-full max-w-[550px] lg:max-w-[700px] flex flex-col items-center justify-center text-center p-10 bg-obsidian/80 backdrop-blur-md border border-[#d8b042] relative z-10 shadow-[0_30px_60px_rgba(0,0,0,0.8)]" style={{ transform: "translateZ(40px)" }}>
                          <span className="text-gold text-3xl mb-4 leading-none drop-shadow-md" style={{ transform: "translateZ(60px)" }}>{slide.rightCard?.icon}</span>
                          <p className="italic text-base lg:text-lg mb-4 text-white font-medium font-serif px-2 leading-tight" style={{ transform: "translateZ(50px)" }}>{slide.rightCard?.text}</p>
                          <span className="text-xs uppercase tracking-[0.3em] text-[#C5A000] font-bold font-serif" style={{ transform: "translateZ(40px)" }}>{slide.rightCard?.subtext}</span>
                        </div>
                      )}
                      </TiltWrapper>
                    </motion.div>
                  </div>
                </div>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
      
      {/* Slider Controls */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 z-50">
        {slides.map((_, i) => (
          <button 
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-500 ease-in-out rounded-full border border-[#d8b042] ${
              current === i 
                ? 'w-10 h-2 bg-[#d8b042] shadow-[0_0_10px_rgba(216,176,66,0.6)]' 
                : 'w-2 h-2 bg-transparent hover:bg-[#d8b042]/50'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
