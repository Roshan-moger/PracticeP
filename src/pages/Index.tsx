import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import FlowerLoader from "@/components/FlowerLoader";
import FloatingPetals from "@/components/FloatingPetals";
import HeroSection from "@/components/HeroSection";
import QuoteSection from "@/components/QuoteSection";
import LoveGallery from "@/components/LoveGallery";
import PhotoFrame3D from "@/components/PhotoFrame3D";
import DancingCouple3D from "@/components/DancingCouple3D";
import FinalMessage from "@/components/FinalMessage";

const Index = () => {
  const [loading, setLoading] = useState(true);

  const handleLoaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <FlowerLoader onComplete={handleLoaderComplete} />}
      </AnimatePresence>

      {!loading && (
        <main className="relative bg-background">
          <FloatingPetals />
          <HeroSection />
          <QuoteSection />
          <LoveGallery />
          {/* <PhotoFrame3D /> */}
          {/* <DancingCouple3D /> */}
          <FinalMessage />

          {/* Footer */}
          <footer className="relative z-10 py-8 text-center border-t border-border/30">
            <p className="font-cursive text-primary text-lg">
              Made with ♥ for you
            </p>
          </footer>
        </main>
      )}
    </>
  );
};

export default Index;
