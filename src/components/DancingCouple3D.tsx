import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

/* ───── Stylized dancing couple built from smooth shapes ───── */

function Person({
  posX,
  dressColor,
  hairColor,
  skinColor,
  isDress,
}: {
  posX: number;
  dressColor: string;
  hairColor: string;
  skinColor: string;
  isDress: boolean;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    // gentle sway
    ref.current.rotation.z = Math.sin(t * 0.8 + posX * 5) * 0.06;
    ref.current.position.y = Math.sin(t * 1.2) * 0.04;
  });

  return (
    <group ref={ref} position={[posX, 0, 0]}>
      {/* Head */}
      <mesh position={[0, 2.0, 0]}>
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshStandardMaterial color={skinColor} roughness={0.4} />
      </mesh>

      {/* Hair */}
      <mesh position={[0, 2.18, -0.04]}>
        <sphereGeometry args={[isDress ? 0.26 : 0.23, 32, 32]} />
        <meshStandardMaterial color={hairColor} roughness={0.6} />
      </mesh>
      {isDress && (
        <mesh position={[0.12, 2.05, -0.08]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color={hairColor} roughness={0.6} />
        </mesh>
      )}

      {/* Neck */}
      <mesh position={[0, 1.75, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 0.12, 12]} />
        <meshStandardMaterial color={skinColor} roughness={0.4} />
      </mesh>

      {/* Upper body */}
      <mesh position={[0, 1.45, 0]}>
        <capsuleGeometry args={[isDress ? 0.16 : 0.18, 0.4, 8, 16]} />
        <meshStandardMaterial color={dressColor} roughness={0.3} metalness={isDress ? 0.2 : 0.1} />
      </mesh>

      {isDress ? (
        <>
          {/* Flowing dress - layered cones for volume */}
          <mesh position={[0, 0.65, 0]}>
            <coneGeometry args={[0.6, 1.3, 24]} />
            <MeshDistortMaterial
              color={dressColor}
              roughness={0.3}
              metalness={0.15}
              distort={0.08}
              speed={2}
            />
          </mesh>
          <mesh position={[0, 0.7, 0]}>
            <coneGeometry args={[0.55, 1.1, 24]} />
            <meshStandardMaterial color={dressColor} transparent opacity={0.5} roughness={0.2} metalness={0.2} />
          </mesh>
        </>
      ) : (
        <>
          {/* Suit pants */}
          <mesh position={[-0.1, 0.55, 0]}>
            <capsuleGeometry args={[0.08, 0.7, 8, 12]} />
            <meshStandardMaterial color={dressColor} roughness={0.5} />
          </mesh>
          <mesh position={[0.1, 0.55, 0]}>
            <capsuleGeometry args={[0.08, 0.7, 8, 12]} />
            <meshStandardMaterial color={dressColor} roughness={0.5} />
          </mesh>
          {/* Shoes */}
          <mesh position={[-0.1, 0.1, 0.04]}>
            <boxGeometry args={[0.1, 0.06, 0.18]} />
            <meshStandardMaterial color="#111" />
          </mesh>
          <mesh position={[0.1, 0.1, 0.04]}>
            <boxGeometry args={[0.1, 0.06, 0.18]} />
            <meshStandardMaterial color="#111" />
          </mesh>
        </>
      )}

      {/* Arms */}
      {/* Inner arm reaching toward partner */}
      <mesh
        position={[posX > 0 ? -0.22 : 0.22, 1.5, 0.08]}
        rotation={[0.3, 0, posX > 0 ? 0.8 : -0.8]}
      >
        <capsuleGeometry args={[0.04, 0.45, 6, 10]} />
        <meshStandardMaterial color={skinColor} roughness={0.4} />
      </mesh>
      {/* Outer arm */}
      <mesh
        position={[posX > 0 ? 0.22 : -0.22, 1.4, -0.05]}
        rotation={[0.1, 0, posX > 0 ? -0.4 : 0.4]}
      >
        <capsuleGeometry args={[0.04, 0.4, 6, 10]} />
        <meshStandardMaterial color={skinColor} roughness={0.4} />
      </mesh>

      {isDress && (
        <>
          {/* High heels */}
          <mesh position={[-0.08, 0.04, 0.05]}>
            <boxGeometry args={[0.08, 0.08, 0.14]} />
            <meshStandardMaterial color={dressColor} />
          </mesh>
          <mesh position={[0.08, 0.04, 0.05]}>
            <boxGeometry args={[0.08, 0.08, 0.14]} />
            <meshStandardMaterial color={dressColor} />
          </mesh>
        </>
      )}
    </group>
  );
}

function CoupleGroup() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    // slow waltz rotation
    groupRef.current.rotation.y = t * 0.15;
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.06;
  });

  return (
    <group ref={groupRef}>
      <Person posX={-0.35} dressColor="#d4456a" hairColor="#3a1a10" skinColor="#f5c6a0" isDress />
      <Person posX={0.35} dressColor="#0f0f2e" hairColor="#1a0e06" skinColor="#e8b88a" isDress={false} />

      {/* Joined hands glow */}
      <Float speed={3} floatIntensity={0.3}>
        <mesh position={[0, 1.45, 0.25]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial
            color="#ff6699"
            emissive="#ff2255"
            emissiveIntensity={2}
            transparent
            opacity={0.7}
          />
        </mesh>
        {/* Heart above hands */}
        <mesh position={[0, 1.7, 0.25]} scale={0.08}>
          <sphereGeometry args={[1, 12, 12]} />
          <meshStandardMaterial
            color="#ff4477"
            emissive="#ff1144"
            emissiveIntensity={1.5}
            transparent
            opacity={0.8}
          />
        </mesh>
      </Float>

      {/* Stage / Floor */}
      <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.8, 48]} />
        <meshStandardMaterial
          color="#1a0a15"
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>
      {/* Floor glow ring */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.5, 1.8, 48]} />
        <meshStandardMaterial
          color="#d4456a"
          emissive="#d4456a"
          emissiveIntensity={0.4}
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  );
}

function FloatingHearts3D() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 25 }).map(() => ({
        pos: [
          (Math.random() - 0.5) * 5,
          Math.random() * 4 + 0.5,
          (Math.random() - 0.5) * 5,
        ] as [number, number, number],
        s: 0.02 + Math.random() * 0.06,
        speed: 0.2 + Math.random() * 0.6,
        offset: Math.random() * Math.PI * 2,
      })),
    []
  );

  return (
    <>
      {hearts.map((h, i) => (
        <HeartBit key={i} {...h} />
      ))}
    </>
  );
}

function HeartBit({
  pos,
  s,
  speed,
  offset,
}: {
  pos: [number, number, number];
  s: number;
  speed: number;
  offset: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.position.y = pos[1] + Math.sin(t * speed + offset) * 0.6;
    ref.current.rotation.y = t * 0.5 + offset;
    ref.current.rotation.z = Math.sin(t * 0.8 + offset) * 0.4;
  });

  return (
    <mesh ref={ref} position={pos} scale={s}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial
        color="#ff6b8a"
        emissive="#ff2255"
        emissiveIntensity={0.6}
        transparent
        opacity={0.65}
      />
    </mesh>
  );
}

function RosePetals3D() {
  const petals = useMemo(
    () =>
      Array.from({ length: 20 }).map(() => ({
        pos: [
          (Math.random() - 0.5) * 4,
          3 + Math.random() * 3,
          (Math.random() - 0.5) * 4,
        ] as [number, number, number],
        sp: 0.15 + Math.random() * 0.35,
        rot: 0.4 + Math.random() * 0.8,
      })),
    []
  );

  return (
    <>
      {petals.map((p, i) => (
        <FallingPetal key={i} {...p} />
      ))}
    </>
  );
}

function FallingPetal({
  pos,
  sp,
  rot,
}: {
  pos: [number, number, number];
  sp: number;
  rot: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.position.y = ((pos[1] - t * sp * 0.3) % 5) + 1;
    ref.current.position.x = pos[0] + Math.sin(t * 0.4) * 0.4;
    ref.current.rotation.x = t * rot;
    ref.current.rotation.z = t * rot * 0.6;
  });

  return (
    <mesh ref={ref} position={pos}>
      <planeGeometry args={[0.1, 0.15]} />
      <meshStandardMaterial
        color="#e85580"
        emissive="#cc2255"
        emissiveIntensity={0.2}
        side={THREE.DoubleSide}
        transparent
        opacity={0.55}
      />
    </mesh>
  );
}

const DancingCouple3D = () => {
  return (
    <section className="relative py-20 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,hsl(340,60%,12%),hsl(340,30%,5%))]" />

      <motion.div
        className="relative z-10 text-center mb-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="font-cursive text-gold text-xl mb-3">Dance with Me</p>
        <h2 className="font-elegant text-4xl md:text-5xl text-foreground">
          Our Eternal Waltz
        </h2>
      </motion.div>

      <motion.div
        className="relative z-10 w-full h-[500px] md:h-[650px] max-w-4xl mx-auto"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <Canvas camera={{ position: [0, 2.2, 4.5], fov: 40 }}>
          <fog attach="fog" args={["#1a0a15", 5, 12]} />
          <ambientLight intensity={0.25} color="#ffaacc" />
          <pointLight position={[3, 4, 2]} intensity={1.5} color="#ffcc88" castShadow />
          <pointLight position={[-3, 3, -1]} intensity={0.8} color="#ff6699" />
          <spotLight
            position={[0, 6, 0]}
            intensity={1.2}
            color="#fff5ee"
            angle={0.4}
            penumbra={0.6}
            castShadow
          />
          <pointLight position={[0, 0.5, 3]} intensity={0.3} color="#ffddee" />

          <CoupleGroup />
          <FloatingHearts3D />
          <RosePetals3D />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            maxPolarAngle={Math.PI / 2.1}
            minPolarAngle={Math.PI / 5}
          />
        </Canvas>
      </motion.div>
    </section>
  );
};

export default DancingCouple3D;
