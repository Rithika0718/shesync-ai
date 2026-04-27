"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Float, PerspectiveCamera, Environment } from "@react-three/drei";
import Globe from "./Globe";
import { useCrisis } from "@/context/CrisisContext";

const Scene = () => {
  const { isCrisisActive } = useCrisis();

  return (
    <div className="fixed inset-0 -z-10 bg-navy-dark">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />
        <Suspense fallback={null}>
          <ambientLight intensity={isCrisisActive ? 0.2 : 0.5} />
          <pointLight position={[10, 10, 10]} intensity={isCrisisActive ? 0.5 : 1} color={isCrisisActive ? "#FF0000" : "#00B4D8"} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00B4D8" />
          
          <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            <Globe />
          </Float>

          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          
          {/* Floating Particles */}
          <group rotation={[0, 0, Math.PI / 4]}>
            <Stars radius={50} depth={20} count={2000} factor={2} saturation={0} fade speed={2} />
          </group>

          <Environment preset="city" />
        </Suspense>
        
        {/* Dynamic Background Pulse */}
        {isCrisisActive && (
          <fog attach="fog" args={["#200000", 5, 15]} />
        )}
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate 
          autoRotateSpeed={isCrisisActive ? 4 : 0.5} 
        />
      </Canvas>

      {/* CSS Pulse Overlay for Crisis Mode */}
      {isCrisisActive && (
        <div className="absolute inset-0 pointer-events-none bg-emergency/5 animate-pulse transition-all duration-1000" />
      )}
    </div>
  );
};

export default Scene;
