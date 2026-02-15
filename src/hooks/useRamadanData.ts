// import { useState, useCallback, useEffect } from "react";

// export interface PrayerData {
//   fajr: boolean;
//   dhuhr: boolean;
//   asr: boolean;
//   maghrib: boolean;
//   isha: boolean;
//   taraweeh: boolean;
//   tahajjud: boolean;
//   nawafil: boolean;
//   fajrTime: string;
//   dhuhrTime: string;
//   asrTime: string;
//   maghribTime: string;
//   ishaTime: string;
//   taraweehTime: string;
//   tahajjudTime: string;
//   nawafilTime: string;
//   fasting: boolean;
// }

// export interface ReflectionData {
//   duas: string;
//   habits: string;
//   patience: string;
//   gratitude: string;
//   emaan: "Low" | "Medium" | "High";
// }

// export interface ChecklistData {
//   surahYaseen: boolean;
//   tasbeehFatima: boolean;
//   ayatulKursi: boolean;
//   duaUmmah: boolean;
//   duaPalestine: boolean;
//   istighfarCount: number;
//   goodDeed: string;
// }

// export interface HabitsData {
//   avoidLying: boolean;
//   avoidMusic: boolean;
//   avoidGossiping: boolean;
//   avoidPhone: boolean;
//   avoidUnhealthyFood: boolean;
//   avoidNeglectingSleep: boolean;
// }

// export interface DayData {
//   prayers: PrayerData;
//   reflections: ReflectionData;
//   checklist: ChecklistData;
//   habits: HabitsData;
// }

// const defaultPrayers: PrayerData = {
//   fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false,
//   taraweeh: false, tahajjud: false, nawafil: false,
//   fajrTime: "", dhuhrTime: "", asrTime: "", maghribTime: "", ishaTime: "",
//   taraweehTime: "", tahajjudTime: "", nawafilTime: "",
//   fasting: false,
// };

// const defaultReflections: ReflectionData = {
//   duas: "", habits: "", patience: "", gratitude: "", emaan: "Medium",
// };

// const defaultChecklist: ChecklistData = {
//   surahYaseen: false, tasbeehFatima: false, ayatulKursi: false,
//   duaUmmah: false, duaPalestine: false, istighfarCount: 0, goodDeed: "",
// };

// const defaultHabits: HabitsData = {
//   avoidLying: false, avoidMusic: false, avoidGossiping: false,
//   avoidPhone: false, avoidUnhealthyFood: false, avoidNeglectingSleep: false,
// };

// const defaultDay: DayData = {
//   prayers: defaultPrayers,
//   reflections: defaultReflections,
//   checklist: defaultChecklist,
//   habits: defaultHabits,
// };

// export function getDateString(date: Date): string {
//   return date.toISOString().split("T")[0];
// }

// export function useRamadanData() {
//   const [currentDate, setCurrentDate] = useState<Date>(new Date());
//   const dateStr = getDateString(currentDate);

//   const loadAllData = useCallback((): Record<string, DayData> => {
//     try {
//       const raw = localStorage.getItem("ramadanData");
//       return raw ? JSON.parse(raw) : {};
//     } catch { return {}; }
//   }, []);

//   const [allData, setAllData] = useState<Record<string, DayData>>(loadAllData);

//   const dayData: DayData = allData[dateStr] || { ...defaultDay };

//   const updateDayData = useCallback((updater: (prev: DayData) => DayData) => {
//     setAllData(prev => {
//       const current = prev[dateStr] || { ...defaultDay, prayers: { ...defaultPrayers }, reflections: { ...defaultReflections }, checklist: { ...defaultChecklist }, habits: { ...defaultHabits } };
//       const updated = { ...prev, [dateStr]: updater(current) };
//       localStorage.setItem("ramadanData", JSON.stringify(updated));
//       return updated;
//     });
//   }, [dateStr]);

//   const goToPrevDay = () => setCurrentDate(d => new Date(d.getTime() - 86400000));
//   const goToNextDay = () => setCurrentDate(d => new Date(d.getTime() + 86400000));
//   const goToToday = () => setCurrentDate(new Date());

//   // Calculate progress for a given day
//   const getDayProgress = useCallback((data: DayData): number => {
//     let total = 0, done = 0;
//     // Prayers (8 prayers + fasting)
//     const p = data.prayers;
//     const prayerKeys: (keyof PrayerData)[] = ["fajr", "dhuhr", "asr", "maghrib", "isha", "taraweeh", "tahajjud", "nawafil", "fasting"];
//     prayerKeys.forEach(k => { total++; if (p[k]) done++; });
//     // Checklist (5 booleans + istighfar target)
//     const c = data.checklist;
//     const checkKeys: (keyof ChecklistData)[] = ["surahYaseen", "tasbeehFatima", "ayatulKursi", "duaUmmah", "duaPalestine"];
//     checkKeys.forEach(k => { total++; if (c[k]) done++; });
//     total++; done += Math.min(c.istighfarCount / 1000, 1);
//     // Habits (6)
//     const h = data.habits;
//     const habitKeys: (keyof HabitsData)[] = ["avoidLying", "avoidMusic", "avoidGossiping", "avoidPhone", "avoidUnhealthyFood", "avoidNeglectingSleep"];
//     habitKeys.forEach(k => { total++; if (h[k]) done++; });
//     return total > 0 ? Math.round((done / total) * 100) : 0;
//   }, []);

//   const progress = getDayProgress(dayData);

//   const prayersCompleted = (() => {
//     const p = dayData.prayers;
//     return [p.fajr, p.dhuhr, p.asr, p.maghrib, p.isha, p.taraweeh, p.tahajjud, p.nawafil].filter(Boolean).length;
//   })();

//   return {
//     currentDate, dateStr, dayData, allData,
//     updateDayData, goToPrevDay, goToNextDay, goToToday,
//     progress, prayersCompleted,
//   };
// }










import { useState, useCallback, useEffect } from "react";

export interface PrayerData {
  fajr: boolean;
  dhuhr: boolean;
  asr: boolean;
  maghrib: boolean;
  isha: boolean;
  taraweeh: boolean;
  tahajjud: boolean;
  nawafil: boolean;
  fajrTime: string;
  dhuhrTime: string;
  asrTime: string;
  maghribTime: string;
  ishaTime: string;
  taraweehTime: string;
  tahajjudTime: string;
  nawafilTime: string;
  fasting: boolean;
}

export interface ReflectionData {
  duas: string;
  habits: string;
  patience: string;
  gratitude: string;
  emaan: "Low" | "Medium" | "High";
}

export interface ChecklistData {
  surahYaseen: boolean;
  tasbeehFatima: boolean;
  ayatulKursi: boolean;
  duaUmmah: boolean;
  duaPalestine: boolean;
  istighfarCount: number;
  goodDeed: string;
}

export interface HabitsData {
  avoidLying: boolean;
  avoidMusic: boolean;
  avoidGossiping: boolean;
  avoidPhone: boolean;
  avoidUnhealthyFood: boolean;
  avoidNeglectingSleep: boolean;
}

export interface NightChecklist {
  surahMulk: boolean;
  lastTwoAyahBaqarah: boolean;
  threeQuls: boolean;
  duaBeforeSleep: boolean;
  sleepOnRightSide: boolean;
}

export interface DayData {
  prayers: PrayerData;
  reflections: ReflectionData;
  checklist: ChecklistData;
  habits: HabitsData;
  nightChecklist: NightChecklist; // Added night checklist
}

const defaultPrayers: PrayerData = {
  fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false,
  taraweeh: false, tahajjud: false, nawafil: false,
  fajrTime: "", dhuhrTime: "", asrTime: "", maghribTime: "", ishaTime: "",
  taraweehTime: "", tahajjudTime: "", nawafilTime: "",
  fasting: false,
};

const defaultReflections: ReflectionData = {
  duas: "", habits: "", patience: "", gratitude: "", emaan: "Medium",
};

const defaultChecklist: ChecklistData = {
  surahYaseen: false, tasbeehFatima: false, ayatulKursi: false,
  duaUmmah: false, duaPalestine: false, istighfarCount: 0, goodDeed: "",
};

const defaultHabits: HabitsData = {
  avoidLying: false, avoidMusic: false, avoidGossiping: false,
  avoidPhone: false, avoidUnhealthyFood: false, avoidNeglectingSleep: false,
};

const defaultNightChecklist: NightChecklist = {
  surahMulk: false,
  lastTwoAyahBaqarah: false,
  threeQuls: false,
  duaBeforeSleep: false,
  sleepOnRightSide: false,
};

const defaultDay: DayData = {
  prayers: defaultPrayers,
  reflections: defaultReflections,
  checklist: defaultChecklist,
  habits: defaultHabits,
  nightChecklist: defaultNightChecklist, // Added to default day
};

export function getDateString(date: Date): string {
  return date.toISOString().split("T")[0];
}

// Helper function to migrate old data to new structure
function migrateDayData(data: any): DayData {
  return {
    prayers: { ...defaultPrayers, ...(data.prayers || {}) },
    reflections: { ...defaultReflections, ...(data.reflections || {}) },
    checklist: { ...defaultChecklist, ...(data.checklist || {}) },
    habits: { ...defaultHabits, ...(data.habits || {}) },
    nightChecklist: { ...defaultNightChecklist, ...(data.nightChecklist || {}) }, // Ensure nightChecklist exists
  };
}

export function useRamadanData() {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const dateStr = getDateString(currentDate);

  const loadAllData = useCallback((): Record<string, DayData> => {
    try {
      const raw = localStorage.getItem("ramadanData");
      if (!raw) return {};
      
      const parsed = JSON.parse(raw);
      // Migrate each day's data to ensure all fields exist
      const migrated: Record<string, DayData> = {};
      Object.keys(parsed).forEach(key => {
        migrated[key] = migrateDayData(parsed[key]);
      });
      return migrated;
    } catch { 
      return {}; 
    }
  }, []);

  const [allData, setAllData] = useState<Record<string, DayData>>(loadAllData);

  // Get current day data with migration applied
  const dayData: DayData = allData[dateStr] 
    ? migrateDayData(allData[dateStr]) 
    : { ...defaultDay };

  const updateDayData = useCallback((updater: (prev: DayData) => DayData) => {
    setAllData(prev => {
      const current = prev[dateStr] 
        ? migrateDayData(prev[dateStr])
        : { ...defaultDay };
      
      const updated = { ...prev, [dateStr]: updater(current) };
      localStorage.setItem("ramadanData", JSON.stringify(updated));
      return updated;
    });
  }, [dateStr]);

  const goToPrevDay = () => setCurrentDate(d => new Date(d.getTime() - 86400000));
  const goToNextDay = () => setCurrentDate(d => new Date(d.getTime() + 86400000));
  const goToToday = () => setCurrentDate(new Date());

  // Calculate progress for a given day (updated to include night checklist)
  const getDayProgress = useCallback((data: DayData): number => {
    let total = 0, done = 0;
    
    // Prayers (8 prayers + fasting)
    const p = data.prayers;
    const prayerKeys: (keyof PrayerData)[] = ["fajr", "dhuhr", "asr", "maghrib", "isha", "taraweeh", "tahajjud", "nawafil", "fasting"];
    prayerKeys.forEach(k => { total++; if (p[k]) done++; });
    
    // Day Checklist (5 booleans + istighfar target)
    const c = data.checklist;
    const checkKeys: (keyof ChecklistData)[] = ["surahYaseen", "tasbeehFatima", "ayatulKursi", "duaUmmah", "duaPalestine"];
    checkKeys.forEach(k => { total++; if (c[k]) done++; });
    total++; done += Math.min(c.istighfarCount / 1000, 1);
    
    // Habits (6)
    const h = data.habits;
    const habitKeys: (keyof HabitsData)[] = ["avoidLying", "avoidMusic", "avoidGossiping", "avoidPhone", "avoidUnhealthyFood", "avoidNeglectingSleep"];
    habitKeys.forEach(k => { total++; if (h[k]) done++; });
    
    // Night Checklist (5 items) - ADDED with safety check
    const n = data.nightChecklist;
    if (n) { // Add safety check
      const nightKeys: (keyof NightChecklist)[] = ["surahMulk", "lastTwoAyahBaqarah", "threeQuls", "duaBeforeSleep", "sleepOnRightSide"];
      nightKeys.forEach(k => { total++; if (n[k]) done++; });
    }
    
    return total > 0 ? Math.round((done / total) * 100) : 0;
  }, []);

  const progress = getDayProgress(dayData);

  const prayersCompleted = (() => {
    const p = dayData.prayers;
    return [p.fajr, p.dhuhr, p.asr, p.maghrib, p.isha, p.taraweeh, p.tahajjud, p.nawafil].filter(Boolean).length;
  })();

  // Is today check
  const isToday = dateStr === getDateString(new Date());

  return {
    currentDate, dateStr, dayData, allData,
    updateDayData, goToPrevDay, goToNextDay, goToToday,
    progress, prayersCompleted, isToday, // Added isToday
  };
}