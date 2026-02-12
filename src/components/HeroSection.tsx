import { motion } from "framer-motion";

const HeroFlower = ({ x, delay, scale }: { x: number; delay: number; scale: number }) => (
  <motion.svg
    className="absolute bottom-0"
    style={{ left: `${x}%` }}
    width={60 * scale}
    height={150 * scale}
    viewBox="0 0 60 150"
    initial={{ scaleY: 0, opacity: 0, transformOrigin: "bottom center" }}
    whileInView={{ scaleY: 1, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 2.5, delay, ease: [0.34, 1.56, 0.64, 1] }}
  >
    <path d="M30 150 Q28 100 30 50" stroke="hsl(140,45%,30%)" strokeWidth="2.5" fill="none" />
    <ellipse cx="18" cy="110" rx="10" ry="5" fill="hsl(140,50%,35%)" transform="rotate(-25 18 110)" />
    <ellipse cx="42" cy="95" rx="10" ry="5" fill="hsl(140,50%,35%)" transform="rotate(25 42 95)" />
    {[0, 72, 144, 216, 288].map((angle, i) => (
      <motion.ellipse
        key={i}
        cx="30"
        cy="38"
        rx="9"
        ry="16"
        fill={`hsl(${340 + i * 3}, 75%, ${55 + i * 3}%)`}
        opacity={0.8}
        transform={`rotate(${angle} 30 42)`}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
      />
    ))}
    <circle cx="30" cy="42" r="6" fill="hsl(38,70%,60%)" />
  </motion.svg>
);

const heroFlowers = [
  { x: 2, delay: 0.3, scale: 0.8 },
  { x: 10, delay: 0.6, scale: 1.1 },
  { x: 20, delay: 0.2, scale: 0.9 },
  { x: 30, delay: 0.8, scale: 1 },
  { x: 42, delay: 0.4, scale: 1.2 },
  { x: 55, delay: 0.1, scale: 0.85 },
  { x: 65, delay: 0.7, scale: 1.05 },
  { x: 75, delay: 0.5, scale: 0.95 },
  { x: 85, delay: 0.3, scale: 1.15 },
  { x: 93, delay: 0.6, scale: 0.9 },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden romantic-gradient-bg">
      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,hsl(340,80%,40%,0.3),transparent_60%)]" />

      {/* Floating hearts */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute text-primary/20 select-none"
          style={{
            left: `${5 + Math.random() * 90}%`,
            top: `${10 + Math.random() * 70}%`,
            fontSize: `${14 + Math.random() * 24}px`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.15, 0.4, 0.15],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 5 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        >
          ♥
        </motion.span>
      ))}

      {/* Main content */}
      <div className="relative z-20 text-center px-6 max-w-3xl">
        <motion.p
          className="font-cursive text-gold text-xl md:text-2xl mb-4 gold-glow"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          A love story for you
        </motion.p>
        <motion.h1
          className="font-elegant text-4xl md:text-6xl lg:text-7xl font-light text-foreground leading-tight glow-text"
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.6 }}
        >
          Every love story is beautiful,
          <br />
          <span className="text-primary italic">but ours is my favorite.</span>
        </motion.h1>
        <motion.div
          className="mt-8 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 }}
        >
          <motion.div
            className="w-16 h-0.5 bg-gold/60 rounded-full"
            animate={{ scaleX: [0.5, 1, 0.5], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </motion.div>
      </div>

      {/* Flowers from bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-44 z-10">
        {heroFlowers.map((f, i) => (
          <HeroFlower key={i} {...f} />
        ))}
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
};

export default HeroSection;
