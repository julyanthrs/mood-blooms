import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { GardenScene } from "@/components/garden/GardenScene";
import { MoodPicker } from "@/components/garden/MoodPicker";
import { Bloom } from "@/components/garden/Bloom";
import { FloatingMenu } from "@/components/garden/FloatingMenu";
import { SeedDrawer } from "@/components/garden/SeedDrawer";
import { useGarden } from "@/hooks/useGarden";
import {
  MOODS,
  dayKeyOffset,
  moodById,
  prettyDate,
  streakOf,
  todayKey,
  type Entry,
  type MoodId,
} from "@/lib/moods";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mood Garden — grow a flower for every feeling" },
      {
        name: "description",
        content:
          "Log how you feel each day and watch a hand-drawn garden bloom. Every mood grows its own flower, with streaks, seed-tag notes and a two-week weather strip.",
      },
      { property: "og:title", content: "Mood Garden — grow a flower for every feeling" },
      {
        property: "og:description",
        content: "A cozy daily mood journal where your feelings sprout flowers.",
      },
    ],
  }),
  component: MoodGarden,
});

function MoodGarden() {
  const { entries, ready, plant, clear } = useGarden();
  const [fresh, setFresh] = useState<string | null>(null);
  const today = todayKey();
  const todayEntry = entries.find((e) => e.date === today);
  const streak = useMemo(() => streakOf(entries), [entries]);

  const census = useMemo(() => {
    const map = new Map<MoodId, number>();
    entries.forEach((e) => map.set(e.mood, (map.get(e.mood) ?? 0) + 1));
    return MOODS.map((m) => ({ mood: m, count: map.get(m.id) ?? 0 })).sort(
      (a, b) => b.count - a.count,
    );
  }, [entries]);

  const strip = useMemo(() => {
    const byDate = new Map(entries.map((e) => [e.date, e] as const));
    return Array.from({ length: 14 }, (_, i) => {
      const key = dayKeyOffset(13 - i);
      return { key, entry: byDate.get(key) };
    });
  }, [entries]);

  const handlePlant = (mood: MoodId, note?: string) => {
    plant(mood, note);
    setFresh(today);
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-lg pb-16">
      {/* ribbon header */}
      <header className="relative px-4 pb-4 pt-6">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="label-tag text-muted-foreground">day {entries.length || 0} of tending</p>
            <h1 className="-mt-1 text-[2.6rem] leading-[0.95]">
              Mood
              <br />
              Garden <span className="text-3xl">🌷</span>
            </h1>
          </div>
          <div
            className="wiggle-hover shrink-0 -rotate-3 rounded-2xl ink-outline bg-secondary px-3 py-2 text-center"
            style={{ borderColor: "var(--foreground)" }}
          >
            <span className="block font-display text-3xl leading-none">{streak}</span>
            <span className="label-tag">day streak</span>
          </div>
        </div>
      </header>

      <div className="px-3">
        <GardenScene entries={entries} freshDate={fresh} />
        {entries.length > 4 && (
          <p className="label-tag mt-2 text-center text-muted-foreground">
            ← swipe the bed to walk back through your blooms
          </p>
        )}
      </div>

      {/* today's card */}
      <div className="mt-6">
        {!ready ? (
          <p className="px-4 text-sm text-muted-foreground">unrolling the garden hose…</p>
        ) : todayEntry ? (
          <TodayPlanted entry={todayEntry} onReplant={() => plant(todayEntry.mood)} />
        ) : (
          <MoodPicker onPlant={handlePlant} />
        )}
      </div>

      {/* weather strip */}
      <section id="weather-strip" className="mt-8 px-4" style={{ scrollMarginTop: 20 }}>
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="text-2xl">Two weeks of weather</h2>
          <span className="label-tag text-muted-foreground">oldest → today</span>
        </div>
        <div className="flex items-end gap-1.5 rounded-2xl ink-outline bg-card px-3 py-3">
          {strip.map(({ key, entry }) => {
            const m = entry ? moodById(entry.mood) : null;
            return (
              <div key={key} className="flex flex-1 flex-col items-center gap-1">
                <span
                  className="h-7 w-full rounded-md border-2"
                  style={{
                    background: m ? m.petal : "var(--muted)",
                    borderColor: m ? m.petalDeep : "var(--border)",
                    height: m ? 28 : 14,
                  }}
                />
                <span className="text-[0.55rem] font-bold text-muted-foreground">
                  {key.slice(-2)}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* census */}
      <section id="whats-growing" className="mt-8 px-4" style={{ scrollMarginTop: 20 }}>
        <h2 className="mb-2 text-2xl">What&rsquo;s growing</h2>
        <ul className="space-y-2">
          {census.map(({ mood, count }) => (
            <li
              key={mood.id}
              className="flex items-center gap-3 rounded-2xl ink-outline bg-card px-3 py-2"
            >
              <span
                className="grid h-9 w-9 place-items-center rounded-full border-2 text-base"
                style={{ background: mood.petal, borderColor: mood.petalDeep }}
              >
                {mood.emoji}
              </span>
              <span className="flex-1">
                <span className="block font-display text-lg leading-none">{mood.flower}</span>
                <span className="text-xs text-muted-foreground">{mood.label} days</span>
              </span>
              <span className="font-display text-2xl">{count}</span>
            </li>
          ))}
        </ul>
      </section>

      {entries.length > 0 && (
        <section id="garden-journal" className="mt-8 px-4" style={{ scrollMarginTop: 20 }}>
          <h2 className="mb-2 text-2xl">Garden journal</h2>
          <ul className="space-y-2">
            {[...entries]
              .reverse()
              .slice(0, 12)
              .map((e) => {
                const m = moodById(e.mood);
                return (
                  <li key={e.date} className="flex items-center gap-2 border-b-2 border-dashed pb-2">
                    <span className="label-tag w-20 text-muted-foreground">{prettyDate(e.date)}</span>
                    <span className="font-bold" style={{ color: m.petalDeep }}>
                      {m.flower}
                    </span>
                    {e.note && <span className="truncate text-sm text-muted-foreground">— {e.note}</span>}
                  </li>
                );
              })}
          </ul>
          <button
            type="button"
            onClick={() => {
              if (confirm("Pull up every flower and start a new garden?")) clear();
            }}
            className="label-tag mt-4 rounded-full border-2 border-dashed px-3 py-2 text-muted-foreground"
          >
            start a new garden
          </button>
        </section>
      )}

      <p className="mt-10 text-center font-display text-sm text-muted-foreground">
        one feeling a day, one flower at a time
      </p>

      {/* Floating UI */}
      <FloatingMenu />
      <SeedDrawer onPlant={handlePlant} />
    </main>
  );
}

function TodayPlanted({ entry, onReplant }: { entry: Entry; onReplant: () => void }) {
  const m = moodById(entry.mood);
  return (
    <section className="px-4">
      <div
        className="relative flex items-center gap-3 overflow-hidden rounded-3xl ink-outline p-4"
        style={{ background: "var(--cream)", borderColor: m.petalDeep }}
      >
        <div className="shrink-0">
          <Bloom entry={entry} index={0} size={70} />
        </div>
        <div>
          <span className="label-tag" style={{ color: m.petalDeep }}>
            planted today
          </span>
          <h2 className="text-2xl leading-tight">{m.flower}</h2>
          <p className="text-sm leading-snug text-muted-foreground">{m.whisper}</p>
          {entry.note && <p className="mt-1 text-sm font-bold">“{entry.note}”</p>}
        </div>
      </div>
      <button
        type="button"
        onClick={onReplant}
        className="label-tag mt-3 w-full rounded-full border-2 border-dashed py-2 text-muted-foreground"
      >
        come back tomorrow for the next bloom
      </button>
    </section>
  );
}
