import { useEffect, useRef, useState } from "react";
import { MOODS, type MoodId } from "@/lib/moods";

type Props = {
  onPlant: (mood: MoodId, note?: string) => void;
};

export function SeedDrawer({ onPlant }: Props) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<MoodId | null>(null);
  const [note, setNote] = useState("");
  const drawerRef = useRef<HTMLDivElement>(null);
  const active = MOODS.find((m) => m.id === selected) ?? null;

  // Reset state when closed
  useEffect(() => {
    if (!open) {
      setSelected(null);
      setNote("");
    }
  }, [open]);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    // slight delay so the open-click doesn't immediately close it
    const t = setTimeout(() => document.addEventListener("mousedown", handleClick), 50);
    return () => {
      clearTimeout(t);
      document.removeEventListener("mousedown", handleClick);
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function handlePlant() {
    if (!active) return;
    onPlant(active.id, note.trim() || undefined);
    setOpen(false);
  }

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          background: "oklch(0.3 0.04 140 / 0.28)",
          backdropFilter: "blur(2px)",
          zIndex: 40,
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.28s ease",
        }}
      />

      {/* Seed FAB */}
      <button
        type="button"
        id="seed-drawer-trigger"
        onClick={() => setOpen(true)}
        aria-label="Open seed selector"
        className="wiggle-hover"
        style={{
          position: "fixed",
          bottom: 28,
          left: 20,
          width: 58,
          height: 58,
          borderRadius: "50%",
          background: "var(--bloom-joy)",
          border: "2.5px solid var(--foreground)",
          boxShadow: "var(--shadow-sticker)",
          cursor: "pointer",
          display: "grid",
          placeItems: "center",
          fontSize: "1.6rem",
          zIndex: 50,
          transition: "transform 0.25s cubic-bezier(0.2,1.4,0.4,1)",
        }}
      >
        🌱
      </button>

      {/* Drawer */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Choose a seed to plant"
        className={`seed-drawer ${open ? "seed-drawer-open" : ""}`}
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: "var(--paper)",
          borderTop: "2.5px solid var(--border)",
          borderRadius: "2rem 2rem 0 0",
          boxShadow: "0 -12px 48px -12px oklch(0.4 0.06 140 / 0.28)",
          padding: "0 16px 32px",
          maxHeight: "88dvh",
          overflowY: "auto",
          transform: open ? "translateY(0)" : "translateY(105%)",
          transition: "transform 0.38s cubic-bezier(0.32, 0.94, 0.6, 1)",
        }}
      >
        {/* Handle */}
        <div
          style={{
            width: 44,
            height: 5,
            borderRadius: 99,
            background: "var(--border)",
            margin: "12px auto 20px",
          }}
        />

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                fontSize: "0.62rem",
                color: "var(--muted-foreground)",
              }}
            >
              seed pouch
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.7rem",
                margin: 0,
                lineHeight: 1.1,
              }}
            >
              Pick a seed 🌱
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close seed drawer"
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
            }}
          >
            ✕
          </button>
        </div>

        {/* Seed grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
          }}
        >
          {MOODS.map((m, i) => {
            const isOn = selected === m.id;
            return (
              <button
                key={m.id}
                type="button"
                id={`seed-option-${m.id}`}
                onClick={() => setSelected(isOn ? null : m.id)}
                aria-pressed={isOn}
                className="wiggle-hover"
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "1.15rem",
                  border: `2.5px solid ${isOn ? m.petalDeep : "var(--border)"}`,
                  boxShadow: isOn
                    ? `0 0 0 3px ${m.petal}, var(--shadow-sticker)`
                    : "var(--shadow-sticker)",
                  padding: "32px 12px 12px",
                  textAlign: "left",
                  background: isOn ? "var(--cream)" : "var(--card)",
                  cursor: "pointer",
                  transform: isOn
                    ? "rotate(0deg) translateY(-4px)"
                    : `rotate(${i % 2 ? 1.2 : -1.2}deg)`,
                  transition: "all 0.22s cubic-bezier(0.2,1.4,0.4,1)",
                }}
              >
                {/* Color stripe */}
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: 0,
                    height: 24,
                    background: m.petal,
                    borderBottom: `2.5px solid ${m.petalDeep}`,
                  }}
                />
                <span style={{ position: "absolute", right: 8, top: 2, fontSize: "1rem" }}>
                  {m.emoji}
                </span>
                <span
                  style={{
                    display: "block",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.2rem",
                    lineHeight: 1,
                  }}
                >
                  {m.label}
                </span>
                <span
                  style={{
                    display: "block",
                    fontSize: "0.72rem",
                    color: "var(--muted-foreground)",
                    lineHeight: 1.3,
                    marginTop: 3,
                  }}
                >
                  {m.note}
                </span>
                <span
                  style={{
                    display: "block",
                    fontFamily: "var(--font-sans)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.14em",
                    fontSize: "0.58rem",
                    color: m.petalDeep,
                    marginTop: 6,
                  }}
                >
                  {m.flower}
                </span>
              </button>
            );
          })}
        </div>

        {/* Note + plant button */}
        {active && (
          <div
            className="seed-note-slide"
            style={{
              marginTop: 16,
              borderRadius: "1.15rem",
              border: "2.5px solid var(--border)",
              background: "var(--card)",
              padding: 12,
              boxShadow: "var(--shadow-sticker)",
              animation: "seed-note-slide-in 0.32s cubic-bezier(0.2,1.4,0.4,1) both",
            }}
          >
            <label
              htmlFor="seed-drawer-note"
              style={{
                display: "block",
                fontFamily: "var(--font-sans)",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                fontSize: "0.62rem",
                color: "var(--muted-foreground)",
                marginBottom: 8,
              }}
            >
              a little note on the seed tag (optional)
            </label>
            <input
              id="seed-drawer-note"
              value={note}
              maxLength={80}
              onChange={(e) => setNote(e.target.value)}
              placeholder="had coffee with mom…"
              style={{
                width: "100%",
                borderRadius: "0.75rem",
                border: "2px solid var(--input)",
                background: "var(--background)",
                padding: "8px 12px",
                fontSize: "0.95rem",
                outline: "none",
                fontFamily: "var(--font-sans)",
                color: "var(--foreground)",
                boxSizing: "border-box",
              }}
            />
            <button
              type="button"
              id="seed-drawer-plant-btn"
              onClick={handlePlant}
              className="wiggle-hover"
              style={{
                marginTop: 12,
                width: "100%",
                borderRadius: 999,
                border: "2.5px solid var(--foreground)",
                background: "var(--primary)",
                color: "var(--primary-foreground)",
                padding: "12px 16px",
                fontFamily: "var(--font-display)",
                fontSize: "1.15rem",
                cursor: "pointer",
                boxShadow: "var(--shadow-sticker)",
              }}
            >
              Plant my {active.flower} 🌱
            </button>
          </div>
        )}
      </div>
    </>
  );
}
