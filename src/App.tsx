import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RamadanProvider } from "@/contexts/RamadanContext";
import AppLayout from "@/components/AppLayout";
import Dashboard from "./pages/Dashboard";
import PrayerTracker from "./pages/PrayerTracker";
import Reflection from "./pages/Reflection";
import SpiritualChecklist from "./pages/SpiritualChecklist";
import HabitsPage from "./pages/HabitsPage";
import NotFound from "./pages/NotFound";
import NightPage from "./pages/NightPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <RamadanProvider>
          <AppLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/prayer-tracker" element={<PrayerTracker />} />
              <Route path="/reflection" element={<Reflection />} />
              <Route path="/checklist" element={<SpiritualChecklist />} />
              <Route path="/habits" element={<HabitsPage />} />
              <Route path="/night" element={<NightPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AppLayout>
        </RamadanProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
