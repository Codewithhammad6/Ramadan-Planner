import React from "react";
import { useRamadan } from "@/contexts/RamadanContext";
import type { ReflectionData } from "@/hooks/useRamadanData";

const questions = [
  { key: "duas" as const, label: "Which duas do I want to sincerely focus on this Ramadan?", emoji: "🤲" },
  { key: "habits" as const, label: "What habits do I want to build and break in Ramadan?", emoji: "🔄" },
  { key: "patience" as const, label: "How has fasting taught me patience?", emoji: "🧘" },
  { key: "gratitude" as const, label: "What I'm grateful for today?", emoji: "💚" },
];

const emaanLevels: ReflectionData["emaan"][] = ["Low", "Medium", "High"];

const Reflection: React.FC = () => {
  const { dayData, updateDayData } = useRamadan();
  const r = dayData.reflections;

  const setText = (key: keyof ReflectionData, value: string) => {
    updateDayData(prev => ({
      ...prev,
      reflections: { ...prev.reflections, [key]: value },
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground">Daily Reflection</h2>
        <p className="text-sm text-muted-foreground mt-1">Take a moment to reflect on your day</p>
      </div>

      {/* Emaan Level */}
      <div className="card-islamic animate-fade-in-up">
        <h3 className="font-serif text-lg font-bold text-foreground mb-3">Emaan Level Today</h3>
        <div className="flex gap-3">
          {emaanLevels.map(level => (
            <button key={level} onClick={() => setText("emaan", level)}
              className={`emaan-option ${r.emaan === level ? "selected" : ""}`}>
              {level === "Low" ? "🔻" : level === "Medium" ? "🔸" : "💎"} {level}
            </button>
          ))}
        </div>
      </div>

      {/* Reflection Questions */}
      {questions.map((q, i) => (
        <div key={q.key} className={`card-islamic animate-fade-in-up animate-delay-${Math.min(i + 1, 4)}`}>
          <label className="block font-medium text-foreground mb-2">
            {q.emoji} {q.label}
          </label>
          <textarea value={r[q.key] || ""} onChange={e => setText(q.key, e.target.value)}
            className="textarea-islamic" placeholder="Write your thoughts..." />
        </div>
      ))}
    </div>
  );
};

export default Reflection;
