import { useCallback, useEffect, useState } from "react";
import type { Entry, MoodId } from "@/lib/moods";
import { todayKey } from "@/lib/moods";

const KEY = "mood-garden-entries-v1";

export function useGarden() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setEntries(JSON.parse(raw) as Entry[]);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const persist = useCallback((next: Entry[]) => {
    setEntries(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

  const plant = useCallback(
    (mood: MoodId, note?: string) => {
      const date = todayKey();
      const next = [...entries.filter((e) => e.date !== date), { date, mood, note }].sort((a, b) =>
        a.date < b.date ? -1 : 1,
      );
      persist(next);
    },
    [entries, persist],
  );

  const clear = useCallback(() => persist([]), [persist]);

  return { entries, ready, plant, clear };
}
