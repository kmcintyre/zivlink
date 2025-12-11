"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, ContactShadows, Stars } from "@react-three/drei";
import * as THREE from "three";

// --- Types ---
type LinkData = {
  title: string;
  url: string;
  color: string;
};

// --- Mock Data ---
const LINKS: LinkData[] = [
  { title: "GitHub", url: "https://github.com", color: "#333" },
  { title: "Twitter", url: "https://twitter.com", color: "#1DA1F2" },
  { title: "Portfolio", url: "https://myportfolio.com", color: "#ff00cc" },
  { title: "LinkedIn", url: "https://linkedin.com", color: "#0077b5" },
  { title: "Instagram", url: "https://instagram.com", color: "#E1306C" },
];

// --- LinkCard Component ---
interface LinkCardProps {
  data: LinkData;
  position: [number, number, number];
  rotation: [number, number, number];
}

const LinkCard: React.FC<LinkCardProps> = ({ data, position, rotation }) => {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Smooth hover animation using lerp
    const targetScale = hovered ? 1.2 : 1;
    const targetZ = hovered ? position[2] + 0.5 : position[2];

    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 10);
    
    // Lerp position for Z-axis movement
    meshRef.current.position.z = THREE.MathUtils.lerp(
      meshRef.current.position.z,
      targetZ,
      delta * 10
    );
  });

  const handleClick = () => {
    window.open(data.url, "_blank");
  };

  return (
    <group
      ref={meshRef}
      position={position}
      rotation={rotation}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
        setHovered(true);
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
        setHovered(false);
      }}
      onClick={handleClick}
    >
      {/* Card Background */}
      <mesh>
        <boxGeometry args={[3, 1, 0.2]} />
        <meshStandardMaterial
          color={data.color}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Text Label */}
      <Text
        position={[0, 0, 0.11]} // Slightly in front of the card
        fontSize={0.4}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {data.title}
      </Text>
    </group>
  );
};

// --- Main Scene Component ---
const SceneContent = () => {
  // Fanout Math Configuration
  const radius = 6;
  const totalAngle = Math.PI / 2; // 90 degrees spread
  const yOffset = -2;

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <spotLight
        position={[10, 10, 10]}
        angle={0.3}
        penumbra={1}
        intensity={2}
        color="#ff00cc"
      />
      <spotLight
        position={[-10, 10, 10]}
        angle={0.3}
        penumbra={1}
        intensity={2}
        color="#00ffff"
      />
      <pointLight position={[0, 0, 5]} intensity={1} />

      {/* Atmosphere */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <ContactShadows
        position={[0, -4, 0]}
        opacity={0.5}
        scale={20}
        blur={2}
        far={4.5}
      />

      {/* Cards */}
      <group position={[0, 0, 0]}>
        {LINKS.map((link, i) => {
          // Calculate position on the arc
          const count = LINKS.length;
          // Map index to angle: centered around 0
          // i=0 -> -angle/2, i=last -> angle/2
          const angleStep = totalAngle / (count - 1 || 1);
          const angle = -totalAngle / 2 + i * angleStep;

          // Polar to Cartesian coordinates
          // x = r * sin(angle)
          // y = r * cos(angle)
          // We want the arc to be concave or convex? Usually fanout is like holding cards.
          // Let's try: x based on sin(angle), y based on cos(angle) but offset down.
          
          const x = radius * Math.sin(angle);
          const y = radius * Math.cos(angle) + yOffset - radius; // Shift down so the top of arc is near center
          
          // Rotation: cards should face the center or be perpendicular to the radius
          // To face camera but rotate with arc: z rotation = -angle
          const rotation: [number, number, number] = [0, 0, -angle];

          return (
            <LinkCard
              key={link.title}
              data={link}
              position={[x, y, 0]}
              rotation={rotation}
            />
          );
        })}
      </group>
    </>
  );
};

export default function ZivScene() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <SceneContent />
      </Canvas>
    </div>
  );
}
