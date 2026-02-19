import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useRamadan } from "@/contexts/RamadanContext";
import { LayoutDashboard, Moon, BookOpen, CheckSquare, Shield, ChevronLeft, ChevronRight, Sun, Menu, X } from "lucide-react";

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/prayer-tracker", label: "Prayer Tracker", icon: Moon },
  { path: "/reflection", label: "Reflection", icon: BookOpen },
  { path: "/checklist", label: "Spiritual Checklist", icon: CheckSquare },
  { path: "/habits", label: "Self Control", icon: Shield },
  { path: "/night", label: "Night Plain", icon: Moon },
];

const DateNav: React.FC = () => {
  const { currentDate, dateStr, goToPrevDay, goToNextDay, goToToday, progress } = useRamadan();
  const dayName = currentDate.toLocaleDateString("en-US", { weekday: "long" });
  const dateDisplay = currentDate.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  // Define the date boundaries (18 Feb - 19 March 2026)
  const startDate = new Date(2026, 1, 19); // February 18, 2026 (month is 0-indexed, so 1 = February)
  const endDate = new Date(2026, 2, 19);   // March 19, 2026 (month is 0-indexed, so 2 = March)
  
  // Create copies of current date for comparison
  const currentDateObj = new Date(currentDate);
  
  // Check if current date is at boundaries
  const isStartDate = currentDateObj.toDateString() === startDate.toDateString();
  const isEndDate = currentDateObj.toDateString() === endDate.toDateString();

  // Custom navigation functions with boundaries
  const handlePrevDay = () => {
    if (!isStartDate) {
      goToPrevDay();
    }
  };

  const handleNextDay = () => {
    if (!isEndDate) {
      goToNextDay();
    }
  };

  const handleGoToToday = () => {
    const today = new Date();
    // Only allow going to today if it's within the date range
    if (today >= startDate && today <= endDate) {
      goToToday();
    }
  };

  return (
    <div className="card-islamic mb-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <button 
            onClick={handlePrevDay} 
            className={`btn-counter !w-8 !h-8 !text-base ${isStartDate ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={isStartDate}
          >
            <ChevronLeft size={18} />
          </button>
          <div className="text-center px-3">
            <p className="text-xs text-muted-foreground">{dayName}</p>
            <p className="font-semibold text-foreground">{dateDisplay}</p>
          </div>
          <button 
            onClick={handleNextDay} 
            className={`btn-counter !w-8 !h-8 !text-base ${isEndDate ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={isEndDate}
          >
            <ChevronRight size={18} />
          </button>
        </div>
        <button 
          onClick={handleGoToToday} 
          className="btn-primary text-xs px-3 py-1.5"
        >
          Today
        </button>
      </div>
      <div className="mt-3">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-muted-foreground">Day's Progress</span>
          <span className="font-semibold text-primary">{progress}%</span>
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
};

const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("ramadanTheme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("ramadanTheme", dark ? "dark" : "light");
  }, [dark]);

  // Close sidebar on route change (mobile)
  useEffect(() => { setSidebarOpen(false); }, [location.pathname]);

  return (
    <div className="flex min-h-screen">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-foreground/30 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 h-screen w-64 z-50 flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
        style={{ background: "hsl(var(--sidebar-background))" }}>
        <div className="p-5 border-b" style={{ borderColor: "hsl(var(--sidebar-border))" }}>
          <h1 className="font-serif text-xl font-bold" style={{ color: "hsl(var(--sidebar-primary))" }}>
            ☪ Ramadan Planner
          </h1>
          <p className="text-xs mt-1" style={{ color: "hsl(var(--sidebar-foreground) / 0.6)" }}>Spiritual Tracker 2026</p>
        </div>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <Link key={item.path} to={item.path}
              className={`sidebar-link ${location.pathname === item.path ? "active" : ""}`}>
              <item.icon size={18} />
              <span className="text-sm">{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t" style={{ borderColor: "hsl(var(--sidebar-border))" }}>
          <button onClick={() => setDark(!dark)} className="sidebar-link w-full text-sm">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
            <span>{dark ? "Light Mode" : "Dark Mode"}</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-h-screen">
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border px-4 py-3 lg:hidden flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="p-1.5 rounded-lg hover:bg-muted">
            <Menu size={22} />
          </button>
          <h2 className="font-serif text-lg font-bold gold-accent">☪ Ramadan Planner</h2>
          <button onClick={() => setDark(!dark)} className="p-1.5 rounded-lg hover:bg-muted">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </header>
        <div className="p-4 md:p-6 lg:p-8 max-w-4xl mx-auto">
          <DateNav />
          {children}
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
