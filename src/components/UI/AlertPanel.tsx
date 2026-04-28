"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useCrisis } from "@/context/CrisisContext";
import { Languages, ShieldAlert, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const AlertPanel = () => {
  const { isCrisisActive, emergencyType, getFormattedFloors } = useCrisis();
  const [activeTab, setActiveTab] = useState<string>("English");
  const [progress, setProgress] = useState(0);
  const [displayText, setDisplayText] = useState("");

  const getAlertText = useCallback((lang: string) => {
    const floors = getFormattedFloors();
    const type = emergencyType || "emergency";
    
    const alerts: Record<string, string> = {
      English: `${type.toUpperCase()} ALERT: ${type === 'fire' ? 'A fire has been detected' : type === 'medical' ? 'A medical emergency has been reported' : type === 'security' ? 'A security threat has been identified' : 'A flood warning has been issued'} on ${floors}. Please follow emergency protocols immediately.`,
      Hindi: `${floors} पर ${type === 'fire' ? 'आग' : type === 'medical' ? 'चिकित्सा आपातकाल' : type === 'security' ? 'सुरक्षा खतरा' : 'बाढ़ की चेतावनी'} का पता चला है। कृपया तुरंत आपातकालीन प्रोटोकॉल का पालन करें।`,
      French: `ALERTE ${type.toUpperCase()} : Un(e) ${type === 'fire' ? 'incendie' : type === 'medical' ? 'urgence médicale' : type === 'security' ? 'menace à la sécurité' : 'alerte inondation'} a été détecté(e) sur ${floors}. Veuillez suivre les protocoles d'urgence immédiatement.`,
      Arabic: `تنبيه ${type.toUpperCase()}: تم اكتشاف ${type === 'fire' ? 'حريق' : type === 'medical' ? 'حالة طوارئ طبية' : type === 'security' ? 'تهديد أمني' : 'تحذير من فيضان'} في ${floors}. يرجى اتباع بروتوكولات الطوارئ على الفور.`,
      Spanish: `ALERTA DE ${type.toUpperCase()}: Se ha detectado ${type === 'fire' ? 'un incendio' : type === 'medical' ? 'una emergencia médica' : type === 'security' ? 'una amenaza de seguridad' : 'una advertencia de inundación'} en ${floors}. Por favor siga los protocolos de emergencia de inmediato.`,
      Japanese: `${floors}で${type === 'fire' ? '火災' : type === 'medical' ? '医療緊急事態' : type === 'security' ? 'セキュリティ上の脅威' : '洪水警報'}が検出されました。すぐに緊急プロトコルに従ってください。`,
    };

    return alerts[lang] || alerts['English'];
  }, [emergencyType, getFormattedFloors]);

  const languages = ["English", "Hindi", "French", "Arabic", "Spanish", "Japanese"];

  useEffect(() => {
    if (isCrisisActive) {
      const interval = setInterval(() => {
        setProgress(prev => (prev < 100 ? prev + 1 : 100));
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isCrisisActive]);

  useEffect(() => {
    // Typing effect animation
    let i = 0;
    const text = getAlertText(activeTab);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDisplayText("");
    const timer = setInterval(() => {
      setDisplayText(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(timer);
    }, 15);
    return () => clearInterval(timer);
  }, [activeTab, emergencyType, isCrisisActive, getAlertText]);

  if (!isCrisisActive) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto px-6 mt-12"
    >
      <div className="glass-dark rounded-3xl overflow-hidden border-t-2 border-t-emergency">
        <div className="p-8 space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emergency/20 rounded-xl">
                <ShieldAlert className="w-6 h-6 text-emergency" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight uppercase">Emergency Broadcast</h3>
                <p className="text-xs text-white/40 font-medium">Multilingual AI-Generated Alert</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
              <Languages className="w-4 h-4 text-teal" />
              <span className="text-xs font-bold text-white/80">6 Languages Active</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {languages.map((lang) => (
              <button
                key={lang}
                onClick={() => setActiveTab(lang)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300",
                  activeTab === lang 
                    ? "bg-emergency text-white shadow-lg shadow-emergency/20" 
                    : "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white/60"
                )}
              >
                {lang}
              </button>
            ))}
          </div>

          <div className="relative min-h-[120px] bg-black/40 rounded-2xl p-6 border border-white/5 font-mono text-sm leading-relaxed text-white/90">
            <span className="text-emergency mr-2 font-black">[{activeTab.toUpperCase()}]</span>
            {displayText}
            <motion.span 
              animate={{ opacity: [0, 1] }} 
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block w-2 h-4 bg-emergency ml-1 align-middle"
            />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-end">
              <span className="text-xs font-bold text-white/40 uppercase tracking-widest">Broadcasting Status</span>
              <span className="text-sm font-black text-teal">{progress}%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-emergency to-teal shadow-[0_0_10px_rgba(0,180,216,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center gap-2 text-[10px] text-white/30 font-bold uppercase">
              <CheckCircle2 className="w-3 h-3 text-teal" />
              Sent to 4,281 Guest Devices via SMS/WhatsApp
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AlertPanel;
