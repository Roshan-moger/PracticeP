import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const quotes = [
  "You are my today and all of my tomorrows.",
  "In your smile, I see my forever.",
  "My heart chose you, every single time.",
  "Love is not finding someone to live with, it's finding someone you can't live without.",
  "Every love story is beautiful, but ours is my favorite.",
];

const FlowerSVG = ({ delay, x, color }: { delay: number; x: number; color: string }) => (
  <motion.div
    className="absolute bottom-0"
    style={{ left: `${x}%` }}
    initial={{ scaleY: 0, opacity: 0, transformOrigin: "bottom center" }}
    animate={{ scaleY: 1, opacity: 1 }}
    transition={{ duration: 2, delay, ease: [0.34, 1.56, 0.64, 1] }}
  >
    <motion.svg
      width="60"
      height="140"
      viewBox="0 0 60 140"
      animate={{ rotate: [0, 3, -3, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {/* Stem */}
      <motion.path
        d="M30 140 Q28 100 30 60"
        stroke="hsl(140, 50%, 35%)"
        strokeWidth="3"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, delay }}
      />
      {/* Leaves */}
      <motion.ellipse
        cx="20"
        cy="100"
        rx="12"
        ry="6"
        fill="hsl(140, 50%, 40%)"
        transform="rotate(-30 20 100)"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8, delay: delay + 0.8 }}
      />
      <motion.ellipse
        cx="40"
        cy="85"
        rx="12"
        ry="6"
        fill="hsl(140, 50%, 40%)"
        transform="rotate(30 40 85)"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8, delay: delay + 1 }}
      />
      {/* Petals */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <motion.ellipse
          key={i}
          cx="30"
          cy="45"
          rx="10"
          ry="18"
          fill={color}
          opacity={0.85}
          transform={`rotate(${angle} 30 50)`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: delay + 1.2 + i * 0.1 }}
        />
      ))}
      {/* Center */}
      <motion.circle
        cx="30"
        cy="50"
        r="7"
        fill="hsl(38, 70%, 60%)"
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.2, 1] }}
        transition={{ duration: 0.5, delay: delay + 1.8 }}
      />
      {/* Glow */}
      <motion.circle
        cx="30"
        cy="50"
        r="15"
        fill="none"
        stroke={color}
        strokeWidth="1"
        opacity={0.3}
        animate={{ r: [15, 22, 15], opacity: [0.3, 0.1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.svg>
  </motion.div>
);

const flowers = [
  { delay: 0.2, x: 8, color: "hsl(350, 75%, 50%)" },
  { delay: 0.5, x: 22, color: "hsl(340, 80%, 60%)" },
  { delay: 0.1, x: 38, color: "hsl(330, 70%, 55%)" },
  { delay: 0.7, x: 52, color: "hsl(345, 75%, 65%)" },
  { delay: 0.3, x: 65, color: "hsl(350, 80%, 50%)" },
  { delay: 0.6, x: 78, color: "hsl(335, 70%, 55%)" },
  { delay: 0.4, x: 90, color: "hsl(340, 75%, 60%)" },
];

interface FlowerLoaderProps {
  onComplete: () => void;
}

const FlowerLoader = ({ onComplete }: FlowerLoaderProps) => {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 1.5;
      });
    }, 60);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center romantic-gradient-bg overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2 }}
    >
      {/* Floating particles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-primary/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 60}%`,
            fontSize: `${12 + Math.random() * 16}px`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        >
          ♥
        </motion.div>
      ))}

      {/* Quote section */}
      <div className="relative z-10 text-center px-8 mb-20">
        <motion.h2
          className="font-cursive text-gold text-2xl md:text-3xl mb-8 gold-glow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Loading Love...
        </motion.h2>
        <div className="h-16 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={quoteIndex}
              className="font-elegant text-lg md:text-xl text-blush italic max-w-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              "{quotes[quoteIndex]}"
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Progress bar */}
      <div className="relative z-10 w-64 mb-8">
        <div className="h-1 rounded-full bg-secondary overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: "var(--gradient-gold)", width: `${progress}%` }}
          />
        </div>
        <p className="text-center text-muted-foreground text-sm mt-2 font-body">
          {Math.min(Math.round(progress), 100)}%
        </p>
      </div>

      {/* Flowers growing from bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-40">
        {flowers.map((flower, i) => (
          <FlowerSVG key={i} {...flower} />
        ))}
      </div>
    </motion.div>
  );
};

export default FlowerLoader;
