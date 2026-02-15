import React from "react";
import { useRamadan } from "@/contexts/RamadanContext";
import heroImage from "@/assets/ramadan-hero.jpg";
import { BookOpen, Moon, Heart, TrendingUp } from "lucide-react";

const Dashboard: React.FC = () => {
  const { dayData, progress, prayersCompleted, currentDate } = useRamadan();
  const dateDisplay = currentDate.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

  const stats = [
    { label: "Progress Today", value: `${progress}%`, icon: TrendingUp, color: "text-primary" },
    { label: "Prayers Done", value: `${prayersCompleted}/8`, icon: Moon, color: "gold-accent" },
    { label: "Emaan Level", value: dayData.reflections.emaan, icon: Heart, color: "text-primary" },
    { label: "Fasting", value: dayData.prayers.fasting ? "✓ Yes" : "Not yet", icon: BookOpen, color: "gold-accent" },
  ];

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="relative rounded-2xl overflow-hidden h-48 md:h-56 animate-fade-in-up">
        <img src={heroImage} alt="Ramadan" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 to-foreground/30" />
        <div className="relative z-10 h-full flex flex-col justify-center p-6 md:p-8">
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-primary-foreground">From Hammad Chaudhary</h1>
          <h1 className="font-serif text-2xl md:text-3xl font-bold text-primary-foreground">Ramadan Mubarak</h1>
          <p className="text-primary-foreground/80 text-sm mt-1">{dateDisplay}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`stat-card animate-fade-in-up animate-delay-${i + 1}`}>
            <s.icon size={22} className={`mx-auto mb-2 ${s.color}`} />
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Quote */}
      <div className="card-islamic animate-fade-in-up animate-delay-4">
        <div className="flex gap-3">
          <span className="gold-accent text-3xl font-serif leading-none">"</span>
          <blockquote className="text-sm md:text-base text-foreground/80 italic leading-relaxed">
            Make sure Ramadan is not just about fasting. It's about purifying your heart, mind and actions.
          </blockquote>
        </div>
      </div>

      {/* Quick Overview */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card-islamic">
          <h3 className="font-serif text-lg font-bold mb-3 text-foreground">Spiritual Checklist</h3>
          <div className="space-y-2 text-sm">
            {[
              ["Surah Yaseen", dayData.checklist.surahYaseen],
              ["Tasbeeh Fatima", dayData.checklist.tasbeehFatima],
              ["Ayat-ul-Kursi", dayData.checklist.ayatulKursi],
            ].map(([label, done]) => (
              <div key={label as string} className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${done ? "bg-primary" : "bg-muted"}`} />
                <span className={done ? "text-foreground" : "text-muted-foreground"}>{label as string}</span>
              </div>
            ))}
            <p className="text-muted-foreground text-xs mt-2">
              Istighfar: {dayData.checklist.istighfarCount}/1000
            </p>
          </div>
        </div>
        <div className="card-islamic">
          <h3 className="font-serif text-lg font-bold mb-3 text-foreground">Self Control</h3>
          <div className="space-y-2 text-sm">
            {[
              ["Avoid Lying", dayData.habits.avoidLying],
              ["Avoid Gossiping", dayData.habits.avoidGossiping],
              ["Avoid Phone Overuse", dayData.habits.avoidPhone],
            ].map(([label, done]) => (
              <div key={label as string} className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${done ? "bg-primary" : "bg-muted"}`} />
                <span className={done ? "text-foreground" : "text-muted-foreground"}>{label as string}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
