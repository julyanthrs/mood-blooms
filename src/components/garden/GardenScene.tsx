import { useEffect, useRef } from "react";
import { Bloom, Sprout } from "./Bloom";
import { moodById, prettyDate, seeded, type Entry } from "@/lib/moods";

type Props = { entries: Entry[]; freshDate?: string | null };

export function GardenScene({ entries, freshDate }: Props) {
  const blooms = [...entries]; // oldest -> newest, newest at the right of the bed
  const bedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bedRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [blooms.length]);

  return (
    <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[2.25rem] ink-outline bg-sky">
      {/* sky */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, var(--sky), var(--sky-low) 72%)" }}
        />
        <svg viewBox="0 0 100 100" className="sun-spin absolute -right-6 top-6 h-24 w-24">
          <g fill="var(--sun)">
            {Array.from({ length: 12 }).map((_, i) => (
              <rect key={i} x="47" y="4" width="6" height="18" rx="3" transform={`rotate(${i * 30} 50 50)`} />
            ))}
          </g>
          <circle cx="50" cy="50" r="26" fill="var(--sun)" />
        </svg>
        <div className="cloud-drift absolute left-0 top-12 w-full">
          <div className="ml-2 h-8 w-24 rounded-full bg-cream/80 shadow-[18px_6px_0_-2px_var(--cream)]" />
        </div>
        <div
          className="cloud-drift absolute left-0 top-28 w-full"
          style={{ animationDuration: "52s", animationDelay: "-18s" }}
        >
          <div className="h-6 w-16 rounded-full bg-cream/60 shadow-[14px_4px_0_-2px_var(--cream)]" />
        </div>
      </div>

      {/* hills */}
      <svg viewBox="0 0 390 90" className="absolute bottom-[104px] w-full" preserveAspectRatio="none">
        <path d="M0 90 C 60 34, 120 44, 190 66 C 250 84, 320 40, 390 62 L390 90 Z" fill="var(--meadow)" />
        <path d="M0 90 C 80 62, 150 76, 230 72 C 300 68, 350 82, 390 76 L390 90 Z" fill="var(--meadow-deep)" />
      </svg>

      {/* bed */}
      <div className="relative flex min-h-[320px] flex-col justify-end px-4 pt-24">
        {blooms.length === 0 ? (
          <div className="relative z-10 mx-auto flex max-w-[15rem] flex-col items-center gap-2 pb-6 text-center">
            <Sprout />
            <p className="font-display text-xl leading-tight">Your patch is bare</p>
            <p className="text-sm leading-snug text-muted-foreground">
              Plant today&rsquo;s feeling below and something will come up.
            </p>
          </div>
        ) : (
          <div ref={bedRef} className="no-scrollbar absolute inset-x-0 bottom-1 z-10 flex items-end gap-1 overflow-x-auto px-4">
            {blooms.map((e, i) => {
              const rnd = seeded(e.date + "pos");
              return (
                <div
                  key={e.date}
                  className={`group relative shrink-0 ${e.date === freshDate ? "bloom-pop" : ""}`}
                  style={{ marginBottom: rnd() * 10 - 4, zIndex: 20 - (i % 6) }}
                  title={`${prettyDate(e.date)} — ${moodById(e.mood).flower}`}
                >
                  <Bloom entry={e} index={i} size={62 + Math.round(rnd() * 16)} />
                  <span className="pointer-events-none absolute -top-1 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-cream px-2 py-0.5 text-[0.6rem] font-bold shadow-[var(--shadow-lift)] group-hover:block">
                    {prettyDate(e.date)}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* soil */}
      <div className="relative -mt-6 h-28">
        <svg viewBox="0 0 390 96" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          <path d="M0 18 C 70 6, 140 26, 200 18 C 270 8, 330 24, 390 14 L390 96 L0 96 Z" fill="var(--soil)" />
          <path d="M0 44 C 80 32, 150 52, 230 44 C 300 38, 350 52, 390 44 L390 96 L0 96 Z" fill="var(--soil-deep)" />
        </svg>
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-6 opacity-60">
          {["🪱", "🍄", "🪨"].map((s) => (
            <span key={s} className="text-lg">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
