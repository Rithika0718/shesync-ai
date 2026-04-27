"use client";

import React, { useState } from "react";
import { Flame, Cross, ShieldAlert, Waves } from "lucide-react";
import { motion } from "framer-motion";
import { useCrisis } from "@/context/CrisisContext";
import { cn } from "@/lib/utils";

const EMERGENCY_TYPES = [
  {
    id: "fire",
    name: "Fire",
    icon: Flame,
    color: "emergency",
    glow: "rgba(193, 18, 31, 0.5)",
  },
  {
    id: "medical",
    name: "Medical",
    icon: Cross,
    color: "teal",
    glow: "rgba(0, 180, 216, 0.5)",
  },
  {
    id: "security",
    name: "Security Threat",
    icon: ShieldAlert,
    color: "gold",
    glow: "rgba(212, 175, 55, 0.5)",
  },
  {
    id: "flood",
    name: "Flood",
    icon: Waves,
    color: "teal",
    glow: "rgba(0, 180, 216, 0.5)",
  },
] as const;

const FLOORS = ["Ground", "Floor 1", "Floor 2", "Floor 3", "Floor 4", "Floor 5", "Floor 6", "Floor 7", "Floor 8", "Floor 9", "Floor 10", "All Floors"];

const EmergencyCards = () => {
  const { isCrisisActive, activateCrisis } = useCrisis();
  const [selected, setSelected] = useState<typeof EMERGENCY_TYPES[number]["id"] | null>(null);
  const [selectedFloors, setSelectedFloors] = useState<string[]>([]);

  const toggleFloor = (floor: string) => {
    if (floor === "All Floors") {
      setSelectedFloors(selectedFloors.includes("All Floors") ? [] : ["All Floors"]);
      return;
    }

    let newFloors = selectedFloors.filter(f => f !== "All Floors");
    if (newFloors.includes(floor)) {
      newFloors = newFloors.filter(f => f !== floor);
    } else {
      newFloors = [...newFloors, floor];
    }
    setSelectedFloors(newFloors);
  };

  if (isCrisisActive) return null;

  return (
    <div className="flex flex-col items-center gap-12 w-full max-w-5xl mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h2 className="text-4xl font-bold text-white tracking-tight">
          Select Emergency Type
        </h2>
        <p className="text-white/50 max-w-md mx-auto">
          Choose the incident category to initiate immediate AI-powered response protocols.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {EMERGENCY_TYPES.map((type, idx) => {
          const Icon = type.icon;
          const isSelected = selected === type.id;

          return (
            <motion.div
              key={type.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                rotateX: -5, 
                rotateY: 5,
                transition: { duration: 0.2 }
              }}
              onClick={() => setSelected(type.id)}
              className={cn(
                "relative group cursor-pointer p-8 rounded-3xl transition-all duration-500",
                "glass border-2",
                isSelected 
                  ? `border-${type.color} bg-${type.color}/10 shadow-[0_0_30px_${type.glow}]` 
                  : "border-white/5 hover:border-white/20"
              )}
              style={{
                perspective: "1000px",
                transformStyle: "preserve-3d"
              }}
            >
              <div className="relative z-10 flex flex-col items-center gap-6">
                <div className={cn(
                  "p-4 rounded-2xl transition-all duration-500",
                  isSelected ? `bg-${type.color}/20` : "bg-white/5 group-hover:bg-white/10"
                )}>
                  <Icon className={cn(
                    "w-10 h-10 transition-all duration-500",
                    isSelected ? `text-${type.color}` : "text-white/40 group-hover:text-white/80"
                  )} />
                </div>
                <h3 className={cn(
                  "font-bold text-lg tracking-wide transition-colors",
                  isSelected ? "text-white" : "text-white/60 group-hover:text-white"
                )}>
                  {type.name}
                </h3>
              </div>
              
              <div className={cn(
                "absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
                `bg-gradient-to-br from-${type.color}/5 to-transparent`
              )} />
            </motion.div>
          );
        })}
      </div>

      {/* Floor Selection Module */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full space-y-6"
      >
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white tracking-tight">Select Target Floor</h3>
          <p className="text-white/30 text-sm mt-1">Identify the specific zones requiring immediate attention</p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {FLOORS.map((floor, idx) => (
            <motion.button
              key={floor}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + idx * 0.05 }}
              whileHover={{ y: -5 }}
              onClick={() => toggleFloor(floor)}
              className={cn(
                "glass py-3 px-2 rounded-xl text-xs font-bold transition-all duration-300 border",
                selectedFloors.includes(floor)
                  ? "border-emergency bg-emergency/20 text-white shadow-[0_0_15px_rgba(193,18,31,0.4)]"
                  : "border-white/5 text-white/50 hover:border-white/20 hover:text-white"
              )}
            >
              {floor}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => selected && selectedFloors.length > 0 && activateCrisis(selected, selectedFloors)}
        disabled={!selected || selectedFloors.length === 0}
        className={cn(
          "relative mt-8 px-12 py-5 rounded-2xl font-black text-lg tracking-[0.2em] uppercase transition-all duration-500 overflow-hidden",
          selected && selectedFloors.length > 0
            ? "bg-emergency text-white shadow-[0_0_40px_rgba(193,18,31,0.6)] cursor-pointer" 
            : "bg-white/5 text-white/20 cursor-not-allowed"
        )}
      >
        <span className="relative z-10">Activate Crisis Mode</span>
        {selected && selectedFloors.length > 0 && (
          <motion.div 
            initial={{ left: "-100%" }}
            animate={{ left: "100%" }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 bottom-0 w-20 bg-white/20 skew-x-12"
          />
        )}
      </motion.button>
    </div>
  );
};

export default EmergencyCards;
