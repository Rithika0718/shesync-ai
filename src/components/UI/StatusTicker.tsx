"use client";

import React from "react";
import { motion } from "framer-motion";
import { useCrisis } from "@/context/CrisisContext";
import { AlertTriangle, Activity, MapPin, Users, Shield } from "lucide-react";

const FEED_ITEMS = [
  { icon: AlertTriangle, text: "Fire detected — Floor 4 Wing B", color: "text-emergency" },
  { icon: Shield, text: "Security team deployed to sector 7", color: "text-teal" },
  { icon: Users, text: "247 guests alerted via broadcast", color: "text-white" },
  { icon: Activity, text: "AI support active — 12 guests connected", color: "text-teal" },
  { icon: MapPin, text: "Medical team moving to Floor 2", color: "text-gold" },
  { icon: Shield, text: "Evacuation routes confirmed clear", color: "text-green-500" },
];

const StatusTicker = () => {
  const { isCrisisActive, getFormattedFloors } = useCrisis();

  if (!isCrisisActive) return null;

  const dynamicItem = { 
    icon: AlertTriangle, 
    text: `Emergency Activated for ${getFormattedFloors()}`, 
    color: "text-emergency" 
  };

  const feedItems = [dynamicItem, ...FEED_ITEMS];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-navy-dark/80 backdrop-blur-md border-t border-white/10 h-12 flex items-center overflow-hidden">
      <div className="flex items-center gap-4 px-6 h-full bg-emergency/20 border-r border-white/10">
        <Activity className="w-4 h-4 text-emergency animate-pulse" />
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Live Feed</span>
      </div>

      <div className="relative flex-1 h-full flex items-center overflow-hidden">
        <motion.div
          animate={{ x: ["100%", "-100%"] }}
          transition={{
            repeat: Infinity,
            duration: 30,
            ease: "linear",
          }}
          className="flex items-center gap-12 whitespace-nowrap px-12"
        >
          {[...feedItems, ...feedItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <item.icon className={`w-3 h-3 ${item.color}`} />
              <span className="text-xs font-bold text-white/80 uppercase tracking-wider">
                {item.text}
              </span>
              <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
            </div>
          ))}
        </motion.div>
      </div>
      
      <div className="hidden md:flex items-center gap-4 px-6 h-full border-l border-white/10 bg-black/40">
        <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">System Status</span>
        <div className="flex gap-1">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-1 h-4 bg-teal/40 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatusTicker;
