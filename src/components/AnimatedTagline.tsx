import { motion } from "motion/react";

interface AnimatedTaglineProps {
  text: string;
  delay?: number;
  className?: string;
  colorHex?: string;
  shadowClass?: string;
}

export default function AnimatedTagline({ text, delay = 0, className = "", colorHex = "#C5A000", shadowClass = "ps-drop-shadow" }: AnimatedTaglineProps) {
  const words = text.split(" ");
  
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: delay }
    }
  };

  const child = {
    hidden: {
      opacity: 0,
      y: 40,
      rotateX: -90,
      rotateY: -30,
      filter: "blur(10px)",
      scale: 0.5
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      filter: "blur(0px)",
      scale: 1,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 100,
        mass: 0.8
      }
    }
  };

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className={`flex flex-wrap justify-center gap-[1em] text-[10px] uppercase font-bold perspective-1000 ${shadowClass}`}
        style={{ color: colorHex }}
      >
        {words.map((word, wordIdx) => (
          <span key={wordIdx} className="flex" style={{ letterSpacing: "0.5em" }}>
            {Array.from(word).map((char, charIdx) => (
              <motion.span 
                key={charIdx} 
                variants={child} 
                className="inline-block preserve-3d origin-bottom"
              >
                {char}
              </motion.span>
            ))}
          </span>
        ))}
      </motion.div>

      {/* Decorative Ornate Line */}
      <div className="flex items-center justify-center gap-1.5 mt-3 w-full max-w-[200px]">
        <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent" style={{ '--tw-gradient-to': `${colorHex} 100%` } as any}></div>
        <div className="w-1.5 h-1.5 rotate-45 drop-shadow-[0_0_5px_rgba(197,160,0,0.5)]" style={{ backgroundColor: colorHex }}></div>
        <div className="w-2.5 h-2.5 rotate-45 border-[2px] drop-shadow-[0_0_5px_rgba(197,160,0,0.5)]" style={{ borderColor: colorHex }}></div>
        <div className="w-1.5 h-1.5 rotate-45 drop-shadow-[0_0_5px_rgba(197,160,0,0.5)]" style={{ backgroundColor: colorHex }}></div>
        <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent" style={{ '--tw-gradient-to': `${colorHex} 100%` } as any}></div>
      </div>
    </div>
  );
}
