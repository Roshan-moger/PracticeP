import { motion } from "framer-motion";
import { useMemo } from "react";

const galleryImages = [
  { id: 1, src: "/images/1.jpg" },
  { id: 2, src: "/images/2.JPG" },
  { id: 3, src: "/images/3.JPG" },
  { id: 4, src: "/images/4.JPG" },
  { id: 5, src: "/images/5.JPG" },
  { id: 6, src: "/images/6.JPG" },
  { id: 7, src: "/images/7.JPG" },
  { id: 8, src: "/images/8.JPG" },
  { id: 9, src: "/images/9.JPG" },
  { id: 10, src: "/images/10.JPG" },
  { id: 11, src: "/images/11.jpeg" },
  { id: 12, src: "/images/12.JPG" },
  { id: 13, src: "/images/13.jpeg" },
  { id: 14, src: "/images/14.JPG" },
  { id: 15, src: "/images/15.JPG" },
  { id: 16, src: "/images/16.jpeg" },
  { id: 17, src: "/images/17.jpg" },
  { id: 18, src: "/images/18.jpg" },
  { id: 19, src: "/images/19.jpg" },
  { id: 20, src: "/images/20.jpg" },
  { id: 21, src: "/images/21.jpg" },
  { id: 22, src: "/images/22.jpg" },
  { id: 23, src: "/images/23.jpg" },
  { id: 24, src: "/images/24.jpg" },
  { id: 25, src: "/images/25.jpg" },
  { id: 26, src: "/images/26.jpg" },
  { id: 27, src: "/images/27.jpg" },
  { id: 28, src: "/images/28.mp4" },
  { id: 29, src: "/images/29.jpg" },
  { id: 30, src: "/images/30.mp4" },
  { id: 31, src: "/images/31.jpg" },
  { id: 32, src: "/images/32.jpg" },
  { id: 34, src: "/images/34.mp4" },
  { id: 35, src: "/images/35.JPG" },
  { id: 36, src: "/images/36.JPG" },
  { id: 37, src: "/images/37.JPG" },
  { id: 38, src: "/images/38.JPG" },
  { id: 39, src: "/images/39.jpg" },
  { id: 40, src: "/images/40.jpg" },
  { id: 41, src: "/images/41.jpg" },
  { id: 42, src: "/images/42.jpg" },
  { id: 43, src: "/images/43.jpg" },
  { id: 44, src: "/images/44.jpg" },
];

/* detect video */
const isVideo = (src) => {
  return /\.(mp4|webm|ogg|mov)$/i.test(src);
};

/* shuffle function */
const shuffleArray = (array) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const LoveGallery = () => {
  // shuffle only once per render
  const randomGallery = useMemo(() => shuffleArray(galleryImages), []);

  return (
    <section className="py-20 md:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-cursive text-gold text-xl mb-3">Our Memories</p>
          <h2 className="font-elegant text-4xl md:text-5xl text-foreground">
            Love Gallery
          </h2>
        </motion.div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {randomGallery.map((item, i) => (
            <motion.div
              key={item.id}
              className="break-inside-avoid group relative glass-card overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 6) * 0.1 }}
              whileHover={{ scale: 1.03, rotateY: 5, rotateX: -3 }}
              style={{ perspective: 800, transformStyle: "preserve-3d" }}
            >
              {isVideo(item.src) ? (
                <video
                  src={item.src}
                  className="w-full rounded-lg object-cover"
                  style={{ height: `${180 + (i % 4) * 60}px` }}
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              ) : (
                <img
                  src={item.src}
                  alt="love memory"
                  className="w-full rounded-lg object-cover"
                  style={{ height: `${180 + (i % 4) * 60}px` }}
                />
              )}

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg petal-shadow pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoveGallery;
