"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useCrisis } from "@/context/CrisisContext";
import { Users, Send, MessageSquare, Clock, LucideIcon } from "lucide-react";

const StatCard = ({ label, value, icon: Icon, delay = 0 }: { label: string; value: number | string; icon: LucideIcon; delay?: number }) => {
  const [displayValue, setDisplayValue] = useState(0);
  
  useEffect(() => {
    if (typeof value === "number") {
      const duration = 2000;
      const start = 0;
      const end = value;
      let startTime: number | null = null;

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        setDisplayValue(Math.floor(progress * (end - start) + start));
        if (progress < 1) requestAnimationFrame(animate);
      };

      requestAnimationFrame(animate);
    }
  }, [value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass-dark p-6 rounded-2xl flex flex-col gap-4 border-l-4 border-l-teal relative overflow-hidden group"
    >
      <div className="flex items-center justify-between">
        <div className="p-3 bg-teal/10 rounded-xl group-hover:bg-teal/20 transition-colors">
          <Icon className="w-6 h-6 text-teal" />
        </div>
        <div className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Real-time</div>
      </div>
      
      <div>
        <div className="text-3xl font-black text-white tracking-tighter">
          {typeof value === "number" ? displayValue : value}
        </div>
        <div className="text-xs text-white/50 font-medium uppercase tracking-wider mt-1">{label}</div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
};

const Dashboard = () => {
  const { isCrisisActive, stats } = useCrisis();

  if (!isCrisisActive) return null;

  return (
    <div className="w-full max-w-7xl mx-auto px-6 mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard label="Alerts Sent" value={stats.alertsSent} icon={Send} delay={0.1} />
      <StatCard label="Staff Notified" value={stats.staffNotified} icon={Users} delay={0.2} />
      <StatCard label="Guests Responded" value={stats.guestsResponded} icon={MessageSquare} delay={0.3} />
      <StatCard label="Avg Response Time" value={stats.avgResponseTime} icon={Clock} delay={0.4} />
    </div>
  );
};

export default Dashboard;
