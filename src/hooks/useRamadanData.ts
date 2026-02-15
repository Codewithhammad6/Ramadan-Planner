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

export interface DayData {
  prayers: PrayerData;
  reflections: ReflectionData;
  checklist: ChecklistData;
  habits: HabitsData;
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

const defaultDay: DayData = {
  prayers: defaultPrayers,
  reflections: defaultReflections,
  checklist: defaultChecklist,
  habits: defaultHabits,
};

export function getDateString(date: Date): string {
  return date.toISOString().split("T")[0];
}

export function useRamadanData() {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const dateStr = getDateString(currentDate);

  const loadAllData = useCallback((): Record<string, DayData> => {
    try {
      const raw = localStorage.getItem("ramadanData");
      return raw ? JSON.parse(raw) : {};
    } catch { return {}; }
  }, []);

  const [allData, setAllData] = useState<Record<string, DayData>>(loadAllData);

  const dayData: DayData = allData[dateStr] || { ...defaultDay };

  const updateDayData = useCallback((updater: (prev: DayData) => DayData) => {
    setAllData(prev => {
      const current = prev[dateStr] || { ...defaultDay, prayers: { ...defaultPrayers }, reflections: { ...defaultReflections }, checklist: { ...defaultChecklist }, habits: { ...defaultHabits } };
      const updated = { ...prev, [dateStr]: updater(current) };
      localStorage.setItem("ramadanData", JSON.stringify(updated));
      return updated;
    });
  }, [dateStr]);

  const goToPrevDay = () => setCurrentDate(d => new Date(d.getTime() - 86400000));
  const goToNextDay = () => setCurrentDate(d => new Date(d.getTime() + 86400000));
  const goToToday = () => setCurrentDate(new Date());

  // Calculate progress for a given day
  const getDayProgress = useCallback((data: DayData): number => {
    let total = 0, done = 0;
    // Prayers (8 prayers + fasting)
    const p = data.prayers;
    const prayerKeys: (keyof PrayerData)[] = ["fajr", "dhuhr", "asr", "maghrib", "isha", "taraweeh", "tahajjud", "nawafil", "fasting"];
    prayerKeys.forEach(k => { total++; if (p[k]) done++; });
    // Checklist (5 booleans + istighfar target)
    const c = data.checklist;
    const checkKeys: (keyof ChecklistData)[] = ["surahYaseen", "tasbeehFatima", "ayatulKursi", "duaUmmah", "duaPalestine"];
    checkKeys.forEach(k => { total++; if (c[k]) done++; });
    total++; done += Math.min(c.istighfarCount / 1000, 1);
    // Habits (6)
    const h = data.habits;
    const habitKeys: (keyof HabitsData)[] = ["avoidLying", "avoidMusic", "avoidGossiping", "avoidPhone", "avoidUnhealthyFood", "avoidNeglectingSleep"];
    habitKeys.forEach(k => { total++; if (h[k]) done++; });
    return total > 0 ? Math.round((done / total) * 100) : 0;
  }, []);

  const progress = getDayProgress(dayData);

  const prayersCompleted = (() => {
    const p = dayData.prayers;
    return [p.fajr, p.dhuhr, p.asr, p.maghrib, p.isha, p.taraweeh, p.tahajjud, p.nawafil].filter(Boolean).length;
  })();

  return {
    currentDate, dateStr, dayData, allData,
    updateDayData, goToPrevDay, goToNextDay, goToToday,
    progress, prayersCompleted,
  };
}
