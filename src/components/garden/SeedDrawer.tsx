import { useEffect, useRef, useState } from "react";
import { MOODS, type MoodId } from "@/lib/moods";

// Map mood IDs to cropped photo pair assets
const SEED_IMAGES: Record<
  MoodId,
  { pair: string; packet: string; seeds: string; title: string; color: string }
> = {
  joy: {
    pair: "/seeds/joy_pair_trans.png",
    packet: "/seeds/joy_packet_trans.png",
    seeds: "/seeds/joy_seeds_trans.png",
    title: "Sunbud",
    color: "#F0B828",
  },
  calm: {
    pair: "/seeds/calm_pair_trans.png",
    packet: "/seeds/calm_packet_trans.png",
    seeds: "/seeds/calm_seeds_trans.png",
    title: "Hushbell",
    color: "#C0AEE0",
  },
  love: {
    pair: "/seeds/love_pair_trans.png",
    packet: "/seeds/love_packet_trans.png",
    seeds: "/seeds/love_seeds_trans.png",
    title: "Loved",
    color: "#EEA0B8",
  },
  spark: {
    pair: "/seeds/spark_pair_trans.png",
    packet: "/seeds/spark_packet_trans.png",
    seeds: "/seeds/spark_seeds_trans.png",
    title: "Fizzy",
    color: "#F0A050",
  },
  gloom: {
    pair: "/seeds/gloom_pair_trans.png",
    packet: "/seeds/gloom_packet_trans.png",
    seeds: "/seeds/gloom_seeds_trans.png",
    title: "Rainy",
    color: "#A0C0E0",
  },
  tired: {
    pair: "/seeds/tired_pair_trans.png",
    packet: "/seeds/tired_packet_trans.png",
    seeds: "/seeds/tired_seeds_trans.png",
    title: "Sleepy",
    color: "#98C868",
  },
};

type Props = {
  onPlant: (mood: MoodId, note?: string) => void;
  onRegisterOpen?: (openFn: () => void) => void;
};

export function SeedDrawer({ onPlant, onRegisterOpen }: Props) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<MoodId | null>(null);
  const [note, setNote] = useState("");
  const overlayRef = useRef<HTMLDivElement>(null);
  const active = MOODS.find((m) => m.id === selected) ?? null;

  useEffect(() => {
    onRegisterOpen?.(() => setOpen(true));
  }, [onRegisterOpen]);

  useEffect(() => {
    if (!open) {
      setSelected(null);
      setNote("");
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => {
      if (e.target === overlayRef.current) setOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [open]);

  return (
    <>
      {/* FAB Trigger Button */}
      <button
        type="button"
        id="seed-drawer-trigger"
        onClick={() => setOpen(true)}
        aria-label="Open seed pouch"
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

      {/* Glassmorphism Overlay */}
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
          background: "rgba(30, 25, 20, 0.45)",
          backdropFilter: open ? "blur(12px)" : "blur(0px)",
          WebkitBackdropFilter: open ? "blur(12px)" : "blur(0px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease, backdrop-filter 0.3s ease",
        }}
      >
        {/* Modal Window — Matching original background color `#EAE6E1` */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Choose a seed"
          style={{
            background: "#EAE6E1",
            borderRadius: "2rem",
            border: "3px solid #D6D0C8",
            boxShadow: "0 24px 60px rgba(0,0,0,0.25)",
            padding: "24px 20px 24px",
            width: "100%",
            maxWidth: 680,
            maxHeight: "92dvh",
            overflowY: "auto",
            transform: open ? "scale(1) translateY(0)" : "scale(0.92) translateY(24px)",
            transition: "transform 0.35s cubic-bezier(0.175,0.885,0.32,1.275)",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
              paddingLeft: 4,
              paddingRight: 4,
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  fontSize: "0.6rem",
                  color: "#7A7266",
                  margin: "0 0 2px 0",
                }}
              >
                seed pouch
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.65rem",
                  margin: 0,
                  lineHeight: 1.1,
                  color: "#3A352F",
                }}
              >
                Pick a seed 🌱
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                border: "2px solid #C8C2B8",
                background: "#FFF",
                cursor: "pointer",
                display: "grid",
                placeItems: "center",
                fontSize: "0.9rem",
                color: "#5A5248",
                fontWeight: 700,
                flexShrink: 0,
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
              }}
            >
              ✕
            </button>
          </div>

          {/* Seed grid — 3 columns x 2 rows exact layout as in photo */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "14px 10px",
              justifyItems: "center",
              alignItems: "center",
              padding: "4px 0",
            }}
          >
            {MOODS.map((m) => {
              const imgInfo = SEED_IMAGES[m.id];
              const isSelected = selected === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  id={`seed-option-${m.id}`}
                  onClick={() => setSelected(isSelected ? null : m.id)}
                  aria-pressed={isSelected}
                  style={{
                    padding: 4,
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    outline: "none",
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    transform: isSelected ? "translateY(-6px) scale(1.05)" : "none",
                    filter: isSelected
                      ? `drop-shadow(0 10px 20px ${imgInfo.color}88)`
                      : "drop-shadow(0 4px 10px rgba(0,0,0,0.12))",
                    transition: "transform 0.25s cubic-bezier(0.2,1.4,0.4,1), filter 0.25s ease",
                    position: "relative",
                  }}
                >
                  <img
                    src={imgInfo.pair}
                    alt={`${m.flower} packet and seeds`}
                    style={{
                      width: "100%",
                      height: "auto",
                      maxHeight: 190,
                      objectFit: "contain",
                      display: "block",
                      borderRadius: isSelected ? "1.2rem" : "0",
                      outline: isSelected ? `3px solid ${imgInfo.color}` : "none",
                      outlineOffset: "4px",
                      transition: "outline 0.2s ease",
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Note + plant action drawer */}
          <div
            style={{
              overflow: "hidden",
              maxHeight: active ? 220 : 0,
              opacity: active ? 1 : 0,
              transition: "max-height 0.38s cubic-bezier(0.2,1.2,0.4,1), opacity 0.28s ease",
            }}
          >
            <div
              style={{
                marginTop: 18,
                borderRadius: "1.25rem",
                border: "2px solid #D6D0C8",
                background: "rgba(255, 255, 255, 0.85)",
                padding: 16,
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
                  color: "#6A6256",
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
                  border: "2px solid #C8C2B8",
                  background: "#FFF",
                  padding: "10px 14px",
                  fontSize: "0.95rem",
                  outline: "none",
                  fontFamily: "var(--font-sans)",
                  color: "#3A352F",
                  boxSizing: "border-box",
                }}
              />
              <button
                type="button"
                id="seed-drawer-plant-btn"
                onClick={() => {
                  if (!active) return;
                  onPlant(active.id, note.trim() || undefined);
                  setOpen(false);
                }}
                style={{
                  marginTop: 12,
                  width: "100%",
                  borderRadius: 999,
                  border: "2.5px solid #2B2620",
                  background: active ? SEED_IMAGES[active.id].color : "var(--primary)",
                  color: active ? "#2A1808" : "var(--primary-foreground)",
                  padding: "12px 16px",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.15rem",
                  cursor: "pointer",
                  boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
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
