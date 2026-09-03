import AnimatedTagline from "./AnimatedTagline";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect, useRef } from "react";

const slides = [
  {
    id: 1,
    type: "responsive-image",
    desktopBg: "/hero-desktop.png",
    mobileBg: "/hero-mobile.png",
    isMediaOnly: true
  },
  {
    id: 2,
    type: "video",
    background: "/hero-video-2.mp4",
    mobileBackground: "/hero-mobile-video.mp4",
    isMediaOnly: false,
    tagline: "Shibu Academy",
    taglineColor: "#4E2704",
    title: "<span style='color: #7A0753; text-shadow: 2px 2px 4px rgba(0,0,0,0.4), 0 0 10px rgba(122,7,83,0.3); font-weight: bold;'>Shape Your Future</span> <br/> <span class='font-bold italic' style='color: #253408; text-shadow: 2px 2px 4px rgba(0,0,0,0.4), 0 0 10px rgba(37,52,8,0.3);'>In Beauty</span>",
    description: "Master the art with our professional academy courses.",
    descColor: "#4E2704",
    descShadow: "2px 2px 4px rgba(0,0,0,0.3)",
    buttonLabel: "Explore Courses",
    buttonAction: "academy"
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Reset video playback to the beginning when slide becomes active
    const desktopVideo = videoRefs.current[`desktop-${current}`];
    const mobileVideo = videoRefs.current[`mobile-${current}`];
    
    if (desktopVideo) {
      desktopVideo.currentTime = 0;
      desktopVideo.play().catch(() => {});
    }
    if (mobileVideo) {
      mobileVideo.currentTime = 0;
      mobileVideo.play().catch(() => {});
    }
  }, [current]);

  return (
    <section className="relative h-[100svh] md:h-screen w-full overflow-hidden bg-obsidian">
      {slides.map((slide, index) => (
        <div 
          key={slide.id} 
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${current === index ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}
        >
          {/* BACKGROUND */}
          {slide.type === "video" ? (
            <>
              {/* Desktop Video */}
              <video 
                ref={(el) => { videoRefs.current[`desktop-${index}`] = el; }}
                autoPlay 
                loop 
                muted 
                playsInline 
                className={`hidden md:block absolute inset-0 w-full h-full z-0 object-cover contrast-125 object-center`}
              >
                <source src={slide.background} type="video/mp4" />
              </video>
              
              {/* Mobile Video */}
              <video 
                ref={(el) => { videoRefs.current[`mobile-${index}`] = el; }}
                autoPlay 
                loop 
                muted 
                playsInline 
                className={`block md:hidden absolute inset-0 w-full h-full z-0 object-cover contrast-125 object-center`}
              >
                <source src={slide.mobileBackground || slide.background} type="video/mp4" />
              </video>
            </>
          ) : slide.type === "responsive-image" ? (
            <>
              {/* Desktop View */}
              <div className="hidden md:flex absolute inset-0 w-full h-full bg-black z-0 items-center justify-center overflow-hidden">
                <a 
                  href="#contact" 
                  onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="relative flex max-w-full max-h-full transform scale-[1.05] cursor-pointer"
                  aria-label="Book Appointment"
                  title="Book Appointment"
                >
                  <img 
                    src={slide.desktopBg} 
                    alt="Hero Desktop" 
                    className="max-w-full max-h-[100vh] object-contain"
                  />
                </a>
              </div>
              
              {/* Mobile View */}
              <div className="flex md:hidden absolute inset-0 w-full h-full bg-black z-0 items-center justify-center overflow-hidden">
                <a 
                  href="#contact" 
                  onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="relative flex w-full h-full cursor-pointer block" 
                  aria-label="Book Appointment"
                  title="Book Appointment"
                >
                  <img 
                    src={slide.mobileBg} 
                    alt="Hero Mobile" 
                    className="w-full h-full object-cover"
                  />
                </a>
              </div>
            </>
          ) : (
            <img 
              src={slide.background} 
              alt="Hero Background" 
              className="absolute inset-0 w-full h-full object-cover z-0"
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

          {/* Subtle gradient on mobile left side for text readability, clears the right side for image */}
          {!slide.isMediaOnly && (
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-0 pointer-events-none w-[90%] md:w-[60%]"></div>
          )}

          {/* CONTENT */}
          <AnimatePresence mode="wait">
            {current === index && !slide.isMediaOnly && (
              <motion.div 
                key={slide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2 }}
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                {slide.isBannerOnly ? (
                  <div className="w-full h-full relative pointer-events-none md:flex md:items-center md:justify-center">
                    <div className="absolute top-[25%] right-[8%] w-[45%] max-w-[190px] z-20 pointer-events-auto md:static md:w-full md:h-full md:flex md:items-center md:justify-center md:max-w-none">
                      <img 
                        src={slide.bannerImage} 
                        alt="Hero Banner" 
                        className="w-full h-auto object-cover aspect-[3/4] rounded-md border-[2px] border-[#d8b042] drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] md:w-[90vw] md:h-[90vh] md:object-contain md:border-none md:rounded-xl md:drop-shadow-[0_30px_60px_rgba(0,0,0,0.9)]"
                      />
                    </div>
                    
                    {slide.title && (
                      <div className="absolute top-[35%] left-[8%] w-[55%] z-30 pointer-events-auto md:top-auto md:bottom-[12vh] md:left-[15vw] md:w-auto md:max-w-sm p-0 md:p-6 bg-transparent md:bg-obsidian/90 md:backdrop-blur-md md:border-l-4 md:border-[#d8b042] md:shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                          className="mb-2 md:mb-3 flex origin-left scale-75 md:scale-100"
                        >
                          <AnimatedTagline 
                            text={slide.tagline || ""} 
                            colorHex={(slide as any).taglineColor} 
                            shadowClass={(slide as any).taglineColor ? "drop-shadow-[2px_2px_4px_rgba(0,0,0,0.5)]" : "ps-drop-shadow"}
                          />
                        </motion.div>
                        
                        <motion.h2 
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 1, delay: 0.4 }}
                          className={`font-serif text-[20px] sm:text-[24px] md:text-4xl leading-tight font-light mb-2 md:mb-3 ${slide.id === 2 ? '' : 'text-[#d8b042]'} drop-shadow-lg`}
                          dangerouslySetInnerHTML={{ __html: slide.title }}
                        />
                        
                        <motion.p 
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 1, delay: 0.6 }}
                          className="text-[10px] md:text-sm leading-snug md:leading-relaxed mb-4 md:mb-5 font-serif font-medium"
                          style={slide.id === 2 ? { color: (slide as any).descColor, textShadow: (slide as any).descShadow, fontWeight: 'bold' } : { color: 'white' }}
                        >
                          {slide.description}
                        </motion.p>
                        
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.8, delay: 0.8 }}
                        >
                          <button
                            className="bg-[#C5A000] border border-[#C5A000] text-[#8B0000] px-3 py-1.5 md:px-5 md:py-2.5 text-[8px] md:text-[10px] uppercase tracking-[0.2em] font-bold font-serif hover:bg-white hover:border-white hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(197,160,0,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.6)]"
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
                  <div className="w-full h-full relative pointer-events-none md:flex md:flex-row">
                    {/* Left Side */}
                    <div className={`absolute top-[35%] left-[8%] w-[65%] sm:w-[60%] z-30 pointer-events-auto md:static ${slide.rightCard ? 'md:w-1/2 md:border-r border-parchment/10' : 'md:w-1/2'} md:h-full md:flex md:flex-col md:justify-center border-none`}>
                      <div className="relative z-20 px-0 md:px-16 flex flex-col justify-start md:justify-center h-full">
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                          className="mb-2 md:mb-6 flex origin-left scale-90 sm:scale-100 md:scale-100"
                        >
                          <AnimatedTagline 
                            text={slide.tagline} 
                            colorHex={(slide as any).taglineColor} 
                            shadowClass={(slide as any).taglineColor ? "drop-shadow-[2px_2px_4px_rgba(0,0,0,0.5)]" : "ps-drop-shadow"}
                          />
                        </motion.div>
                        
                        <motion.h2 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 1, delay: 0.4 }}
                          className={`font-serif text-[26px] sm:text-3xl md:text-4xl lg:text-5xl leading-tight font-light mb-2 md:mb-4 ${slide.id === 2 ? '' : 'text-[#d8b042]'} drop-shadow-lg max-w-[95%]`}
                          dangerouslySetInnerHTML={{ __html: slide.title }}
                        />
                        
                        <motion.p 
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 1, delay: 0.6 }}
                          className="text-[13px] sm:text-sm md:text-base leading-snug md:leading-relaxed mb-6 md:mb-8 max-w-[240px] md:max-w-md font-serif font-medium drop-shadow-md"
                          style={slide.id === 2 ? { color: (slide as any).descColor, textShadow: (slide as any).descShadow, fontWeight: 'bold' } : { color: 'white' }}
                        >
                          {slide.description}
                        </motion.p>
                        
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.8, delay: 0.8 }}
                          className="flex flex-col sm:flex-row gap-3 md:gap-4 items-start sm:items-center mt-3 md:mt-0"
                        >
                          <button
                            className="bg-[#C5A000] border-[1px] md:border-2 border-[#C5A000] text-[#8B0000] px-5 py-2.5 md:px-8 md:py-4 text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-bold font-serif hover:bg-white hover:border-white hover:text-black transition-all duration-300 relative z-20 shadow-[0_0_15px_rgba(197,160,0,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
                            onClick={() => {
                              document.getElementById(slide.buttonAction)?.scrollIntoView({ behavior: 'smooth' });
                            }}
                          >
                            {slide.buttonLabel}
                          </button>
                          {slide.rating && (
                            <div className="flex items-center gap-1 md:gap-3">
                              <div className="flex text-gold text-xs md:text-lg drop-shadow-[0_0_5px_rgba(197,160,0,0.8)]">★★★★★</div>
                              <span className="text-[7px] md:text-[11px] font-bold uppercase tracking-[0.1em] text-white font-serif whitespace-nowrap">5.0 Rating</span>
                            </div>
                          )}
                        </motion.div>
                      </div>
                    </div>

                    {/* Right Side */}
                    {slide.rightCard && (
                      <div className="absolute top-[25%] right-[8%] w-[45%] max-w-[190px] z-20 pointer-events-auto md:static md:w-1/2 md:max-w-none md:h-full md:flex md:items-center md:justify-start md:px-4 md:pl-6 lg:pl-10 md:pr-12 md:pb-8 md:pt-32">
                        <div className="relative z-10 w-full h-full flex items-start md:items-center justify-end md:justify-start">
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1.2, delay: 0.4 }}
                            className="drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)] flex justify-end md:justify-start w-full"
                          >
                            {slide.rightCard?.image ? (
                              <img 
                                src={slide.rightCard.image} 
                                alt="Showcase" 
                                className="w-full h-auto object-cover aspect-[3/4] md:aspect-auto md:w-auto md:max-h-[80vh] md:max-w-[550px] lg:max-w-[700px] xl:max-w-[800px] md:object-contain block border-[2px] md:border-[6px] border-[#d8b042] shadow-[0_15px_30px_rgba(0,0,0,0.8)]" 
                              />
                            ) : (
                              <div className="w-full flex flex-col items-center justify-center text-center p-3 md:p-10 bg-obsidian/80 backdrop-blur-md border border-[#d8b042] relative z-10 shadow-[0_15px_30px_rgba(0,0,0,0.8)]">
                                <span className="text-gold text-xl md:text-3xl mb-1 md:mb-4 leading-none drop-shadow-md">{slide.rightCard?.icon}</span>
                                <p className="italic text-[10px] md:text-lg mb-1 md:mb-4 text-white font-medium font-serif px-1 md:px-2 leading-tight">{slide.rightCard?.text}</p>
                                <span className="text-[7px] md:text-xs uppercase tracking-[0.3em] text-[#C5A059] font-bold font-serif">{slide.rightCard?.subtext}</span>
                              </div>
                            )}
                          </motion.div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
      
      {/* Slider Controls */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 z-50">
        {slides.map((_, i) => (
          <button 
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-500 ease-in-out rounded-full border border-[#d8b042] ${
              current === i 
                ? 'w-8 h-2 md:w-10 bg-[#d8b042] shadow-[0_0_10px_rgba(216,176,66,0.6)]' 
                : 'w-2 h-2 bg-transparent hover:bg-[#d8b042]/50'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
