import { useEffect, useRef, useState } from "react";
import { MOODS, type MoodId } from "@/lib/moods";

// Import the generated seed packet images
import sunbudImg from "@/assets/seeds/sunbud.jpg";
import hushbellImg from "@/assets/seeds/hushbell.jpg";
import tulipheartImg from "@/assets/seeds/tulipheart.jpg";
import zingdaisyImg from "@/assets/seeds/zingdaisy.jpg";
import dewdropirisImg from "@/assets/seeds/dewdropiris.jpg";
import mosspuffImg from "@/assets/seeds/mosspuff.jpg";

const SEED_IMAGES: Record<MoodId, string> = {
  joy: sunbudImg,
  calm: hushbellImg,
  love: tulipheartImg,
  spark: zingdaisyImg,
  gloom: dewdropirisImg,
  tired: mosspuffImg,
};

type Props = {
  onPlant: (mood: MoodId, note?: string) => void;
  /** Optional callback ref so parent can open the drawer imperatively */
  onRegisterOpen?: (openFn: () => void) => void;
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

  // Close on outside click (clicking the backdrop)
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

      {/* Full-screen glassmorphism overlay */}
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
          padding: "20px 16px",
          background: "oklch(0.12 0.04 140 / 0.5)",
          backdropFilter: open ? "blur(14px) saturate(1.4)" : "blur(0px)",
          WebkitBackdropFilter: open ? "blur(14px) saturate(1.4)" : "blur(0px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease, backdrop-filter 0.3s ease",
        }}
      >
        {/* Popup panel */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Choose a seed to plant"
          style={{
            background: "oklch(0.99 0.015 90 / 0.88)",
            backdropFilter: "blur(30px)",
            WebkitBackdropFilter: "blur(30px)",
            borderRadius: "2rem",
            border: "2px solid oklch(1 0 0 / 0.7)",
            boxShadow:
              "0 40px 80px -20px oklch(0.2 0.06 140 / 0.5), 0 0 0 1px oklch(1 0 0 / 0.4) inset",
            padding: "22px 18px 24px",
            width: "100%",
            maxWidth: 480,
            maxHeight: "92dvh",
            overflowY: "auto",
            transform: open
              ? "scale(1) translateY(0)"
              : "scale(0.9) translateY(28px)",
            transition: "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 18,
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  fontSize: "0.58rem",
                  color: "var(--muted-foreground)",
                  marginBottom: 3,
                }}
              >
                seed pouch
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.55rem",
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
                background: "oklch(0.97 0.01 100 / 0.7)",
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

          {/* Seed packet grid — 3 columns */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 14,
            }}
          >
            {MOODS.map((m, i) => {
              const isOn = selected === m.id;
              const baseRotate = i % 2 === 0 ? -2 : 2;
              return (
                <button
                  key={m.id}
                  type="button"
                  id={`seed-option-${m.id}`}
                  onClick={() => setSelected(isOn ? null : m.id)}
                  aria-pressed={isOn}
                  style={{
                    padding: 0,
                    border: isOn ? `3px solid ${m.petalDeep}` : "3px solid transparent",
                    background: "#fff",
                    cursor: "pointer",
                    transform: isOn
                      ? "rotate(0deg) scale(1.1) translateY(-6px)"
                      : `rotate(${baseRotate}deg) scale(1)`,
                    transition: "transform 0.28s cubic-bezier(0.2,1.4,0.4,1), box-shadow 0.2s ease, border 0.2s ease",
                    boxShadow: isOn
                      ? `0 8px 24px -4px ${m.petalDeep}66, 0 0 0 4px ${m.petal}55`
                      : "0 3px 10px rgba(0,0,0,0.13)",
                    outline: "none",
                    borderRadius: "0.9rem",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={SEED_IMAGES[m.id]}
                    alt={m.flower}
                    draggable={false}
                    style={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Note + plant button — slides in when seed is selected */}
          <div
            style={{
              overflow: "hidden",
              maxHeight: active ? 220 : 0,
              opacity: active ? 1 : 0,
              transition:
                "max-height 0.38s cubic-bezier(0.2,1.2,0.4,1), opacity 0.28s ease",
            }}
          >
            <div
              style={{
                marginTop: 18,
                borderRadius: "1.25rem",
                border: "2px solid oklch(0.88 0.04 100)",
                background: "oklch(0.99 0.01 100 / 0.75)",
                padding: 14,
                boxShadow: "0 4px 20px -8px oklch(0.4 0.06 140 / 0.12)",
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
                  background: "oklch(1 0 0 / 0.65)",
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
                  padding: "12px 16px",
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
