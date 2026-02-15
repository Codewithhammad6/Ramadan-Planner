import React from "react";
import { useRamadan } from "@/contexts/RamadanContext";
import type { ChecklistData } from "@/hooks/useRamadanData";

const checkItems: { key: keyof ChecklistData; label: string; emoji: string }[] = [
  { key: "surahYaseen", label: "Recitation of Surah Yaseen", emoji: "📖" },
  { key: "tasbeehFatima", label: "Tasbeeh Fatima", emoji: "📿" },
  { key: "ayatulKursi", label: "Ayat-ul-Kursi", emoji: "🕌" },
  { key: "duaUmmah", label: "Dua for Ummah", emoji: "🌍" },
  { key: "duaPalestine", label: "Dua for Palestine", emoji: "🇵🇸" },
];

const SpiritualChecklist: React.FC = () => {
  const { dayData, updateDayData } = useRamadan();
  const c = dayData.checklist;

  const toggle = (key: keyof ChecklistData) => {
    updateDayData(prev => ({
      ...prev,
      checklist: { ...prev.checklist, [key]: !prev.checklist[key] },
    }));
  };

  const setIstighfar = (delta: number) => {
    updateDayData(prev => ({
      ...prev,
      checklist: { ...prev.checklist, istighfarCount: Math.max(0, prev.checklist.istighfarCount + delta) },
    }));
  };

  const setGoodDeed = (value: string) => {
    updateDayData(prev => ({
      ...prev,
      checklist: { ...prev.checklist, goodDeed: value },
    }));
  };

  const istighfarPct = Math.min((c.istighfarCount / 1000) * 100, 100);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-foreground">Spiritual Checklist</h2>
        <p className="text-sm text-muted-foreground mt-1">Daily spiritual activities</p>
      </div>

      <div className="grid gap-3">
        {checkItems.map((item, i) => {
          const checked = c[item.key] as boolean;
          return (
            <div key={item.key} className={`card-islamic flex items-center gap-4 animate-fade-in-up animate-delay-${Math.min(i + 1, 4)}`}>
              <input type="checkbox" checked={checked} onChange={() => toggle(item.key)}
                className="checkbox-islamic" />
              <p className={`font-medium ${checked ? "text-primary" : "text-foreground"}`}>
                {item.emoji} {item.label}
              </p>
              {checked && <span className="text-primary text-lg ml-auto">✓</span>}
            </div>
          );
        })}
      </div>

      {/* Istighfar Counter */}
      <div className="card-islamic animate-fade-in-up">
        <h3 className="font-serif text-lg font-bold text-foreground mb-2">📿 Istighfar Counter</h3>
        <p className="text-xs text-muted-foreground mb-3">Target: 1000 times</p>
        <div className="flex items-center gap-4 mb-3">
          <button onClick={() => setIstighfar(-10)} className="btn-counter">-</button>
          <span className="text-3xl font-bold text-primary min-w-[80px] text-center">{c.istighfarCount}</span>
          <button onClick={() => setIstighfar(1)} className="btn-counter">+</button>
          <button onClick={() => setIstighfar(10)} className="btn-counter text-xs !text-sm">+10</button>
          <button onClick={() => setIstighfar(100)} className="btn-counter text-xs !text-sm">+100</button>
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${istighfarPct}%` }} />
        </div>
        <p className="text-xs text-muted-foreground mt-1">{istighfarPct.toFixed(0)}% complete</p>
      </div>

      {/* Good Deed */}
      <div className="card-islamic animate-fade-in-up">
        <label className="block font-medium text-foreground mb-2">
          ✨ One good deed I have performed today
        </label>
        <input type="text" value={c.goodDeed || ""} onChange={e => setGoodDeed(e.target.value)}
          className="input-islamic" placeholder="e.g. Helped a neighbor, gave charity..." />
      </div>
    </div>
  );
};

export default SpiritualChecklist;
