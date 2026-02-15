import React from "react";
import { useRamadan } from "@/contexts/RamadanContext";
import type { HabitsData } from "@/hooks/useRamadanData";

const habits: { key: keyof HabitsData; label: string; emoji: string; desc: string }[] = [
  { key: "avoidLying", label: "Avoid Lying", emoji: "🚫", desc: "Speak only truth today" },
  { key: "avoidMusic", label: "Avoid Music, Films, Dramas", emoji: "🔇", desc: "Focus on Quran and beneficial content" },
  { key: "avoidGossiping", label: "Avoid Gossiping", emoji: "🤐", desc: "Guard your tongue" },
  { key: "avoidPhone", label: "Avoid Overusing Phone", emoji: "📵", desc: "Limit screen time, increase worship" },
  { key: "avoidUnhealthyFood", label: "Avoid Unhealthy Food", emoji: "🥗", desc: "Eat clean and healthy for Suhoor & Iftar" },
  { key: "avoidNeglectingSleep", label: "Avoid Neglecting Sleep", emoji: "😴", desc: "Rest well to worship better" },
];

const HabitsPage: React.FC = () => {
  const { dayData, updateDayData } = useRamadan();
  const h = dayData.habits;

  const toggle = (key: keyof HabitsData) => {
    updateDayData(prev => ({
      ...prev,
      habits: { ...prev.habits, [key]: !prev.habits[key] },
    }));
  };

  const completed = Object.values(h).filter(Boolean).length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground">Self Control & Habits</h2>
        <p className="text-sm text-muted-foreground mt-1">Daily discipline checklist — {completed}/6 maintained</p>
      </div>

      <div className="progress-bar-container">
        <div className="progress-bar-fill" style={{ width: `${(completed / 6) * 100}%` }} />
      </div>

      <div className="grid gap-3">
        {habits.map((habit, i) => {
          const checked = h[habit.key];
          return (
            <div key={habit.key} className={`card-islamic flex items-center gap-4 animate-fade-in-up animate-delay-${Math.min(i + 1, 4)}`}>
              <input type="checkbox" checked={checked} onChange={() => toggle(habit.key)}
                className="checkbox-islamic" />
              <div className="flex-1">
                <p className={`font-medium ${checked ? "text-primary" : "text-foreground"}`}>
                  {habit.emoji} {habit.label}
                </p>
                <p className="text-xs text-muted-foreground">{habit.desc}</p>
              </div>
              {checked && <span className="text-primary text-lg">✓</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HabitsPage;
