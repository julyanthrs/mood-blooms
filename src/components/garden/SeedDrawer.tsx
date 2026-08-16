import { useEffect, useRef, useState } from "react";
import { MOODS, type MoodId } from "@/lib/moods";

// ── Per-mood packet config ─────────────────────────────────────────────
const P: Record<MoodId, {
  bg: string; deep: string; textColor: string; panel: string;
  badge: string; badgeIcon?: string; title: string; topIcon: string;
}> = {
  joy:   { bg:"#F5C940", deep:"#B88A10", textColor:"#7A5800", panel:"#FFFAE8", badge:"happy",              title:"Sunbud",   topIcon:"🌻" },
  calm:  { bg:"#C8BAEC", deep:"#7860C0", textColor:"#4A3888", panel:"#F5F0FF", badge:"calm",               title:"Hushbell", topIcon:"🔔" },
  love:  { bg:"#F0AABC", deep:"#C05878", textColor:"#8A3050", panel:"#FFF0F4", badge:"loved",  badgeIcon:"♥", title:"Loved",    topIcon:"🌷" },
  spark: { bg:"#F5A85C", deep:"#C07030", textColor:"#8A4818", panel:"#FFF4E8", badge:"excited",badgeIcon:"+", title:"Fizzy",    topIcon:"🌼" },
  gloom: { bg:"#A8CCEC", deep:"#4080C0", textColor:"#204880", panel:"#EEF6FF", badge:"sad",                title:"Rainy",    topIcon:"☁️" },
  tired: { bg:"#9CCA7C", deep:"#48883C", textColor:"#285820", panel:"#F0FCE8", badge:"sleepy", badgeIcon:"+", title:"Sleepy",   topIcon:"🌙" },
};

// ── SVG Flower Illustrations ───────────────────────────────────────────

function SunbudArt() {
  return (
    <svg viewBox="0 0 80 78" width="100%" style={{ display: "block" }}>
      {[0,45,90,135,180,225,270,315].map((a) => (
        <ellipse key={a} cx="40" cy="40" rx="6.5" ry="15"
          fill="#FFE040" stroke="#D4A800" strokeWidth="1.2"
          transform={`rotate(${a} 40 40) translate(0 -23)`} />
      ))}
      <circle cx="40" cy="40" r="15" fill="#6B3A1A" stroke="#4A2810" strokeWidth="1.5" />
      <circle cx="37" cy="38" r="1.8" fill="#2A1808" />
      <circle cx="43" cy="38" r="1.8" fill="#2A1808" />
      <ellipse cx="33" cy="42" rx="3" ry="2.2" fill="#FF8888" opacity="0.55" />
      <ellipse cx="47" cy="42" rx="3" ry="2.2" fill="#FF8888" opacity="0.55" />
      <path d="M35 44 Q40 49 45 44" stroke="#2A1808" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <line x1="40" y1="55" x2="40" y2="76" stroke="#4A8030" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="31" cy="68" rx="8" ry="3.5" fill="#5A9040" transform="rotate(-35 31 68)" />
      <ellipse cx="49" cy="71" rx="8" ry="3.5" fill="#5A9040" transform="rotate(35 49 71)" />
    </svg>
  );
}

function HushbellArt() {
  return (
    <svg viewBox="0 0 80 78" width="100%" style={{ display: "block" }}>
      <path d="M38 12 Q50 28 42 44 Q50 56 44 68" stroke="#4A8030" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Left bell */}
      <path d="M18 60 Q16 44 28 40 Q38 44 36 60 Q32 66 27 66 Q22 66 18 60Z" fill="#9080D0" stroke="#6050A0" strokeWidth="1.5" />
      {/* Right bell */}
      <path d="M36 54 Q34 38 46 34 Q58 38 56 54 Q52 62 46 62 Q40 62 36 54Z" fill="#9080D0" stroke="#6050A0" strokeWidth="1.5" />
      {/* Left bell eyes */}
      <path d="M24 53 Q25.5 55 27 53" stroke="#4A3888" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <path d="M29 53 Q30.5 55 32 53" stroke="#4A3888" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <ellipse cx="23" cy="57" rx="2.2" ry="1.6" fill="#FFB0B0" opacity="0.55" />
      <ellipse cx="32" cy="57" rx="2.2" ry="1.6" fill="#FFB0B0" opacity="0.55" />
      {/* Right bell eyes */}
      <path d="M42 47 Q43.5 49 45 47" stroke="#4A3888" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <path d="M47 47 Q48.5 49 50 47" stroke="#4A3888" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <ellipse cx="41" cy="51" rx="2.2" ry="1.6" fill="#FFB0B0" opacity="0.55" />
      <ellipse cx="51" cy="51" rx="2.2" ry="1.6" fill="#FFB0B0" opacity="0.55" />
      {/* Sparkles */}
      <text x="10" y="32" fontSize="10" fill="#D0B020">✦</text>
      <text x="58" y="30" fontSize="8" fill="#9080D0">✦</text>
      <text x="14" y="46" fontSize="7" fill="#B0A0E0">✦</text>
      <text x="62" y="44" fontSize="6" fill="#D0B020">✦</text>
      <ellipse cx="46" cy="74" rx="7" ry="3" fill="#5A9040" transform="rotate(-20 46 74)" />
    </svg>
  );
}

function TulipHeartArt() {
  return (
    <svg viewBox="0 0 80 78" width="100%" style={{ display: "block" }}>
      <path d="M32 52 Q20 38 28 26 Q36 20 39 34Z" fill="#E87898" stroke="#C05878" strokeWidth="1.5" />
      <path d="M48 52 Q60 38 52 26 Q44 20 41 34Z" fill="#E87898" stroke="#C05878" strokeWidth="1.5" />
      <path d="M39 34 Q39 20 40 15 Q41 20 41 34Z" fill="#F0A0B8" stroke="#C05878" strokeWidth="1.2" />
      <path d="M30 54 Q28 42 40 38 Q52 42 50 54 Q46 62 40 62 Q34 62 30 54Z" fill="#E87898" stroke="#C05878" strokeWidth="1.5" />
      <path d="M35 50 Q37 52 39 50" stroke="#8A3050" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M41 50 Q43 52 45 50" stroke="#8A3050" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <ellipse cx="33.5" cy="54" rx="3" ry="2.2" fill="#FFB0B0" opacity="0.6" />
      <ellipse cx="46.5" cy="54" rx="3" ry="2.2" fill="#FFB0B0" opacity="0.6" />
      <line x1="40" y1="62" x2="40" y2="75" stroke="#4A8030" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="31" cy="71" rx="8" ry="3.5" fill="#5A9040" transform="rotate(-30 31 71)" />
      <ellipse cx="49" cy="71" rx="8" ry="3.5" fill="#5A9040" transform="rotate(30 49 71)" />
      <text x="12" y="36" fontSize="11" fill="#E87898">♥</text>
      <text x="60" y="32" fontSize="10" fill="#E87898">♥</text>
      <text x="16" y="53" fontSize="9" fill="#F0AABC">♥</text>
      <text x="56" y="53" fontSize="9" fill="#F0AABC">♥</text>
    </svg>
  );
}

function ZingDaisyArt() {
  return (
    <svg viewBox="0 0 80 78" width="100%" style={{ display: "block" }}>
      {[0,45,90,135,180,225,270,315].map((a) => (
        <ellipse key={a} cx="40" cy="40" rx="5.5" ry="14"
          fill="#FFFFFF" stroke="#D8D8C0" strokeWidth="1"
          transform={`rotate(${a} 40 40) translate(0 -21)`} />
      ))}
      <circle cx="40" cy="40" r="13" fill="#F5C840" stroke="#C08A10" strokeWidth="1.5" />
      {/* Excited >< eyes */}
      <path d="M34 38 L37 40 L34 42" stroke="#8A5000" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M46 38 L43 40 L46 42" stroke="#8A5000" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 44 Q40 49 44 44" stroke="#8A5000" strokeWidth="1.5" fill="#FF9999" strokeLinecap="round" />
      <ellipse cx="33" cy="43" rx="2.8" ry="2" fill="#FFB0B0" opacity="0.6" />
      <ellipse cx="47" cy="43" rx="2.8" ry="2" fill="#FFB0B0" opacity="0.6" />
      {/* Lightning bolts */}
      <path d="M12 26 L16 34 L13 34 L17 44" stroke="#F5C040" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M63 26 L67 34 L64 34 L68 44" stroke="#F5C040" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="40" y1="53" x2="40" y2="75" stroke="#4A8030" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="31" cy="66" rx="8" ry="3.2" fill="#5A9040" transform="rotate(-30 31 66)" />
    </svg>
  );
}

function DewdropIrisArt() {
  return (
    <svg viewBox="0 0 80 78" width="100%" style={{ display: "block" }}>
      {/* Side petals drooping */}
      <path d="M40 42 Q22 38 18 52 Q20 62 32 58 Q37 52 40 48Z" fill="#8898D8" stroke="#6070B8" strokeWidth="1.5" />
      <path d="M40 42 Q58 38 62 52 Q60 62 48 58 Q43 52 40 48Z" fill="#8898D8" stroke="#6070B8" strokeWidth="1.5" />
      {/* Top petal */}
      <path d="M36 42 Q36 24 40 18 Q44 24 44 42Z" fill="#A0A8E8" stroke="#6070B8" strokeWidth="1.5" />
      {/* Face */}
      <circle cx="40" cy="44" r="10" fill="#A8B0E8" stroke="#6070B8" strokeWidth="1.5" />
      {/* Sad downturned eyes */}
      <path d="M36 42 Q37.5 40 39 42" stroke="#303888" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M41 42 Q42.5 40 44 42" stroke="#303888" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Sad mouth */}
      <path d="M37 47 Q40 44 43 47" stroke="#303888" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      {/* Tear */}
      <ellipse cx="40" cy="52" rx="2" ry="3" fill="#88AADD" />
      <ellipse cx="35" cy="45" rx="2.5" ry="1.8" fill="#FFB0B0" opacity="0.5" />
      <ellipse cx="45" cy="45" rx="2.5" ry="1.8" fill="#FFB0B0" opacity="0.5" />
      <line x1="40" y1="54" x2="40" y2="73" stroke="#4A8030" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M40 64 Q26 56 24 64 Q32 70 40 66Z" fill="#5A9040" />
      <path d="M40 68 Q54 60 56 68 Q48 74 40 70Z" fill="#5A9040" />
      {/* Raindrops */}
      <ellipse cx="18" cy="34" rx="2.2" ry="3.5" fill="#88AADD" />
      <ellipse cx="26" cy="26" rx="1.8" ry="3" fill="#88AADD" />
      <ellipse cx="62" cy="28" rx="2.2" ry="3.5" fill="#88AADD" />
      <ellipse cx="54" cy="36" rx="1.8" ry="3" fill="#88AADD" />
      <ellipse cx="20" cy="48" rx="1.8" ry="2.8" fill="#88AADD" />
      <ellipse cx="60" cy="46" rx="1.8" ry="2.8" fill="#88AADD" />
    </svg>
  );
}

function MossPuffArt() {
  return (
    <svg viewBox="0 0 80 78" width="100%" style={{ display: "block" }}>
      {/* Blanket */}
      <ellipse cx="40" cy="66" rx="25" ry="12" fill="#F5E8D0" stroke="#C8B090" strokeWidth="1.5" />
      <path d="M16 68 Q40 65 64 68" stroke="#D8CAAA" strokeWidth="1.8" fill="none" />
      <path d="M18 72 Q40 69 62 72" stroke="#D8CAAA" strokeWidth="1.8" fill="none" />
      {/* Fluffy body */}
      <circle cx="40" cy="46" r="20" fill="#7AC058" stroke="#5A9040" strokeWidth="1.5" />
      {/* Bumpy top */}
      <path d="M22 46 Q26 39 30 46 Q34 39 38 46 Q42 39 46 46 Q50 39 54 46 Q58 41 58 46"
        stroke="#5A9040" strokeWidth="1.5" fill="none" />
      {/* Sleepy eyes */}
      <path d="M33 44 Q35.5 46.5 38 44" stroke="#2A5820" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M42 44 Q44.5 46.5 47 44" stroke="#2A5820" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="31" cy="49" rx="3.5" ry="2.5" fill="#FFB0B0" opacity="0.6" />
      <ellipse cx="49" cy="49" rx="3.5" ry="2.5" fill="#FFB0B0" opacity="0.6" />
      {/* Z z z */}
      <text x="54" y="30" fontSize="10" fontWeight="800" fontStyle="italic" fill="#9CCA7C">Z</text>
      <text x="61" y="22" fontSize="8"  fontWeight="800" fontStyle="italic" fill="#9CCA7C">z</text>
      <text x="66" y="16" fontSize="6"  fontWeight="800" fontStyle="italic" fill="#9CCA7C">z</text>
      {/* Moon */}
      <path d="M14 24 Q12 16 18 12 Q10 14 9 22 Q8 30 14 32 Q10 28 14 24Z" fill="#E8D840" />
    </svg>
  );
}

const ART: Record<MoodId, React.ReactNode> = {
  joy:   <SunbudArt />,
  calm:  <HushbellArt />,
  love:  <TulipHeartArt />,
  spark: <ZingDaisyArt />,
  gloom: <DewdropIrisArt />,
  tired: <MossPuffArt />,
};

// ── Seed Packet Card ───────────────────────────────────────────────────
function SeedPacket({ moodId, isSelected }: { moodId: MoodId; isSelected: boolean }) {
  const mood = MOODS.find((m) => m.id === moodId)!;
  const c = P[moodId];
  return (
    <div style={{
      borderRadius: "1.35rem",
      overflow: "hidden",
      background: c.bg,
      border: `2px solid ${c.deep}`,
      boxShadow: isSelected
        ? `0 0 0 3px ${c.bg}, 0 0 0 5.5px ${c.deep}, 0 12px 32px -6px ${c.deep}88`
        : "0 4px 14px rgba(0,0,0,0.16)",
      transition: "box-shadow 0.22s ease",
    }}>
      {/* Top strip: hang hole + top icon */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "7px 8px 5px", position: "relative",
      }}>
        <div style={{
          width: 11, height: 11, borderRadius: "50%",
          border: `2px solid ${c.deep}`,
          background: "rgba(255,255,255,0.4)",
        }} />
        <span style={{ position: "absolute", right: 7, top: 5, fontSize: "0.82rem", lineHeight: 1 }}>
          {c.topIcon}
        </span>
      </div>

      {/* Inner cream panel */}
      <div style={{
        margin: "0 5px 5px",
        borderRadius: "0.85rem",
        background: c.panel,
        border: `1.5px dashed ${c.deep}55`,
        padding: "5px 7px 4px",
      }}>
        {/* Title */}
        <p style={{
          fontFamily: "var(--font-display)", fontSize: "0.88rem",
          fontWeight: 700, color: c.textColor, margin: 0, lineHeight: 1.1,
        }}>
          {c.title}
        </p>
        {/* Description */}
        <p style={{
          fontFamily: "var(--font-sans)", fontSize: "0.5rem",
          fontStyle: "italic", color: c.textColor + "AA",
          margin: "2px 0 3px", lineHeight: 1.3,
        }}>
          {mood.note}
        </p>
        {/* Mood badge */}
        <span style={{
          display: "inline-flex", alignItems: "center", gap: 2,
          background: c.bg, border: `1.5px solid ${c.deep}`,
          borderRadius: 99, padding: "1px 7px",
          fontSize: "0.48rem", fontWeight: 700,
          color: c.textColor, fontFamily: "var(--font-sans)",
        }}>
          {c.badgeIcon && <span style={{ marginRight: 1 }}>{c.badgeIcon}</span>}
          {c.badge}
        </span>

        {/* Flower illustration */}
        <div style={{ marginTop: 4 }}>{ART[moodId]}</div>
      </div>

      {/* Bottom name label */}
      <div style={{ padding: "3px 6px 7px", textAlign: "center" }}>
        <span style={{
          display: "inline-block",
          background: c.deep, borderRadius: 99,
          padding: "3px 10px",
          fontFamily: "var(--font-sans)", fontWeight: 800,
          textTransform: "uppercase", letterSpacing: "0.1em",
          fontSize: "0.5rem", color: "#fff",
        }}>
          {mood.flower}
        </span>
      </div>
    </div>
  );
}

// ── Props ──────────────────────────────────────────────────────────────
type Props = {
  onPlant: (mood: MoodId, note?: string) => void;
  onRegisterOpen?: (openFn: () => void) => void;
};

// ── Main component ─────────────────────────────────────────────────────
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
    if (!open) { setSelected(null); setNote(""); }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (overlayRef.current && e.target === overlayRef.current) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") setOpen(false); }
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
          position: "fixed", bottom: 28, left: 20,
          width: 58, height: 58, borderRadius: "50%",
          background: "var(--bloom-joy)",
          border: "2.5px solid var(--foreground)",
          boxShadow: "var(--shadow-sticker)",
          cursor: "pointer", display: "grid", placeItems: "center",
          fontSize: "1.6rem", zIndex: 50,
          transition: "transform 0.25s cubic-bezier(0.2,1.4,0.4,1)",
        }}
      >
        🌱
      </button>

      {/* Overlay */}
      <div
        ref={overlayRef}
        aria-hidden={!open}
        style={{
          position: "fixed", inset: 0, zIndex: 60,
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "20px 16px",
          background: "oklch(0.12 0.04 140 / 0.50)",
          backdropFilter: open ? "blur(14px) saturate(1.4)" : "blur(0px)",
          WebkitBackdropFilter: open ? "blur(14px) saturate(1.4)" : "blur(0px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease, backdrop-filter 0.3s ease",
        }}
      >
        {/* Popup */}
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Choose a seed to plant"
          style={{
            background: "oklch(0.99 0.015 90 / 0.9)",
            backdropFilter: "blur(30px)",
            WebkitBackdropFilter: "blur(30px)",
            borderRadius: "2rem",
            border: "2px solid oklch(1 0 0 / 0.7)",
            boxShadow: "0 40px 80px -20px oklch(0.2 0.06 140 / 0.5), 0 0 0 1px oklch(1 0 0 / 0.4) inset",
            padding: "22px 18px 24px",
            width: "100%", maxWidth: 490,
            maxHeight: "92dvh", overflowY: "auto",
            transform: open ? "scale(1) translateY(0)" : "scale(0.9) translateY(28px)",
            transition: "transform 0.4s cubic-bezier(0.175,0.885,0.32,1.275)",
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
            <div>
              <p style={{
                fontFamily: "var(--font-sans)", fontWeight: 700,
                textTransform: "uppercase", letterSpacing: "0.14em",
                fontSize: "0.58rem", color: "var(--muted-foreground)", marginBottom: 3,
              }}>
                seed pouch
              </p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.55rem", margin: 0, lineHeight: 1.1 }}>
                Pick a seed 🌱
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              style={{
                width: 34, height: 34, borderRadius: "50%",
                border: "2px solid var(--border)",
                background: "oklch(0.97 0.01 100 / 0.7)",
                cursor: "pointer", display: "grid", placeItems: "center",
                fontSize: "0.85rem", color: "var(--muted-foreground)",
                fontWeight: 700, flexShrink: 0,
              }}
            >
              ✕
            </button>
          </div>

          {/* 3-column seed packet grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
            {MOODS.map((m, i) => {
              const isOn = selected === m.id;
              const rot = i % 2 === 0 ? -2 : 2;
              return (
                <button
                  key={m.id}
                  type="button"
                  id={`seed-option-${m.id}`}
                  onClick={() => setSelected(isOn ? null : m.id)}
                  aria-pressed={isOn}
                  style={{
                    padding: 0, border: "none", background: "transparent",
                    cursor: "pointer", outline: "none",
                    transform: isOn
                      ? "rotate(0deg) scale(1.08) translateY(-5px)"
                      : `rotate(${rot}deg) scale(1)`,
                    transition: "transform 0.28s cubic-bezier(0.2,1.4,0.4,1)",
                  }}
                >
                  <SeedPacket moodId={m.id} isSelected={isOn} />
                </button>
              );
            })}
          </div>

          {/* Note + plant button — slides in on selection */}
          <div style={{
            overflow: "hidden",
            maxHeight: active ? 220 : 0,
            opacity: active ? 1 : 0,
            transition: "max-height 0.38s cubic-bezier(0.2,1.2,0.4,1), opacity 0.28s ease",
          }}>
            <div style={{
              marginTop: 18, borderRadius: "1.25rem",
              border: "2px solid oklch(0.88 0.04 100)",
              background: "oklch(0.99 0.01 100 / 0.75)",
              padding: 14,
            }}>
              <label htmlFor="seed-drawer-note" style={{
                display: "block", fontFamily: "var(--font-sans)", fontWeight: 700,
                textTransform: "uppercase", letterSpacing: "0.14em",
                fontSize: "0.58rem", color: "var(--muted-foreground)", marginBottom: 8,
              }}>
                a little note on the seed tag (optional)
              </label>
              <input
                id="seed-drawer-note"
                value={note}
                maxLength={80}
                onChange={(e) => setNote(e.target.value)}
                placeholder="had coffee with mom…"
                style={{
                  width: "100%", borderRadius: "0.75rem",
                  border: "2px solid var(--input)",
                  background: "oklch(1 0 0 / 0.65)",
                  padding: "8px 12px", fontSize: "0.9rem",
                  outline: "none", fontFamily: "var(--font-sans)",
                  color: "var(--foreground)", boxSizing: "border-box",
                }}
              />
              <button
                type="button"
                id="seed-drawer-plant-btn"
                onClick={handlePlant}
                className="wiggle-hover"
                style={{
                  marginTop: 12, width: "100%", borderRadius: 999,
                  border: "2.5px solid var(--foreground)",
                  background: active ? P[active.id].bg : "var(--primary)",
                  color: active ? P[active.id].textColor : "var(--primary-foreground)",
                  padding: "12px 16px",
                  fontFamily: "var(--font-display)", fontSize: "1.1rem",
                  cursor: "pointer", boxShadow: "var(--shadow-sticker)", fontWeight: 700,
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
