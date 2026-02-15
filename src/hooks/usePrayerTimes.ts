import { useState, useEffect } from "react";

export interface PrayerTimesData {
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

export function usePrayerTimes(dateStr: string) {
  const [times, setTimes] = useState<PrayerTimesData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchTimes = async (lat: number, lng: number) => {
      setLoading(true);
      setError(null);
      try {
        // dateStr is YYYY-MM-DD, Aladhan expects DD-MM-YYYY
        const [y, m, d] = dateStr.split("-");
        const formatted = `${d}-${m}-${y}`;
        const res = await fetch(
          `https://api.aladhan.com/v1/timings/${formatted}?latitude=${lat}&longitude=${lng}&method=2`
        );
        const json = await res.json();
        if (!cancelled && json.data?.timings) {
          const t = json.data.timings;
          setTimes({
            Fajr: t.Fajr,
            Dhuhr: t.Dhuhr,
            Asr: t.Asr,
            Maghrib: t.Maghrib,
            Isha: t.Isha,
          });
        }
      } catch {
        if (!cancelled) setError("Could not fetch prayer times");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchTimes(pos.coords.latitude, pos.coords.longitude),
        () => {
          if (!cancelled) {
            setError("Location access denied");
            setLoading(false);
          }
        }
      );
    } else {
      setError("Geolocation not supported");
    }

    return () => { cancelled = true; };
  }, [dateStr]);

  return { times, loading, error };
}
