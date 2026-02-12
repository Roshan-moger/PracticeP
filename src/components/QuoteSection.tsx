import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const quotes = [
  { text: "You are my today and all of my tomorrows.", author: "Leo Christopher" },
  { text: "In your smile, I see my forever.", author: "Unknown" },
  { text: "My heart chose you, every single time.", author: "Unknown" },
  { text: "I look at you and see the rest of my life in front of my eyes.", author: "Unknown" },
  { text: "You're the closest to heaven that I'll ever be.", author: "Goo Goo Dolls" },
];

const QuoteSection = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(340,60%,15%,0.5),transparent_70%)]" />

      <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
        <motion.div
          className="font-cursive text-gold text-lg mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          ✦ Words of Love ✦
        </motion.div>

        <div className="h-32 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.95 }}
              transition={{ duration: 0.7 }}
              className="text-center"
            >
              <p className="font-elegant text-2xl md:text-3xl text-foreground italic leading-relaxed">
                "{quotes[index].text}"
              </p>
              <p className="mt-4 text-sm text-muted-foreground tracking-widest uppercase">
                — {quotes[index].author}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {quotes.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === index ? "bg-primary w-6" : "bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;
