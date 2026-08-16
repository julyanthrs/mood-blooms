import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useRef, useState } from "react";
import { GardenScene } from "@/components/garden/GardenScene";
import { Bloom } from "@/components/garden/Bloom";
import { FloatingMenu, type FeatureId } from "@/components/garden/FloatingMenu";
import { FeatureModals } from "@/components/garden/FeatureModals";
import { SeedDrawer } from "@/components/garden/SeedDrawer";
import { useGarden } from "@/hooks/useGarden";
import { moodById, streakOf, todayKey, type Entry, type MoodId } from "@/lib/moods";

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
  const [activeFeature, setActiveFeature] = useState<FeatureId | null>(null);
  const today = todayKey();
  const todayEntry = entries.find((e) => e.date === today);
  const streak = streakOf(entries);
  const openSeedDrawerRef = useRef<(() => void) | null>(null);

  const handleRegisterOpen = useCallback((fn: () => void) => {
    openSeedDrawerRef.current = fn;
  }, []);

  const handlePlant = (mood: MoodId, note?: string) => {
    plant(mood, note);
    setFresh(today);
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-lg pb-16">
      {/* ribbon header */}
      <header className="relative px-4 pb-4 pt-6">
        <div className="flex items-end justify-between gap-3">
          {/* left spacer for the floating menu button */}
          <div style={{ paddingLeft: 68 }}>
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
          <PlantPrompt onOpen={() => openSeedDrawerRef.current?.()} />
        )}
      </div>

      <p className="mt-10 text-center font-display text-sm text-muted-foreground">
        one feeling a day, one flower at a time
      </p>

      {/* Floating UI */}
      <FloatingMenu onOpen={setActiveFeature} />
      <SeedDrawer onPlant={handlePlant} onRegisterOpen={handleRegisterOpen} />
      <FeatureModals
        activeFeature={activeFeature}
        entries={entries}
        onClose={() => setActiveFeature(null)}
        onClear={clear}
      />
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
          {entry.note && <p className="mt-1 text-sm font-bold">"{entry.note}"</p>}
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

function PlantPrompt({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="px-4">
      <button
        type="button"
        id="plant-today-btn"
        onClick={onOpen}
        className="wiggle-hover w-full rounded-3xl ink-outline p-5 text-left"
        style={{
          background: "var(--cream)",
          borderColor: "var(--border)",
          borderStyle: "dashed",
          borderWidth: "2.5px",
        }}
      >
        <span className="label-tag block text-muted-foreground">today's bloom</span>
        <span className="mt-1 block font-display text-2xl leading-tight">
          How does today feel? 🌱
        </span>
        <span className="mt-2 block text-sm text-muted-foreground">
          Tap to open your seed pouch and plant today's flower.
        </span>
      </button>
    </section>
  );
}
