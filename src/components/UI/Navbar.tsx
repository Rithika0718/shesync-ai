"use client";

import React from "react";
import { Shield } from "lucide-react";
import { useCrisis } from "@/context/CrisisContext";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const { isCrisisActive } = useCrisis();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass px-6 py-3 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className={cn(
            "p-2 rounded-xl transition-colors duration-500",
            isCrisisActive ? "bg-emergency/20" : "bg-teal/20"
          )}>
            <Shield className={cn(
              "w-6 h-6 transition-colors duration-500",
              isCrisisActive ? "text-emergency" : "text-teal"
            )} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              CrisisSync AI
            </h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-medium">
              AI-Powered Emergency Response
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className={cn(
                "w-2 h-2 rounded-full animate-pulse",
                isCrisisActive ? "bg-emergency" : "bg-green-500"
              )} />
              <span className="text-xs font-semibold text-white/80 uppercase tracking-widest">
                {isCrisisActive ? "Crisis Mode Active" : "System Online"}
              </span>
            </div>
            <div className="h-4 w-[1px] bg-white/20" />
            <div className="text-right">
              <span className="block text-[10px] text-white/40 uppercase tracking-tighter">Current Location</span>
              <span className="text-sm font-medium text-white">Grand Horizon Hotel</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
