import { motion } from "motion/react";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function SplitText({ text, className = "", delay = 0 }: SplitTextProps) {
  // If text contains HTML, we can't easily split it. 
  // Let's assume this is for pure text, or we handle <br/> and <span> manually.
  // Actually, wait, the Hero text has HTML in it: "The Art of <br/> <span class='italic font-normal'>Perfection</span>".
  // A simple way to do "wow" 3D entrance for HTML block is to use rotateX.
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, rotateX: -90, y: 50, z: -500 }}
      animate={{ opacity: 1, rotateX: 0, y: 0, z: 0 }}
      transition={{ 
        duration: 1.2, 
        delay, 
        type: "spring", 
        stiffness: 70, 
        damping: 20 
      }}
      dangerouslySetInnerHTML={{ __html: text }}
      style={{ transformOrigin: "bottom center" }}
    />
  );
}
