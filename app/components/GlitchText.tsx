import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface GlitchTextProps {
  text: string;
  className?: string;
}

export function GlitchText({ text, className = "" }: GlitchTextProps) {
  const [glitchText, setGlitchText] = useState(text);
  const chars = "!<>-_\\/[]{}—=+*^?#________ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.95) {
        const iterations = Math.floor(Math.random() * 3) + 1;
        let current = text;

        for (let i = 0; i < iterations; i++) {
          const randomIndex = Math.floor(Math.random() * text.length);
          const randomChar = chars[Math.floor(Math.random() * chars.length)];
          current = current.substring(0, randomIndex) + randomChar + current.substring(randomIndex + 1);
        }

        setGlitchText(current);

        setTimeout(() => setGlitchText(text), 50);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <motion.span
      className={className}
      style={{
        textShadow: "0 0 10px rgba(0, 255, 65, 0.8), 0 0 20px rgba(0, 217, 255, 0.6)",
      }}
      animate={{
        textShadow: [
          "0 0 10px rgba(0, 255, 65, 0.8), 0 0 20px rgba(0, 217, 255, 0.6)",
          "2px 2px 10px rgba(255, 0, 85, 0.8), -2px -2px 20px rgba(0, 217, 255, 0.6)",
          "0 0 10px rgba(0, 255, 65, 0.8), 0 0 20px rgba(0, 217, 255, 0.6)",
        ],
      }}
      transition={{
        duration: 0.3,
        repeat: Infinity,
        repeatType: "reverse",
      }}
    >
      {glitchText}
    </motion.span>
  );
}
