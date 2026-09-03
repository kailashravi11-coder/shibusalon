import AnimatedTagline from "./AnimatedTagline";
import { motion } from "motion/react";
import { Star } from "lucide-react";

const reviews = [
  {
    text: "Excellent work Service Hair treatment, hair colour, hair cut and any service.",
    author: "Happy Client"
  },
  {
    text: "Best environment and services. Highly recommend visiting.",
    author: "Satisfied Customer"
  },
  {
    text: "Professional hair cutting salon for both men and women with experienced staff.",
    author: "Regular Guest"
  }
];

export default function Testimonials() {
  return (
    <section className="relative py-24 px-6 bg-black border-b border-parchment/10 font-serif overflow-hidden">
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
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col items-center mb-16">
          <div className="mb-6"> 
            <AnimatedTagline text="Testimonials" /> 
          </div>
          <h2 className="text-4xl text-white mb-4 font-bold">Client <span className="italic font-normal">Experiences</span></h2>
          <div className="flex gap-1 mb-2 drop-shadow-[0_0_5px_rgba(197,160,0,0.8)]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-gold text-gold" />
            ))}
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-white">5.0 Rating (23 Reviews)</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="w-full border-[6px] border-[#C5A000] p-4"
            >
              <div className="w-full h-full bg-ash flex flex-col items-center justify-center p-10 text-center">
                <span className="text-[#C5A000] text-[50px] leading-none mb-4 drop-shadow-md">“</span>
                <p className="italic text-[15px] font-medium mb-6 text-white">{rev.text}</p>
                <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#C5A000]">{rev.author}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
