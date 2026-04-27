"use client";

import React from "react";
import { motion } from "framer-motion";
import { useCrisis } from "@/context/CrisisContext";
import { Shield, Home, Briefcase } from "lucide-react";

const DEPARTMENTS = [
  {
    name: "Security",
    icon: Shield,
    instructions: [
      "Secure all exits and entry points.",
      "Direct emergency services to Wing B.",
      "Monitor CCTV for floor 4 clearance.",
    ],
  },
  {
    name: "Housekeeping",
    icon: Home,
    instructions: [
      "Account for all staff on floor 4.",
      "Assist guests in hallways to exits.",
      "Clear stairwell obstructions.",
    ],
  },
  {
    name: "Front Desk",
    icon: Briefcase,
    instructions: [
      "Prepare guest manifest for arrival.",
      "Divert incoming calls to emergency line.",
      "Brief incoming guest arrivals at entrance.",
    ],
  },
];

const DepartmentInstructions = () => {
  const { isCrisisActive } = useCrisis();

  if (!isCrisisActive) return null;

  return (
    <div className="max-w-7xl mx-auto px-6 mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
      {DEPARTMENTS.map((dept, idx) => (
        <motion.div
          key={dept.name}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 + idx * 0.1 }}
          className="glass-dark p-8 rounded-3xl relative overflow-hidden group"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-white/10 transition-colors">
              <dept.icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-white tracking-tight">{dept.name}</h4>
              <div className="flex items-center gap-1">
                <div className="w-1 h-1 rounded-full bg-teal animate-pulse" />
                <span className="text-[10px] text-teal font-black uppercase tracking-widest shimmer">AI Generated</span>
              </div>
            </div>
          </div>

          <ul className="space-y-4">
            {dept.instructions.map((instruction, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 + idx * 0.1 + i * 0.1 }}
                className="flex gap-3 text-sm text-white/70 leading-relaxed"
              >
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white/20 shrink-0" />
                {instruction}
              </motion.li>
            ))}
          </ul>

          <div className="absolute top-0 right-0 p-4 opacity-5">
            <dept.icon className="w-24 h-24 text-white" />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default DepartmentInstructions;
