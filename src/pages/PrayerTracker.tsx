import React, { useEffect, useRef } from "react";
import { useRamadan } from "@/contexts/RamadanContext";
import { usePrayerTimes } from "@/hooks/usePrayerTimes";
import type { PrayerData } from "@/hooks/useRamadanData";

const prayers: { key: keyof PrayerData; label: string; emoji: string; apiKey?: string; timeFrom?: string; timeOffset?: number }[] = [
  { key: "fajr", label: "Fajr", emoji: "🌅", apiKey: "Fajr" },
  { key: "dhuhr", label: "Dhuhr", emoji: "☀️", apiKey: "Dhuhr" },
  { key: "asr", label: "Asr", emoji: "🌤", apiKey: "Asr" },
  { key: "maghrib", label: "Maghrib", emoji: "🌇", apiKey: "Maghrib" },
  { key: "isha", label: "Isha", emoji: "🌙", apiKey: "Isha" },
  { key: "taraweeh", label: "Taraweeh", emoji: "✨", timeFrom: "isha", timeOffset: 7 },
  { key: "tahajjud", label: "Tahajjud", emoji: "🌌", apiKey: "LastThird" },
  { key: "nawafil", label: "Nawafil", emoji: "🤲", apiKey: "Isha" },
];

// Helper function to add minutes to a time string (HH:MM)
const addMinutesToTime = (timeStr: string, minutes: number): string => {
  if (!timeStr) return "";
  const [hours, mins] = timeStr.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, mins + minutes, 0, 0);
  return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
};

const PrayerTracker: React.FC = () => {
  const { dayData, updateDayData, prayersCompleted, dateStr, isToday } = useRamadan();
  const { times, loading, error } = usePrayerTimes(dateStr);
  const p = dayData.prayers;
  const timesApplied = useRef<string | null>(null);

  // Auto-fill API times into input fields when times are fetched
  useEffect(() => {
    if (times && timesApplied.current !== dateStr) {
      timesApplied.current = dateStr;
      updateDayData(prev => {
        const updated = { ...prev.prayers };
        prayers.forEach(prayer => {
          // Set time from API key if available
          if (prayer.apiKey) {
            const timeKey = `${prayer.key}Time` as keyof PrayerData;
            const apiTime = times[prayer.apiKey as keyof typeof times];
            if (apiTime && !updated[timeKey]) {
              (updated as any)[timeKey] = apiTime;
            }
          }
          
          // Set time from another prayer with optional offset
          if (prayer.timeFrom) {
            const timeKey = `${prayer.key}Time` as keyof PrayerData;
            const sourcePrayer = prayers.find(p => p.key === prayer.timeFrom);
            if (sourcePrayer?.apiKey) {
              const sourceTime = times[sourcePrayer.apiKey as keyof typeof times];
              if (sourceTime && !updated[timeKey]) {
                // Apply offset if specified
                if (prayer.timeOffset) {
                  (updated as any)[timeKey] = addMinutesToTime(sourceTime, prayer.timeOffset);
                } else {
                  (updated as any)[timeKey] = sourceTime;
                }
              }
            }
          }
        });
        return { ...prev, prayers: updated };
      });
    }
  }, [times, dateStr, updateDayData]);

  const togglePrayer = (key: keyof PrayerData) => {
    if (!isToday) return;
    const prayer = prayers.find(p => p.key === key);
    const isChecking = !p[key];
    updateDayData(prev => {
      const updated = { ...prev.prayers, [key]: !prev.prayers[key] };
      // Auto-fill time when checking a prayer
      if (isChecking) {
        // Fill from API key
        if (prayer?.apiKey && times) {
          const timeKey = `${key}Time` as keyof PrayerData;
          const apiTime = times[prayer.apiKey as keyof typeof times];
          if (apiTime && !updated[timeKey]) {
            (updated as any)[timeKey] = apiTime;
          }
        }
        
        // Fill from source prayer with offset
        if (prayer?.timeFrom) {
          const timeKey = `${key}Time` as keyof PrayerData;
          const sourcePrayer = prayers.find(p => p.key === prayer.timeFrom);
          if (sourcePrayer?.apiKey && times) {
            const sourceTime = times[sourcePrayer.apiKey as keyof typeof times];
            if (sourceTime && !updated[timeKey]) {
              // Apply offset if specified
              if (prayer.timeOffset) {
                (updated as any)[timeKey] = addMinutesToTime(sourceTime, prayer.timeOffset);
              } else {
                (updated as any)[timeKey] = sourceTime;
              }
            }
          }
        }
      }
      return { ...prev, prayers: updated };
    });
  };

  const setTime = (key: string, value: string) => {
    if (!isToday) return;
    updateDayData(prev => ({
      ...prev,
      prayers: { ...prev.prayers, [key]: value },
    }));
  };

  const handleCardClick = (key: keyof PrayerData) => {
    if (isToday) {
      togglePrayer(key);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground">Prayer Tracker</h2>
        <p className="text-sm text-muted-foreground mt-1">
          {prayersCompleted}/8 prayers completed
          {!isToday && <span className="ml-2 text-xs text-primary">(View only)</span>}
        </p>
        {loading && <p className="text-xs text-muted-foreground mt-1">Fetching prayer times...</p>}
        {error && <p className="text-xs text-destructive mt-1">{error}</p>}
      </div>

      <div className="progress-bar-container">
        <div className="progress-bar-fill" style={{ width: `${(prayersCompleted / 8) * 100}%` }} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {prayers.map((prayer, i) => {
          const checked = p[prayer.key] as boolean;
          const timeKey = `${prayer.key}Time` as keyof PrayerData;
          return (
            <div 
              key={prayer.key} 
              className={`card-islamic flex items-center gap-4 animate-fade-in-up animate-delay-${Math.min(i + 1, 4)} ${!isToday ? "opacity-80" : "cursor-pointer hover:bg-primary/5 transition-colors"}`}
              onClick={() => handleCardClick(prayer.key)}
            >
              <div className="flex items-center justify-center w-5 h-5" onClick={(e) => e.stopPropagation()}>
                <input 
                  type="checkbox" 
                  checked={checked} 
                  onChange={() => togglePrayer(prayer.key)}
                  className="checkbox-islamic" 
                  disabled={!isToday} 
                />
              </div>
              <div className="flex-1" onClick={(e) => e.stopPropagation()}>
                <p className={`font-medium ${checked ? "text-primary" : "text-foreground"}`}>
                  {prayer.emoji} {prayer.label}
                </p>
                <input 
                  type="time" 
                  value={(p[timeKey] as string) || ""}
                  onChange={e => setTime(timeKey, e.target.value)}
                  className="input-islamic mt-1 !py-1 text-xs" 
                  placeholder="Time"
                  disabled={!isToday} 
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
              {checked && (
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm">
                  ✓
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Fasting */}
      <div 
        className={`card-islamic flex items-center gap-4 ${!isToday ? "opacity-80" : "cursor-pointer hover:bg-primary/5 transition-colors"}`}
        onClick={() => isToday && togglePrayer("fasting")}
      >
        <div className="flex items-center justify-center w-5 h-5" onClick={(e) => e.stopPropagation()}>
          <input 
            type="checkbox" 
            checked={p.fasting} 
            onChange={() => togglePrayer("fasting")}
            className="checkbox-islamic" 
            disabled={!isToday} 
          />
        </div>
        <div onClick={(e) => e.stopPropagation()}>
          <p className={`font-medium ${p.fasting ? "text-primary" : "text-foreground"}`}>
            🍽 Roza (Fast kept today)
          </p>
          <p className="text-xs text-muted-foreground">Mark if you fasted today</p>
        </div>
        {p.fasting && (
          <div className="ml-auto w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm">
            ✓
          </div>
        )}
      </div>
    </div>
  );
};

export default PrayerTracker;