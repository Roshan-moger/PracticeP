import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  RoundedBox,
  OrbitControls,
  useTexture,
} from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

/* ----------------------------- FRAME COLORS ----------------------------- */

const frameColors = [
  "#d4a574",
  "#c9956e",
  "#b8860b",
  "#d4a06a",
  "#c49a6c",
  "#daa06d",
];

/* ----------------------------- IMAGE LIST ----------------------------- */

const images = [
  { id: 1, src: "/images/1.jpg" },
  { id: 2, src: "/images/2.JPG" },
  { id: 3, src: "/images/3.JPG" },
  { id: 4, src: "/images/4.JPG" },
  { id: 5, src: "/images/5.JPG" },
  { id: 6, src: "/images/6.JPG" },
  { id: 7, src: "/images/7.JPG" },
  { id: 8, src: "/images/8.JPG" },
  { id: 9, src: "/images/9.JPG" },
];

/* ----------------------------- CAPTIONS ----------------------------- */

const captions = [
  "First Smile",
  "Our Sunset",
  "Dancing Night",
  "Beach Day",
  "Coffee Date",
  "Stargazing",
  "Forever Yours",
  "Hand in Hand",
  "Sweet Moment",
];

/* ----------------------------- PHOTO FRAME ----------------------------- */

function PhotoFrame({
  position,
  rotation,
  frameColor,
  imageUrl,
  floatSpeed,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  frameColor: string;
  imageUrl: string;
  floatSpeed: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const texture = useTexture(imageUrl);

  texture.flipY = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearFilter;

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime;
    groupRef.current.rotation.y =
      rotation[1] + Math.sin(t * 0.3 + position[0]) * 0.08;
  });

  return (
    <Float speed={floatSpeed} floatIntensity={0.4} rotationIntensity={0.15}>
      <group ref={groupRef} position={position} rotation={rotation}>
        {/* Frame */}
        <RoundedBox args={[1.6, 2.0, 0.12]} radius={0.06}>
          <meshStandardMaterial
            color={frameColor}
            roughness={0.3}
            metalness={0.7}
          />
        </RoundedBox>

        {/* Inner mat */}
        <RoundedBox args={[1.35, 1.75, 0.02]} radius={0.03} position={[0, 0, 0.06]}>
          <meshStandardMaterial color="#f5f0e8" roughness={0.8} />
        </RoundedBox>

        {/* Photo */}
        <RoundedBox args={[1.2, 1.55, 0.01]} radius={0.02} position={[0, 0, 0.075]}>
          <meshStandardMaterial map={texture} />
        </RoundedBox>

        {/* Heart decoration */}
        <mesh position={[0, -0.85, 0.07]} scale={0.04}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial
            color="#ff4466"
            emissive="#ff2244"
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Glass */}
        <RoundedBox args={[1.2, 1.55, 0.005]} radius={0.02} position={[0, 0, 0.08]}>
          <meshStandardMaterial
            color="#ffffff"
            transparent
            opacity={0.06}
            roughness={0}
            metalness={1}
          />
        </RoundedBox>
      </group>
    </Float>
  );
}

/* ----------------------------- FRAME POSITIONS ----------------------------- */

const frameLayout = [
  [-3.2, 0.5, -1],
  [-1.6, -0.3, 0.5],
  [0, 0.8, -0.5],
  [1.6, -0.2, 0.3],
  [3.2, 0.6, -0.8],
  [-2.4, 1.5, -2],
  [2.4, 1.4, -1.8],
  [0, -1.0, 1],
  [-0.8, 2.0, -2.5],
];

/* ----------------------------- MAIN COMPONENT ----------------------------- */

const PhotoFrame3D = () => {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,hsl(340,40%,10%),hsl(340,30%,5%))]" />

      {/* Heading */}
      <motion.div
        className="relative z-10 text-center mb-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-xl mb-3 text-yellow-300">Captured Moments</p>
        <h2 className="text-4xl md:text-5xl text-white">Our Photo Frames</h2>
        <p className="mt-3 text-sm text-gray-300">
          Drag to explore • Each frame holds a memory
        </p>
      </motion.div>

      {/* 3D Canvas */}
      <motion.div
        className="relative z-10 w-full h-[450px] md:h-[550px] max-w-6xl mx-auto"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
      >
        <Canvas camera={{ position: [0, 0.5, 6], fov: 50 }}>
          <fog attach="fog" args={["#1a0a12", 6, 14]} />

          <ambientLight intensity={0.4} color="#ffddee" />
          <pointLight position={[4, 4, 4]} intensity={1} color="#ffcc88" />
          <pointLight position={[-4, 3, 2]} intensity={0.6} color="#ff99bb" />
          <spotLight position={[0, 6, 3]} intensity={0.8} />

          {images.map((img, i) => (
            <PhotoFrame
              key={img.id}
              position={frameLayout[i] as [number, number, number]}
              rotation={[0, (i - 4) * 0.15, 0]}
              frameColor={frameColors[i % frameColors.length]}
              imageUrl={img.src}
              floatSpeed={1.4 + (i % 3) * 0.3}
            />
          ))}

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.4}
            maxPolarAngle={Math.PI / 1.8}
            minPolarAngle={Math.PI / 4}
          />
        </Canvas>
      </motion.div>

      {/* Captions */}
      <div className="relative z-10 max-w-4xl mx-auto mt-8 px-6">
        <div className="flex flex-wrap justify-center gap-3">
          {captions.map((cap, i) => (
            <motion.span
              key={i}
              className="px-4 py-1.5 rounded-full text-sm italic bg-white/10 text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              {cap}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoFrame3D;
