"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere, Line } from "@react-three/drei";
import * as THREE from "three";
import { useCrisis } from "@/context/CrisisContext";

const HOTEL_LOCATIONS = [
  [1.2, 0.5, 0.8],
  [-0.8, -1.2, 0.5],
  [0.5, 1.1, -1.0],
  [-1.1, 0.6, -0.9],
  [1.4, -0.3, -0.4],
];

const Globe = () => {
  const globeRef = useRef<THREE.Group>(null);
  const { isCrisisActive } = useCrisis();

  useFrame((state, delta) => {
    if (globeRef.current) {
      const rotationSpeed = isCrisisActive ? 0.8 : 0.15;
      globeRef.current.rotation.y += delta * rotationSpeed;
    }
  });

  const pins = useMemo(() => {
    return HOTEL_LOCATIONS.map((pos, i) => (
      <mesh key={i} position={new THREE.Vector3(...pos).normalize().multiplyScalar(2.05)}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshBasicMaterial color={isCrisisActive ? "#C1121F" : "#00B4D8"} />
        <pointLight intensity={2} distance={0.5} color={isCrisisActive ? "#FF0000" : "#00B4D8"} />
      </mesh>
    ));
  }, [isCrisisActive]);

  return (
    <group ref={globeRef}>
      {/* Main Globe */}
      <Sphere args={[2, 64, 64]}>
        <meshStandardMaterial
          color="#0a121d"
          metalness={0.9}
          roughness={0.1}
          wireframe={false}
          emissive={isCrisisActive ? "#200000" : "#000510"}
          emissiveIntensity={1}
        />
      </Sphere>

      {/* Grid Lines */}
      <Sphere args={[2.01, 32, 32]}>
        <meshBasicMaterial
          color={isCrisisActive ? "#C1121F" : "#00B4D8"}
          wireframe
          transparent
          opacity={0.15}
        />
      </Sphere>

      {/* Pins and Glows */}
      {pins}

      {/* Animated Connecting Lines (Simulated) */}
      {HOTEL_LOCATIONS.map((pos, i) => {
        const nextPos = HOTEL_LOCATIONS[(i + 1) % HOTEL_LOCATIONS.length];
        const start = new THREE.Vector3(...pos).normalize().multiplyScalar(2.05);
        const end = new THREE.Vector3(...nextPos).normalize().multiplyScalar(2.05);
        
        // Simple curved line simulation
        const points = [];
        for (let j = 0; j <= 10; j++) {
          const t = j / 10;
          const p = new THREE.Vector3().lerpVectors(start, end, t).normalize().multiplyScalar(2.05 + Math.sin(t * Math.PI) * 0.2);
          points.push(p);
        }

        return (
          <Line
            key={i}
            points={points}
            color={isCrisisActive ? "#FF4D4D" : "#00E5FF"}
            lineWidth={1}
            transparent
            opacity={0.3}
          />
        );
      })}
    </group>
  );
};

export default Globe;
