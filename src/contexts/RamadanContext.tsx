// import React, { createContext, useContext } from "react";
// import { useRamadanData } from "@/hooks/useRamadanData";

// type RamadanContextType = ReturnType<typeof useRamadanData>;

// const RamadanContext = createContext<RamadanContextType | null>(null);

// export const RamadanProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const data = useRamadanData();
//   return <RamadanContext.Provider value={data}>{children}</RamadanContext.Provider>;
// };


// export const useRamadan = () => {
//   const ctx = useContext(RamadanContext);
//   if (!ctx) throw new Error("useRamadan must be used within RamadanProvider");
//   return ctx;
// };


import React, { createContext, useContext } from "react";
import { useRamadanData, DayData, NightChecklist } from "@/hooks/useRamadanData";

type RamadanContextType = ReturnType<typeof useRamadanData>;

const RamadanContext = createContext<RamadanContextType | null>(null);

export const RamadanProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const data = useRamadanData();
  return <RamadanContext.Provider value={data}>{children}</RamadanContext.Provider>;
};

export const useRamadan = () => {
  const ctx = useContext(RamadanContext);
  if (!ctx) throw new Error("useRamadan must be used within RamadanProvider");
  return ctx;
};