import { useEffect, useRef, useState } from "react";
import { MOODS, type MoodId } from "@/lib/moods";

type Props = {
  onPlant: (mood: MoodId, note?: string) => void;
  /** Optional callback ref so parent can open the drawer imperatively */
  onRegisterOpen?: (openFn: () => void) => void;
};

// Seed particle emoji per mood
const SEED_PARTICLES: Record<MoodId, string> = {
  joy: "🌰🌰",
  calm: "🫐🫧",
  love: "🌸🌸",
  spark: "✨⚡",
  gloom: "💧💧",
  tired: "🟢🟢",
};

// Flower illustration per mood (big emoji for the card centre)
const FLOWER_ART: Record<MoodId, string> = {
  joy: "🌻",
  calm: "🫐",
  love: "🌷",
  spark: "🌼",
  gloom: "🌧️",
  tired: "🌿",
};

export function SeedDrawer({ onPlant, onRegisterOpen }: Props) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<MoodId | null>(null);
  const [note, setNote] = useState("");
  const overlayRef = useRef<HTMLDivElement>(null);
  const active = MOODS.find((m) => m.id === selected) ?? null;

  // Register the open function with the parent
  useEffect(() => {
    onRegisterOpen?.(() => setOpen(true));
  }, [onRegisterOpen]);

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
      if (overlayRef.current && e.target === overlayRef.current) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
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

      {/* Full-screen overlay */}
      <div
        ref={overlayRef}
        aria-hidden={!open}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px",
          background: "oklch(0.15 0.04 140 / 0.45)",
          backdropFilter: open ? "blur(12px)" : "blur(0px)",
          WebkitBackdropFilter: open ? "blur(12px)" : "blur(0px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.32s ease, backdrop-filter 0.32s ease",
        }}
      >
        {/* Popup card */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Choose a seed to plant"
          style={{
            background: "oklch(0.99 0.01 100 / 0.82)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderRadius: "2rem",
            border: "2px solid oklch(1 0 0 / 0.6)",
            boxShadow: "0 32px 80px -16px oklch(0.2 0.06 140 / 0.45), 0 0 0 1px oklch(1 0 0 / 0.3) inset",
            padding: "24px 20px 28px",
            width: "100%",
            maxWidth: 460,
            maxHeight: "90dvh",
            overflowY: "auto",
            transform: open ? "scale(1) translateY(0)" : "scale(0.92) translateY(24px)",
            transition: "transform 0.38s cubic-bezier(0.2,1.2,0.4,1)",
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  fontSize: "0.6rem",
                  color: "var(--muted-foreground)",
                  marginBottom: 2,
                }}
              >
                seed pouch
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.6rem",
                  margin: 0,
                  lineHeight: 1.1,
                  color: "var(--foreground)",
                }}
              >
                Pick a seed 🌱
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close seed picker"
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                border: "2px solid var(--border)",
                background: "oklch(0.98 0.01 100 / 0.6)",
                cursor: "pointer",
                display: "grid",
                placeItems: "center",
                fontSize: "0.85rem",
                color: "var(--muted-foreground)",
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              ✕
            </button>
          </div>

          {/* Seed packet grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 12,
            }}
          >
            {MOODS.map((m, i) => {
              const isOn = selected === m.id;
              const altRot = i % 2 === 0 ? -1.5 : 1.5;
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
                    display: "flex",
                    flexDirection: "column",
                    borderRadius: "1rem",
                    border: `2.5px solid ${isOn ? m.petalDeep : "oklch(0.85 0.03 100)"}`,
                    boxShadow: isOn
                      ? `0 0 0 3px ${m.petal}, 0 8px 24px -8px ${m.petalDeep}55`
                      : "0 4px 16px -6px oklch(0.4 0.04 140 / 0.22)",
                    overflow: "hidden",
                    cursor: "pointer",
                    transform: isOn ? "rotate(0deg) scale(1.06) translateY(-3px)" : `rotate(${altRot}deg)`,
                    transition: "all 0.22s cubic-bezier(0.2,1.4,0.4,1)",
                    background: isOn ? "oklch(0.99 0.02 100 / 0.95)" : "oklch(0.99 0.01 100 / 0.75)",
                  }}
                >
                  {/* Coloured packet top band */}
                  <div
                    style={{
                      background: m.petal,
                      padding: "10px 8px 6px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 2,
                      borderBottom: `2px solid ${m.petalDeep}`,
                      position: "relative",
                    }}
                  >
                    {/* Hang hole */}
                    <div
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        border: `2px solid ${m.petalDeep}`,
                        background: "oklch(1 0 0 / 0.5)",
                        marginBottom: 4,
                      }}
                    />
                    {/* Flower art */}
                    <span style={{ fontSize: "2rem", lineHeight: 1 }}>
                      {FLOWER_ART[m.id]}
                    </span>
                    {/* Seed particles */}
                    <span style={{ fontSize: "0.7rem", opacity: 0.75 }}>
                      {SEED_PARTICLES[m.id]}
                    </span>
                  </div>

                  {/* Packet body */}
                  <div
                    style={{
                      padding: "6px 8px 4px",
                      flexGrow: 1,
                      background: "oklch(0.98 0.02 80 / 0.85)",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "0.58rem",
                        color: "var(--muted-foreground)",
                        lineHeight: 1.3,
                        textAlign: "center",
                        margin: 0,
                      }}
                    >
                      {m.note}
                    </p>
                  </div>

                  {/* Flower name strip at bottom */}
                  <div
                    style={{
                      background: m.petal,
                      borderTop: `2px solid ${m.petalDeep}`,
                      padding: "4px 6px",
                      textAlign: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontWeight: 800,
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        fontSize: "0.52rem",
                        color: m.petalDeep,
                      }}
                    >
                      {m.flower}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Note + plant button — slides in when a seed is selected */}
          <div
            style={{
              overflow: "hidden",
              maxHeight: active ? 200 : 0,
              opacity: active ? 1 : 0,
              transition: "max-height 0.35s cubic-bezier(0.2,1.2,0.4,1), opacity 0.25s ease",
            }}
          >
            <div
              style={{
                marginTop: 16,
                borderRadius: "1.15rem",
                border: "2px solid oklch(0.88 0.04 100)",
                background: "oklch(0.99 0.01 100 / 0.7)",
                padding: 14,
                boxShadow: "0 4px 20px -8px oklch(0.4 0.06 140 / 0.15)",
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
                  fontSize: "0.58rem",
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
                  background: "oklch(1 0 0 / 0.6)",
                  padding: "8px 12px",
                  fontSize: "0.9rem",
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
                  background: active ? active.petal : "var(--primary)",
                  color: "var(--foreground)",
                  padding: "11px 16px",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.1rem",
                  cursor: "pointer",
                  boxShadow: "var(--shadow-sticker)",
                  fontWeight: 700,
                }}
              >
                Plant my {active?.flower} 🌱
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
