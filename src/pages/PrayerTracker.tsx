import React from "react";
import { useRamadan } from "@/contexts/RamadanContext";
import type { PrayerData } from "@/hooks/useRamadanData";

const prayers: { key: keyof PrayerData; label: string; emoji: string }[] = [
  { key: "fajr", label: "Fajr", emoji: "🌅" },
  { key: "dhuhr", label: "Dhuhr", emoji: "☀️" },
  { key: "asr", label: "Asr", emoji: "🌤" },
  { key: "maghrib", label: "Maghrib", emoji: "🌇" },
  { key: "isha", label: "Isha", emoji: "🌙" },
  { key: "taraweeh", label: "Taraweeh", emoji: "✨" },
  { key: "tahajjud", label: "Tahajjud", emoji: "🌌" },
  { key: "nawafil", label: "Nawafil", emoji: "🤲" },
];

const PrayerTracker: React.FC = () => {
  const { dayData, updateDayData, prayersCompleted } = useRamadan();
  const p = dayData.prayers;

  const togglePrayer = (key: keyof PrayerData) => {
    updateDayData(prev => ({
      ...prev,
      prayers: { ...prev.prayers, [key]: !prev.prayers[key] },
    }));
  };

  const setTime = (key: string, value: string) => {
    updateDayData(prev => ({
      ...prev,
      prayers: { ...prev.prayers, [key]: value },
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground">Prayer Tracker</h2>
        <p className="text-sm text-muted-foreground mt-1">{prayersCompleted}/8 prayers completed</p>
      </div>

      <div className="progress-bar-container">
        <div className="progress-bar-fill" style={{ width: `${(prayersCompleted / 8) * 100}%` }} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {prayers.map((prayer, i) => {
          const checked = p[prayer.key] as boolean;
          const timeKey = `${prayer.key}Time` as keyof PrayerData;
          return (
            <div key={prayer.key} className={`card-islamic flex items-center gap-4 animate-fade-in-up animate-delay-${Math.min(i + 1, 4)}`}>
              <input type="checkbox" checked={checked} onChange={() => togglePrayer(prayer.key)}
                className="checkbox-islamic" />
              <div className="flex-1">
                <p className={`font-medium ${checked ? "text-primary" : "text-foreground"}`}>
                  {prayer.emoji} {prayer.label}
                </p>
                <input type="time" value={(p[timeKey] as string) || ""}
                  onChange={e => setTime(timeKey, e.target.value)}
                  className="input-islamic mt-1 !py-1 text-xs" placeholder="Time" />
              </div>
              {checked && <span className="text-primary text-lg">✓</span>}
            </div>
          );
        })}
      </div>

      {/* Fasting */}
      <div className="card-islamic flex items-center gap-4">
        <input type="checkbox" checked={p.fasting} onChange={() => togglePrayer("fasting")}
          className="checkbox-islamic" />
        <div>
          <p className={`font-medium ${p.fasting ? "text-primary" : "text-foreground"}`}>
            🍽 Roza (Fast kept today)
          </p>
          <p className="text-xs text-muted-foreground">Mark if you fasted today</p>
        </div>
        {p.fasting && <span className="text-primary text-lg ml-auto">✓</span>}
      </div>
    </div>
  );
};

export default PrayerTracker;
