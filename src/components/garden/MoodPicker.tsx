import { useState } from "react";
import { MOODS, type MoodId } from "@/lib/moods";

type Props = {
  onPlant: (mood: MoodId, note?: string) => void;
};

export function MoodPicker({ onPlant }: Props) {
  const [selected, setSelected] = useState<MoodId | null>(null);
  const [note, setNote] = useState("");
  const active = MOODS.find((m) => m.id === selected) ?? null;

  return (
    <section className="px-4">
      <header className="mb-3 flex items-baseline justify-between">
        <h2 className="text-2xl">How does today feel?</h2>
        <span className="label-tag text-muted-foreground">pick a seed</span>
      </header>

      <div className="grid grid-cols-2 gap-3">
        {MOODS.map((m, i) => {
          const isOn = selected === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelected(m.id)}
              className={`wiggle-hover relative overflow-hidden rounded-2xl ink-outline px-3 pb-3 pt-8 text-left ${
                isOn ? "bg-cream" : "bg-card/70"
              }`}
              style={{
                transform: isOn
                  ? "rotate(0deg) translateY(-4px)"
                  : `rotate(${i % 2 ? 1.2 : -1.2}deg)`,
                borderColor: isOn ? m.petalDeep : undefined,
              }}
              aria-pressed={isOn}
            >
              <span
                className="absolute left-0 right-0 top-0 h-6"
                style={{ background: m.petal, borderBottom: `2.5px solid ${m.petalDeep}` }}
              />
              <span className="absolute right-2 top-0.5 text-base">{m.emoji}</span>
              <span className="block font-display text-xl leading-none">{m.label}</span>
              <span className="mt-1 block text-xs leading-tight text-muted-foreground">
                {m.note}
              </span>
              <span className="label-tag mt-2 block" style={{ color: m.petalDeep }}>
                {m.flower}
              </span>
            </button>
          );
        })}
      </div>

      {active && (
        <div className="mt-4 rounded-2xl ink-outline bg-card p-3">
          <label htmlFor="note" className="label-tag mb-2 block text-muted-foreground">
            a little note on the seed tag (optional)
          </label>
          <input
            id="note"
            value={note}
            maxLength={80}
            onChange={(e) => setNote(e.target.value)}
            placeholder="had coffee with mom…"
            className="w-full rounded-xl border-2 border-input bg-background px-3 py-2 text-base outline-none placeholder:text-muted-foreground/70 focus:border-ring"
          />
          <button
            type="button"
            onClick={() => onPlant(active.id, note.trim() || undefined)}
            className="wiggle-hover mt-3 w-full rounded-full ink-outline px-4 py-3 font-display text-xl text-primary-foreground"
            style={{ background: "var(--primary)", borderColor: "var(--foreground)" }}
          >
            Plant my {active.flower} 🌱
          </button>
        </div>
      )}
    </section>
  );
}
