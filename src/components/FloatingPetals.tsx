import { motion } from "framer-motion";

const petals = Array.from({ length: 20 }).map((_, i) => ({
  id: i,
  x: Math.random() * 100,
  delay: Math.random() * 10,
  duration: 6 + Math.random() * 6,
  size: 10 + Math.random() * 15,
  rotation: Math.random() * 360,
}));

const FloatingPetals = () => (
  <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
    {petals.map((petal) => (
      <motion.div
        key={petal.id}
        className="absolute"
        style={{ left: `${petal.x}%`, top: "-5%" }}
        animate={{
          y: ["0vh", "110vh"],
          x: [0, 30, -20, 40],
          rotate: [0, petal.rotation, petal.rotation * 2, petal.rotation * 3],
        }}
        transition={{
          duration: petal.duration,
          repeat: Infinity,
          delay: petal.delay,
          ease: "linear",
        }}
      >
        <svg
          width={petal.size}
          height={petal.size * 1.3}
          viewBox="0 0 20 26"
          fill="none"
        >
          <path
            d="M10 0 C15 5, 20 13, 10 26 C0 13, 5 5, 10 0Z"
            fill="hsl(345, 70%, 65%)"
            opacity={0.4 + Math.random() * 0.3}
          />
        </svg>
      </motion.div>
    ))}
  </div>
);

export default FloatingPetals;
