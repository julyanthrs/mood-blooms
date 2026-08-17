import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useRef, useState } from "react";
import { GardenScene } from "@/components/garden/GardenScene";
import { Bloom } from "@/components/garden/Bloom";
import { FloatingMenu, type FeatureId } from "@/components/garden/FloatingMenu";
import { FeatureModals } from "@/components/garden/FeatureModals";
import { SeedDrawer } from "@/components/garden/SeedDrawer";
import { useGarden } from "@/hooks/useGarden";
import { MOODS, moodById, streakOf, todayKey, prettyDate, type Entry, type MoodId } from "@/lib/moods";

// Map mood IDs to cropped photo pair assets for inline Today's Bloom seed selector
const SEED_IMAGES: Record<MoodId, { pair: string; title: string; color: string }> = {
  joy: { pair: "/seeds/joy_pair_trans.png", title: "Sunbud", color: "#F0B828" },
  calm: { pair: "/seeds/calm_pair_trans.png", title: "Hushbell", color: "#C0AEE0" },
  love: { pair: "/seeds/love_pair_trans.png", title: "Loved", color: "#EEA0B8" },
  spark: { pair: "/seeds/spark_pair_trans.png", title: "Fizzy", color: "#F0A050" },
  gloom: { pair: "/seeds/gloom_pair_trans.png", title: "Rainy", color: "#A0C0E0" },
  tired: { pair: "/seeds/tired_pair_trans.png", title: "Sleepy", color: "#98C868" },
};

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
  const [selectedMood, setSelectedMood] = useState<MoodId | null>(null);
  const [note, setNote] = useState("");
  const [isEditingToday, setIsEditingToday] = useState(false);
  const today = todayKey();
  const todayEntry = entries.find((e) => e.date === today);
  const streak = streakOf(entries);
  const openSeedDrawerRef = useRef<(() => void) | null>(null);

  const handleRegisterOpen = useCallback((fn: () => void) => {
    openSeedDrawerRef.current = fn;
  }, []);

  const handlePlant = (mood: MoodId, userNote?: string) => {
    plant(mood, userNote);
    setFresh(today);
    setSelectedMood(null);
    setNote("");
    setIsEditingToday(false);
  };

  const activeMoodObj = MOODS.find((m) => m.id === selectedMood) ?? null;

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1240px] px-4 py-5 md:px-8 md:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        
        {/* ── LEFT COLUMN: Arched Garden Patch Window ── */}
        <div className="lg:col-span-6 xl:col-span-7">
          <GardenScene entries={entries} freshDate={fresh} />
        </div>

        {/* ── RIGHT COLUMN: Control & Logging Cards ── */}
        <div className="lg:col-span-6 xl:col-span-5 flex flex-col gap-5">

          {/* 1. Header Card (Mood Garden logo + Day Streak) */}
          <header className="relative overflow-hidden flex items-center justify-between rounded-[2.25rem] border-2 border-[#4A5643] bg-[#F9F6EB] px-4 py-3 sm:px-5 sm:py-3.5 shadow-sm">
            {/* Soft decorative background dots / floral motif */}
            <div className="pointer-events-none absolute inset-0 opacity-15 bg-[radial-gradient(#4A5643_1px,transparent_1px)] [background-size:12px_12px]" />

            <div className="relative z-10 flex items-center gap-3 sm:gap-4">
              {/* Circular badge with smiley potted plant */}
              <div className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-full border-2 border-[#D4CCA8] bg-[#EDE6D4] shadow-sm transition-transform hover:scale-105">
                <svg viewBox="0 0 64 64" className="h-11 w-11 sm:h-13 sm:w-13">
                  {/* Soil / Pot base */}
                  <path d="M 16 34 L 20 54 C 20 56 22 58 24 58 L 40 58 C 42 58 44 56 44 54 L 48 34 Z" fill="#C8754B" stroke="#683015" strokeWidth="2.5" strokeLinejoin="round"/>
                  <path d="M 14 30 L 50 30 C 52 30 53 32 53 34 C 53 36 52 37 50 37 L 14 37 C 12 37 11 36 11 34 C 11 32 12 30 14 30 Z" fill="#D98457" stroke="#683015" strokeWidth="2.5" strokeLinejoin="round"/>
                  {/* Eyes & Cheeks */}
                  <circle cx="27" cy="43" r="2.2" fill="#3D1A0A"/>
                  <circle cx="37" cy="43" r="2.2" fill="#3D1A0A"/>
                  <ellipse cx="23" cy="45" rx="2.5" ry="1.5" fill="#E88888" opacity="0.8"/>
                  <ellipse cx="41" cy="45" rx="2.5" ry="1.5" fill="#E88888" opacity="0.8"/>
                  <path d="M 29 46 Q 32 49 35 46" stroke="#3D1A0A" strokeWidth="2" fill="none" strokeLinecap="round"/>
                  {/* Stem & Leaves */}
                  <path d="M 32 30 L 32 18" stroke="#487028" strokeWidth="3.5" strokeLinecap="round"/>
                  <path d="M 32 24 C 18 16 14 26 22 30 C 26 28 30 26 32 24 Z" fill="#78B048" stroke="#2D4818" strokeWidth="2"/>
                  <path d="M 32 24 C 46 16 50 26 42 30 C 38 28 34 26 32 24 Z" fill="#78B048" stroke="#2D4818" strokeWidth="2"/>
                  <path d="M 32 18 C 24 10 22 18 28 22 C 30 20 31 19 32 18 Z" fill="#88C058" stroke="#2D4818" strokeWidth="2"/>
                  <path d="M 32 18 C 40 10 42 18 36 22 C 34 20 33 19 32 18 Z" fill="#88C058" stroke="#2D4818" strokeWidth="2"/>
                </svg>
              </div>

              {/* Title text (Stacked Mood / Garden + Tulip + Whimsical Doodles) */}
              <div className="relative flex items-center gap-2">
                {/* Tiny cute floating sparkles in whitespace */}
                <span className="absolute -top-3 left-0 text-[0.65rem] text-[#88B048] animate-pulse">✦</span>
                <span className="absolute -bottom-2.5 left-10 text-[0.6rem] text-[#C49E35]">✨</span>

                <div className="flex flex-col">
                  <span className="font-display text-[2.6rem] sm:text-[3.2rem] font-extrabold leading-[0.82] tracking-tight text-[#234E2B] drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
                    Mood
                  </span>
                  <span className="font-display text-[2.6rem] sm:text-[3.2rem] font-extrabold leading-[0.82] tracking-tight text-[#234E2B] drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
                    Garden
                  </span>
                </div>

                {/* Tulip icon + little bee hovering */}
                <div className="relative flex items-center self-center shrink-0 ml-0.5">
                  <svg viewBox="0 0 32 44" className="h-8 w-6 sm:h-10 sm:w-8 shrink-0">
                    <path d="M 16 22 L 16 40" stroke="#5A9038" strokeWidth="3" strokeLinecap="round"/>
                    <path d="M 16 34 C 8 28 6 36 10 40 C 12 38 14 36 16 34 Z" fill="#6CA048" stroke="#2D4818" strokeWidth="1.5"/>
                    <path d="M 10 14 C 6 22 14 26 16 26 C 18 26 26 22 22 14 C 20 10 18 16 16 20 C 14 16 12 10 10 14 Z" fill="#E86060" stroke="#9E2A2A" strokeWidth="1.8"/>
                    <path d="M 12 14 C 10 8 16 4 16 12 C 16 4 22 8 20 14 C 18 12 14 12 12 14 Z" fill="#F07878" stroke="#9E2A2A" strokeWidth="1.5"/>
                  </svg>
                  {/* Cute bee doodle hovering above tulip */}
                  <span className="absolute -top-3.5 -right-3 text-xs select-none pointer-events-none transform rotate-12">
                    🐝
                  </span>
                </div>
              </div>
            </div>

            {/* Right side: Day Streak Badge box with sparkles */}
            <div className="relative z-10 shrink-0">
              <span className="absolute -top-3 -left-2 text-xs text-[#C49E35] select-none pointer-events-none">
                ✨
              </span>
              <span className="absolute -bottom-2 -right-1 text-xs text-[#88B048] select-none pointer-events-none">
                🌱
              </span>
              <div className="rounded-[1.35rem] border-[1.8px] border-[#BACB9E] bg-[#DCE7CB] px-4 py-2 sm:px-5 sm:py-2.5 text-center shadow-xs transition-transform hover:scale-105">
                <span className="block font-display text-2xl sm:text-3xl font-black leading-none text-[#234E2B]">
                  {streak}
                </span>
                <span className="text-[0.58rem] sm:text-[0.62rem] font-black uppercase tracking-wider text-[#234E2B]">
                  DAY STREAK
                </span>
              </div>
            </div>
          </header>

          {/* 2. TODAY'S BLOOM Card (Seeds directly inside) */}
          <section className="rounded-3xl border-2 border-dashed border-[#5A5244] bg-[#F7F3EA] p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5 mx-auto">
                <span className="text-xs">🌱</span>
                <h2 className="font-sans font-extrabold text-[0.68rem] uppercase tracking-widest text-[#6C6456]">
                  TODAY'S BLOOM — How does today feel?
                </h2>
                <span className="text-xs">🌱</span>
              </div>
              {isEditingToday && (
                <button
                  type="button"
                  onClick={() => {
                    setIsEditingToday(false);
                    setSelectedMood(null);
                    setNote("");
                  }}
                  className="text-xs font-bold text-[#6C6456] hover:text-[#2C261E] underline ml-2"
                >
                  Cancel
                </button>
              )}
            </div>

            {!ready ? (
              <p className="text-center py-6 text-sm text-muted-foreground">unrolling the garden hose…</p>
            ) : todayEntry ? (
              /* Already Planted Today State */
              <div className="rounded-2xl border-2 border-[#5A5244] bg-[#F0EAD8] p-4">
                <div className="flex items-center gap-3">
                  <Bloom entry={todayEntry} index={0} size={54} />
                  <div>
                    <span className="text-[0.62rem] font-extrabold uppercase tracking-widest text-[#6C6456]">
                      Planted Today
                    </span>
                    <h3 className="font-display text-2xl text-[#2C261E] leading-tight">
                      {moodById(todayEntry.mood).flower}
                    </h3>
                    <p className="text-xs text-[#5C5446]">{moodById(todayEntry.mood).whisper}</p>
                    {todayEntry.note && <p className="mt-1 text-xs font-bold text-[#2C261E]">"{todayEntry.note}"</p>}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedMood(todayEntry.mood);
                    setNote(todayEntry.note || "");
                  }}
                  className="mt-3 w-full rounded-full border-2 border-dashed border-[#5A5244] py-2 text-xs font-bold text-[#6C6456] hover:bg-[#E2DAC8] hover:text-[#2C261E] transition-all cursor-pointer shadow-xs active:scale-[0.98]"
                >
                  Change today's bloom ↺
                </button>
              </div>
            ) : (
              /* Seed Selection Grid Directly Inside Today's Bloom (Fixed Layout) */
              <div>
                <div className="grid grid-cols-3 gap-2 sm:gap-3 py-1">
                  {MOODS.map((m) => {
                    const imgInfo = SEED_IMAGES[m.id];
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setSelectedMood(m.id);
                          setNote("");
                        }}
                        className="group relative flex flex-col items-center justify-center p-1 border-0 bg-transparent cursor-pointer outline-none transition-all duration-200 hover:-translate-y-1"
                      >
                        <img
                          src={imgInfo.pair}
                          alt={`${m.flower} seed packet`}
                          className="w-full h-auto max-h-[135px] sm:max-h-[155px] object-contain transition-all duration-200 drop-shadow-[0_2px_6px_rgba(0,0,0,0.1)] group-hover:drop-shadow-[0_6px_12px_rgba(0,0,0,0.18)]"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          {/* 3. Garden Log Card */}
          <section className="rounded-3xl border-2 border-[#5A5244] bg-[#F5EFE4] p-4 sm:p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-lg">📋</span>
                <h3 className="font-display text-2xl text-[#2C261E]">Garden log</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveFeature("journal")}
                className="text-xs font-bold text-[#6C6456] hover:text-[#2C261E] hover:underline"
              >
                View all &gt;
              </button>
            </div>

            {entries.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-4">No flowers planted yet. Plant a seed above!</p>
            ) : (
              <div className="flex flex-col gap-2">
                {entries.slice(-3).reverse().map((entry, idx) => {
                  const m = moodById(entry.mood);
                  return (
                    <div
                      key={entry.date + idx}
                      className="flex items-center justify-between rounded-xl border border-[#D8D0C2] bg-[#FAF6EE] px-3 py-2 text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-base">{m.emoji}</span>
                        <div>
                          <span className="text-[0.65rem] text-[#7C7466] font-medium block">
                            {prettyDate(entry.date)}
                          </span>
                          <span className="font-bold text-[#2C261E] flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full inline-block" style={{ background: m.petalDeep }} />
                            {m.label}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="h-2 w-16 rounded-full bg-[#E5DDD0] overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${Math.min(100, ((idx + 1) / 5) * 100)}%`,
                              background: m.petalDeep,
                            }}
                          />
                        </div>
                        <span className="text-[0.65rem] font-bold text-[#6C6456]">
                          {idx + 1}/5 &gt;
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

        </div>
      </div>

      {/* ── POPUP MODAL FOR SEED NOTE & PLANT ACTION (Keeps main layout 100% stable) ── */}
      {activeMoodObj && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedMood(null);
            }
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-lg rounded-3xl border-3 border-[#5A5244] bg-[#EAE6E1] p-5 shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelectedMood(null)}
              className="absolute top-4 right-4 h-8 w-8 rounded-full border-2 border-[#C8C2B8] bg-white flex items-center justify-center font-bold text-sm text-[#5A5248] hover:bg-[#F5EFE4] transition-colors cursor-pointer z-10"
            >
              ✕
            </button>

            {/* Modal Subtitle Header */}
            <div className="text-center mb-3">
              <span className="text-[0.62rem] font-extrabold uppercase tracking-widest text-[#6C6456]">
                {todayEntry ? "Change Today's Bloom" : "Select Your Seed"}
              </span>
            </div>

            {/* Mini seed switcher grid inside popup modal */}
            <div className="grid grid-cols-6 gap-1.5 mb-4 p-1.5 rounded-2xl bg-[#DFD9D0] border-2 border-[#C8C0B2]">
              {MOODS.map((m) => {
                const isSel = selectedMood === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMood(m.id)}
                    className={`flex flex-col items-center justify-center p-1 rounded-xl transition-all cursor-pointer ${
                      isSel
                        ? "bg-[#FAF6EE] border-2 border-[#5A5244] scale-105 shadow-md"
                        : "opacity-65 hover:opacity-100 hover:scale-102 border-2 border-transparent"
                    }`}
                    title={m.flower}
                  >
                    <img
                      src={SEED_IMAGES[m.id].pair}
                      alt={m.flower}
                      className="h-12 sm:h-14 w-auto object-contain"
                    />
                    <span className="text-[0.52rem] font-extrabold text-[#4A4236] leading-none mt-0.5 truncate max-w-full">
                      {m.flower}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active selected seed artwork + title */}
            <div className="flex flex-col items-center text-center mb-4">
              <img
                src={SEED_IMAGES[activeMoodObj.id].pair}
                alt={activeMoodObj.flower}
                className="h-28 sm:h-32 w-auto object-contain drop-shadow-md mb-1.5 transition-all duration-200"
              />
              <span className="text-[0.62rem] font-extrabold uppercase tracking-widest text-[#6C6456]">
                {activeMoodObj.label} Seed
              </span>
              <h3 className="font-display text-2xl text-[#2C261E] leading-tight">
                {activeMoodObj.flower}
              </h3>
              <p className="text-xs text-[#5C5446] max-w-xs">{activeMoodObj.note}</p>
            </div>

            {/* Note input */}
            <div className="rounded-2xl border-2 border-[#5A5244] bg-white p-3.5 shadow-xs">
              <label
                htmlFor="modal-seed-note"
                className="block text-[0.62rem] font-extrabold uppercase tracking-widest text-[#6C6456] mb-1.5"
              >
                A little note on the seed tag (optional)
              </label>
              <input
                id="modal-seed-note"
                value={note}
                maxLength={80}
                onChange={(e) => setNote(e.target.value)}
                placeholder="had coffee with mom…"
                className="w-full rounded-xl border-2 border-[#C8C2B8] bg-[#FAF8F5] px-3 py-2.5 text-sm text-[#2C261E] outline-none font-sans"
                autoFocus
              />

              {/* Plant / Update button */}
              <button
                type="button"
                onClick={() => handlePlant(activeMoodObj.id, note.trim() || undefined)}
                style={{ background: SEED_IMAGES[activeMoodObj.id].color }}
                className="mt-3 w-full rounded-full border-2 border-[#2C261E] py-2.5 font-display text-lg font-bold text-[#2A1808] shadow-md hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
              >
                {todayEntry ? `Update to ${activeMoodObj.flower} 🌱` : `Plant my ${activeMoodObj.flower} 🌱`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Menu + Seed Pouch Drawer + Modals */}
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

