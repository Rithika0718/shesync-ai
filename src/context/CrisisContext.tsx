"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type EmergencyType = "fire" | "medical" | "security" | "flood" | null;

interface CrisisContextType {
  isCrisisActive: boolean;
  emergencyType: EmergencyType;
  selectedFloors: string[];
  activateCrisis: (type: EmergencyType, floors: string[]) => void;
  deactivateCrisis: () => void;
  stats: {
    alertsSent: number;
    staffNotified: number;
    guestsResponded: number;
    avgResponseTime: string;
  };
  getFormattedFloors: () => string;
}

const CrisisContext = createContext<CrisisContextType | undefined>(undefined);

export const CrisisProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isCrisisActive, setIsCrisisActive] = useState(false);
  const [emergencyType, setEmergencyType] = useState<EmergencyType>(null);
  const [selectedFloors, setSelectedFloors] = useState<string[]>([]);
  const [stats, setStats] = useState({
    alertsSent: 0,
    staffNotified: 0,
    guestsResponded: 0,
    avgResponseTime: "1.2 min",
  });

  const activateCrisis = (type: EmergencyType, floors: string[]) => {
    setIsCrisisActive(true);
    setEmergencyType(type);
    setSelectedFloors(floors);
    // Start incrementing stats for dramatic effect
    setStats({
      alertsSent: 247,
      staffNotified: 38,
      guestsResponded: 189,
      avgResponseTime: "1.2 min",
    });
  };

  const deactivateCrisis = () => {
    setIsCrisisActive(false);
    setEmergencyType(null);
    setSelectedFloors([]);
    setStats({
      alertsSent: 0,
      staffNotified: 0,
      guestsResponded: 0,
      avgResponseTime: "1.2 min",
    });
  };

  const getFormattedFloors = () => {
    if (!selectedFloors || !Array.isArray(selectedFloors) || selectedFloors.length === 0) {
      return "No Floors Selected";
    }
    if (selectedFloors.includes("All Floors") || selectedFloors.length >= 11) {
      return "Entire Building";
    }
    if (selectedFloors.length === 1) return selectedFloors[0];
    return selectedFloors.join(", ");
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        deactivateCrisis();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isCrisisActive) {
      document.title = "CRISIS ACTIVE — CrisisSync AI";
    } else {
      document.title = "CrisisSync AI — Command Center";
    }
  }, [isCrisisActive]);

  return (
    <CrisisContext.Provider
      value={{
        isCrisisActive,
        emergencyType,
        selectedFloors,
        activateCrisis,
        deactivateCrisis,
        stats,
        getFormattedFloors,
      }}
    >
      {children}
    </CrisisContext.Provider>
  );
};

export const useCrisis = () => {
  const context = useContext(CrisisContext);
  if (context === undefined) {
    throw new Error("useCrisis must be used within a CrisisProvider");
  }
  return context;
};
