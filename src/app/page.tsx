"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCrisis } from "@/context/CrisisContext";
import Scene from "@/components/Three/Scene";
import Navbar from "@/components/UI/Navbar";
import EmergencyCards from "@/components/UI/EmergencyCards";
import Dashboard from "@/components/UI/Dashboard";
import AlertPanel from "@/components/UI/AlertPanel";
import DepartmentInstructions from "@/components/UI/DepartmentInstructions";
import ChatWidget from "@/components/UI/ChatWidget";
import StatusTicker from "@/components/UI/StatusTicker";
import { Power } from "lucide-react";

export default function Home() {
  const { isCrisisActive, deactivateCrisis, activateCrisis } = useCrisis();
  const [showFlash, setShowFlash] = useState(false);

  // Trigger flash on activation
  useEffect(() => {
    if (isCrisisActive) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowFlash(true);
      const timer = setTimeout(() => setShowFlash(false), 500);
      return () => clearTimeout(timer);
    }
  }, [isCrisisActive]);

  return (
    <main className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center">
      {/* 3D Background */}
      <Scene />

      {/* Cinematic Flash */}
      <AnimatePresence>
        {showFlash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-emergency pointer-events-none"
          />
        )}
      </AnimatePresence>

      <Navbar />

      <div className="relative z-10 w-full pt-24 pb-32 flex flex-col items-center justify-center">
        <EmergencyCards />

        <AnimatePresence>
          {isCrisisActive && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full space-y-12"
            >
              <Dashboard />
              <div className="grid grid-cols-1 lg:grid-cols-1 gap-12 max-w-7xl mx-auto w-full">
                <AlertPanel />
                <DepartmentInstructions />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ChatWidget />
      <StatusTicker />

      {/* Control Buttons (Floating) */}
      <div className="fixed bottom-6 left-6 z-50 flex gap-4">
        {!isCrisisActive && (
          <button
            onClick={() => activateCrisis("fire", ["All Floors"])}
            className="glass px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-white/50 hover:text-white hover:bg-white/10 transition-all"
          >
            Demo Mode
          </button>
        )}
        {isCrisisActive && (
          <button
            onClick={deactivateCrisis}
            className="bg-navy/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-emergency flex items-center gap-2 hover:bg-emergency hover:text-white transition-all shadow-2xl"
          >
            <Power className="w-3 h-3" />
            Deactivate
          </button>
        )}
      </div>
    </main>
  );
}
