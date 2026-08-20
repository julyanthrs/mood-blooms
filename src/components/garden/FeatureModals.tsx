import { useEffect, useRef } from "react";
import { MOODS, dayKeyOffset, moodById, prettyDate, type Entry, type MoodId } from "@/lib/moods";
import type { FeatureId } from "./FloatingMenu";

type Props = {
  activeFeature: FeatureId | null;
  entries: Entry[];
  onClose: () => void;
  onClear: () => void;
};

const FEATURE_META: Record<
  FeatureId,
  { icon: string; title: string; color: string; border: string }
> = {
  weather: {
    icon: "⛅",
    title: "Two weeks of weather",
    color: "oklch(0.88 0.08 220)",
    border: "oklch(0.68 0.1 225)",
  },
  growing: {
    icon: "🌺",
    title: "What's growing",
    color: "oklch(0.87 0.11 10)",
    border: "oklch(0.65 0.16 12)",
  },
  journal: {
    icon: "🌿",
    title: "Garden journal",
    color: "oklch(0.83 0.13 140)",
    border: "oklch(0.62 0.14 148)",
  },
};

export function FeatureModals({ activeFeature, entries, onClose, onClear }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const isOpen = activeFeature !== null;

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const meta = activeFeature ? FEATURE_META[activeFeature] : null;

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "oklch(0.25 0.04 140 / 0.38)",
          backdropFilter: "blur(4px)",
          WebkitBackdropFilter: "blur(4px)",
          zIndex: 60,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Modal panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={meta?.title}
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          zIndex: 70,
          width: "min(92vw, 440px)",
          maxHeight: "80dvh",
          overflowY: "auto",
          background: "var(--paper)",
          border: `2.5px solid ${meta?.border ?? "var(--border)"}`,
          borderRadius: "1.75rem",
          boxShadow: "0 32px 80px -16px oklch(0.3 0.06 140 / 0.35)",
          padding: "0 20px 28px",
          transform: isOpen
            ? "translate(-50%, -50%) scale(1)"
            : "translate(-50%, -48%) scale(0.88)",
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "transform 0.36s cubic-bezier(0.2, 1.3, 0.4, 1), opacity 0.28s ease",
        }}
      >
        {/* Header */}
        <div
          style={{
            position: "sticky",
            top: 0,
            background: "var(--paper)",
            paddingTop: 20,
            paddingBottom: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            zIndex: 2,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: meta?.color ?? "var(--muted)",
                border: `2.5px solid ${meta?.border ?? "var(--border)"}`,
                display: "grid",
                placeItems: "center",
                fontSize: "1.4rem",
                flexShrink: 0,
                boxShadow: "var(--shadow-sticker)",
              }}
            >
              {meta?.icon}
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.45rem",
                margin: 0,
                lineHeight: 1.15,
              }}
            >
              {meta?.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              border: "2px solid var(--border)",
              background: "var(--card)",
              cursor: "pointer",
              display: "grid",
              placeItems: "center",
              fontSize: "0.9rem",
              color: "var(--muted-foreground)",
              fontWeight: 700,
              flexShrink: 0,
              boxShadow: "var(--shadow-sticker)",
            }}
          >
            ✕
          </button>
        </div>

        {/* Content — only render when open to avoid flicker */}
        {activeFeature === "weather" && <WeatherPanel entries={entries} />}
        {activeFeature === "growing" && <GrowingPanel entries={entries} />}
        {activeFeature === "journal" && <JournalPanel entries={entries} onClear={onClear} />}
      </div>
    </>
  );
}

/* ── Weather panel ──────────────────────────────────────────── */
function WeatherPanel({ entries }: { entries: Entry[] }) {
  const byDate = new Map(entries.map((e) => [e.date, e] as const));
  const strip = Array.from({ length: 14 }, (_, i) => {
    const key = dayKeyOffset(13 - i);
    return { key, entry: byDate.get(key) };
  });

  return (
    <div>
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.14em",
          fontSize: "0.62rem",
          color: "var(--muted-foreground)",
          marginBottom: 16,
        }}
      >
        oldest → today
      </p>

      {/* Bar chart */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 6,
          background: "var(--card)",
          border: "2.5px solid var(--border)",
          borderRadius: "1.15rem",
          padding: "16px 12px 10px",
          boxShadow: "var(--shadow-sticker)",
          marginBottom: 20,
        }}
      >
        {strip.map(({ key, entry }) => {
          const m = entry ? moodById(entry.mood) : null;
          return (
            <div
              key={key}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
              }}
              title={m ? `${prettyDate(key)} — ${m.flower}` : prettyDate(key)}
            >
              <span style={{ fontSize: "0.85rem" }}>{m ? m.emoji : ""}</span>
              <span
                style={{
                  width: "100%",
                  borderRadius: 6,
                  border: "2px solid",
                  background: m ? m.petal : "var(--muted)",
                  borderColor: m ? m.petalDeep : "var(--border)",
                  height: m ? 34 : 14,
                  transition: "height 0.3s ease",
                }}
              />
              <span
                style={{
                  fontSize: "0.52rem",
                  fontWeight: 700,
                  color: "var(--muted-foreground)",
                }}
              >
                {key.slice(-2)}
              </span>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        {MOODS.map((m) => (
          <div
            key={m.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              background: "var(--card)",
              border: `2px solid ${m.petalDeep}`,
              borderRadius: 999,
              padding: "4px 10px 4px 5px",
              boxShadow: "var(--shadow-sticker)",
            }}
          >
            <span
              style={{
                width: 22,
                height: 22,
                borderRadius: "50%",
                background: m.petal,
                border: `2px solid ${m.petalDeep}`,
                display: "grid",
                placeItems: "center",
                fontSize: "0.75rem",
              }}
            >
              {m.emoji}
            </span>
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 700,
                fontSize: "0.7rem",
                color: m.petalDeep,
              }}
            >
              {m.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Growing panel ──────────────────────────────────────────── */
function GrowingPanel({ entries }: { entries: Entry[] }) {
  const map = new Map<MoodId, number>();
  entries.forEach((e) => map.set(e.mood, (map.get(e.mood) ?? 0) + 1));
  const census = MOODS.map((m) => ({ mood: m, count: map.get(m.id) ?? 0 })).sort(
    (a, b) => b.count - a.count,
  );

  const total = entries.length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {census.map(({ mood, count }, i) => {
        const pct = total > 0 ? Math.round((count / total) * 100) : 0;
        return (
          <div
            key={mood.id}
            style={{
              background: "var(--card)",
              border: "2.5px solid var(--border)",
              borderRadius: "1.15rem",
              padding: "12px 14px",
              boxShadow: "var(--shadow-sticker)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Background fill bar */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: mood.petal,
                opacity: 0.18,
                width: `${pct}%`,
                borderRadius: "1.1rem",
                transition: "width 0.5s ease",
                animationDelay: `${i * 80}ms`,
              }}
            />
            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: mood.petal,
                  border: `2.5px solid ${mood.petalDeep}`,
                  display: "grid",
                  placeItems: "center",
                  fontSize: "1.2rem",
                  flexShrink: 0,
                  boxShadow: "var(--shadow-sticker)",
                }}
              >
                {mood.emoji}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <span
                  style={{
                    display: "block",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.1rem",
                    lineHeight: 1,
                  }}
                >
                  {mood.flower}
                </span>
                <span
                  style={{
                    fontSize: "0.72rem",
                    color: "var(--muted-foreground)",
                    fontWeight: 600,
                  }}
                >
                  {mood.label} • {pct}% of days
                </span>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.8rem",
                  color: mood.petalDeep,
                  lineHeight: 1,
                }}
              >
                {count}
              </span>
            </div>
          </div>
        );
      })}

      {total === 0 && (
        <p
          style={{
            textAlign: "center",
            color: "var(--muted-foreground)",
            fontFamily: "var(--font-display)",
            fontSize: "1rem",
            padding: "20px 0",
          }}
        >
          Nothing planted yet 🌱
        </p>
      )}
    </div>
  );
}

/* ── Journal panel ──────────────────────────────────────────── */
function JournalPanel({ entries, onClear }: { entries: Entry[]; onClear: () => void }) {
  const sorted = [...entries].reverse();

  return (
    <div>
      {sorted.length === 0 ? (
        <p
          style={{
            textAlign: "center",
            color: "var(--muted-foreground)",
            fontFamily: "var(--font-display)",
            fontSize: "1rem",
            padding: "20px 0",
          }}
        >
          Your journal is empty 📔
        </p>
      ) : (
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          {sorted.map((e) => {
            const m = moodById(e.mood);
            return (
              <li
                key={e.date}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  background: "var(--card)",
                  border: "2.5px solid var(--border)",
                  borderRadius: "1rem",
                  padding: "10px 14px",
                  boxShadow: "var(--shadow-sticker)",
                }}
              >
                <span
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    background: m.petal,
                    border: `2px solid ${m.petalDeep}`,
                    display: "grid",
                    placeItems: "center",
                    fontSize: "1rem",
                    flexShrink: 0,
                  }}
                >
                  {m.emoji}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span
                    style={{
                      display: "block",
                      fontFamily: "var(--font-display)",
                      fontSize: "1rem",
                      lineHeight: 1.1,
                      color: m.petalDeep,
                    }}
                  >
                    {m.flower}
                  </span>
                  {e.note && (
                    <span
                      style={{
                        display: "block",
                        fontSize: "0.78rem",
                        color: "var(--muted-foreground)",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      "{e.note}"
                    </span>
                  )}
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    fontSize: "0.58rem",
                    color: "var(--muted-foreground)",
                    textAlign: "right",
                    flexShrink: 0,
                  }}
                >
                  {prettyDate(e.date)}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      {sorted.length > 0 && (
        <button
          type="button"
          onClick={() => {
            if (confirm("Pull up every flower and start a new garden?")) onClear();
          }}
          style={{
            display: "block",
            margin: "18px auto 0",
            fontFamily: "var(--font-sans)",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.14em",
            fontSize: "0.62rem",
            color: "var(--muted-foreground)",
            background: "transparent",
            border: "2px dashed var(--border)",
            borderRadius: 999,
            padding: "8px 16px",
            cursor: "pointer",
          }}
        >
          start a new garden
        </button>
      )}
    </div>
  );
}
