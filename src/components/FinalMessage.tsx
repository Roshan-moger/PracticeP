import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FinalMessage = () => {
  const [burst, setBurst] = useState(false);

  const handleClick = () => {
    setBurst(true);
    setTimeout(() => setBurst(false), 3000);
  };

  return (
    <section className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0 romantic-gradient-bg opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(340,80%,30%,0.4),transparent_60%)]" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.p
          className="font-cursive text-gold text-xl mb-6 gold-glow"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          A Promise
        </motion.p>

        <motion.h2
          className="font-elegant text-3xl md:text-5xl lg:text-6xl text-foreground leading-relaxed glow-text"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          No matter where life takes us,
          <br />
          <span className="text-primary italic">my heart will always find you.</span>
        </motion.h2>

        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <button
            onClick={handleClick}
            className="relative px-10 py-4 rounded-full font-elegant text-xl text-primary-foreground overflow-hidden group transition-transform duration-300 hover:scale-105"
            style={{ background: "var(--gradient-romantic)" }}
          >
            <span className="relative z-10">Forever Us ❤️</span>
            <div className="absolute inset-0 shimmer" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ boxShadow: "var(--glow-pink)" }} />
          </button>
        </motion.div>

        {/* Petal burst */}
        <AnimatePresence>
          {burst && (
            <>
              {Array.from({ length: 30 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute text-xl pointer-events-none select-none"
                  style={{
                    left: "50%",
                    top: "60%",
                  }}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                  animate={{
                    x: (Math.random() - 0.5) * 400,
                    y: -(100 + Math.random() * 400),
                    opacity: 0,
                    scale: 1 + Math.random(),
                    rotate: Math.random() * 360,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 2 + Math.random(), ease: "easeOut" }}
                >
                  {["🌸", "♥", "💕", "🌹", "✨", "💗"][i % 6]}
                </motion.span>
              ))}
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default FinalMessage;
