import { useEffect, useRef, useState } from "react";
import { MOODS, type MoodId } from "@/lib/moods";

// ── Per-mood packet config ─────────────────────────────────────────────
const P: Record<MoodId, {
  bg: string; deep: string; panel: string; text: string;
  badge: string; title: string; topIcon: string;
  decorLeft?: string; decorRight?: string;
}> = {
  joy: {
    bg: "#F0B828",   deep: "#C87800", panel: "#FFFBE6", text: "#5C3800",
    badge: "happy",  title: "Sunbud",   topIcon: "●",
    decorLeft: "☀",
  },
  calm: {
    bg: "#C0AEE0",   deep: "#7858B8", panel: "#F5F0FF", text: "#3A2878",
    badge: "calm",   title: "Hushbell", topIcon: "🔔",
    decorLeft: "✦",  decorRight: "☁",
  },
  love: {
    bg: "#EEA0B8",   deep: "#C05878", panel: "#FFF0F5", text: "#882050",
    badge: "♥ loved", title: "Loved",  topIcon: "🌷",
  },
  spark: {
    bg: "#F0A050",   deep: "#C06020", panel: "#FFF5E8", text: "#883018",
    badge: "+ excited", title: "Fizzy", topIcon: "✿",
    decorLeft: "✦",  decorRight: "✦",
  },
  gloom: {
    bg: "#A0C0E0",   deep: "#4080C0", panel: "#EEF6FF", text: "#204080",
    badge: "sad",    title: "Rainy",   topIcon: "☁",
  },
  tired: {
    bg: "#98C868",   deep: "#489838", panel: "#F0FBEA", text: "#285820",
    badge: "+ sleepy", title: "Sleepy", topIcon: "🌙",
    decorLeft: "+",  decorRight: "z Z",
  },
};

// ── Grass helper (reused in all illustrations) ─────────────────────────
function Grass({ y = 72, cx = 40 }: { y?: number; cx?: number }) {
  return (
    <>
      <ellipse cx={cx} cy={y + 2} rx={22} ry={4} fill="#8CC858" opacity={0.35} />
      {[-12, -6, 0, 6, 12].map((dx, i) => (
        <path key={i}
          d={`M${cx + dx} ${y} Q${cx + dx - 1} ${y - 5} ${cx + dx} ${y - 8} Q${cx + dx + 1} ${y - 5} ${cx + dx + 2} ${y}`}
          fill="#6AAA40" />
      ))}
    </>
  );
}

// ── SVG Illustrations ──────────────────────────────────────────────────

function SunbudArt() {
  return (
    <svg viewBox="0 0 80 74" width="100%" style={{ display: "block" }}>
      {/* Sun rays in top-left */}
      <text x="6" y="20" fontSize="12" fill="#F0C030">☀</text>
      {/* Petals */}
      {[0,45,90,135,180,225,270,315].map((a) => (
        <ellipse key={a} cx="42" cy="40" rx="6" ry="14"
          fill="#FFE040" stroke="#D4A800" strokeWidth="1.2"
          transform={`rotate(${a} 42 40) translate(0 -22)`} />
      ))}
      {/* Center */}
      <circle cx="42" cy="40" r="14" fill="#6B3A1A" stroke="#4A2810" strokeWidth="1.5" />
      <circle cx="39" cy="38" r="2" fill="#2A1808" />
      <circle cx="45" cy="38" r="2" fill="#2A1808" />
      <ellipse cx="35" cy="42" rx="3.2" ry="2.3" fill="#FF8888" opacity="0.55" />
      <ellipse cx="49" cy="42" rx="3.2" ry="2.3" fill="#FF8888" opacity="0.55" />
      <path d="M37 45 Q42 50 47 45" stroke="#2A1808" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Stem + leaves */}
      <line x1="42" y1="54" x2="42" y2="70" stroke="#4A8030" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="33" cy="63" rx="9" ry="4" fill="#5A9040" transform="rotate(-35 33 63)" />
      <ellipse cx="51" cy="65" rx="9" ry="4" fill="#5A9040" transform="rotate(35 51 65)" />
      <Grass y={70} cx={42} />
    </svg>
  );
}

function HushbellArt() {
  // Each bell = ellipse dome + curved flare at bottom
  function Bell({ cx, cy, rx, ry, fill, stroke }: { cx:number;cy:number;rx:number;ry:number;fill:string;stroke:string }) {
    return (
      <>
        {/* Dome body */}
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={fill} stroke={stroke} strokeWidth="1.5" />
        {/* Flared opening at bottom */}
        <path d={`M${cx-rx} ${cy+ry*0.55} Q${cx-rx-2} ${cy+ry+3} ${cx} ${cy+ry+5} Q${cx+rx+2} ${cy+ry+3} ${cx+rx} ${cy+ry*0.55}`}
          fill={fill} stroke={stroke} strokeWidth="1" />
        {/* Stamen dot at top */}
        <circle cx={cx} cy={cy-ry+3} r="2.5" fill={stroke} />
        {/* Sleepy eyes */}
        <path d={`M${cx-4} ${cy-1} Q${cx-2.5} ${cy+1} ${cx-1} ${cy-1}`} stroke="#4A3888" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <path d={`M${cx+1} ${cy-1} Q${cx+2.5} ${cy+1} ${cx+4} ${cy-1}`} stroke="#4A3888" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        {/* Cheeks */}
        <ellipse cx={cx-5.5} cy={cy+2} rx="2.5" ry="1.8" fill="#FFB0B0" opacity="0.6" />
        <ellipse cx={cx+5.5} cy={cy+2} rx="2.5" ry="1.8" fill="#FFB0B0" opacity="0.6" />
      </>
    );
  }
  return (
    <svg viewBox="0 0 80 74" width="100%" style={{ display: "block" }}>
      {/* Main arching stem */}
      <path d="M 40 68 L 40 36 Q 40 26 48 22" stroke="#4A8030" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 40 38 Q 40 28 30 24" stroke="#4A8030" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Stem to right bell */}
      <line x1="48" y1="22" x2="55" y2="26" stroke="#4A8030" strokeWidth="1.8" strokeLinecap="round" />
      {/* Stem to left bell */}
      <line x1="30" y1="24" x2="24" y2="28" stroke="#4A8030" strokeWidth="1.8" strokeLinecap="round" />
      {/* Right bell (larger) */}
      <Bell cx={55} cy={38} rx={10} ry={13} fill="#9080D0" stroke="#6050A0" />
      {/* Left bell (smaller) */}
      <Bell cx={24} cy={40} rx={8} ry={11} fill="#A090D8" stroke="#6050A0" />
      {/* Sparkles */}
      <text x="8"  y="36" fontSize="9"  fill="#D0B020">✦</text>
      <text x="65" y="32" fontSize="8"  fill="#9080D0">✦</text>
      <text x="12" y="50" fontSize="7"  fill="#B0A0E0">✦</text>
      {/* Leaves */}
      <ellipse cx="40" cy="56" rx="7" ry="3" fill="#5A9040" transform="rotate(-15 40 56)" />
      <Grass y={70} cx={40} />
    </svg>
  );
}

function TulipHeartArt() {
  return (
    <svg viewBox="0 0 80 74" width="100%" style={{ display: "block" }}>
      {/* Floating hearts */}
      <text x="8"  y="28" fontSize="11" fill="#E87898">♥</text>
      <text x="63" y="24" fontSize="10" fill="#E87898">♥</text>
      <text x="11" y="48" fontSize="9"  fill="#F0AABC">♥</text>
      <text x="62" y="46" fontSize="9"  fill="#F0AABC">♥</text>
      {/* Left petal */}
      <path d="M35 52 Q22 38 30 24 Q38 18 40 34Z" fill="#E87898" stroke="#C05878" strokeWidth="1.5" />
      {/* Right petal */}
      <path d="M45 52 Q58 38 50 24 Q42 18 40 34Z" fill="#E87898" stroke="#C05878" strokeWidth="1.5" />
      {/* Center tip */}
      <path d="M39 34 Q39 18 40 13 Q41 18 41 34Z" fill="#F0A0B8" stroke="#C05878" strokeWidth="1.2" />
      {/* Body */}
      <path d="M32 53 Q30 40 40 36 Q50 40 48 53 Q44 62 40 62 Q36 62 32 53Z" fill="#E87898" stroke="#C05878" strokeWidth="1.5" />
      {/* Peaceful closed eyes */}
      <path d="M36 49 Q38 51.5 40 49" stroke="#8A3050" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M40 49 Q42 51.5 44 49" stroke="#8A3050" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <ellipse cx="34.5" cy="53" rx="3" ry="2.2" fill="#FFB0B0" opacity="0.6" />
      <ellipse cx="45.5" cy="53" rx="3" ry="2.2" fill="#FFB0B0" opacity="0.6" />
      {/* Stem + leaves */}
      <line x1="40" y1="62" x2="40" y2="70" stroke="#4A8030" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="32" cy="68" rx="8" ry="3.5" fill="#5A9040" transform="rotate(-30 32 68)" />
      <ellipse cx="48" cy="68" rx="8" ry="3.5" fill="#5A9040" transform="rotate(30 48 68)" />
      <Grass y={70} cx={40} />
    </svg>
  );
}

function ZingDaisyArt() {
  return (
    <svg viewBox="0 0 80 74" width="100%" style={{ display: "block" }}>
      {/* Lightning bolts */}
      <path d="M10 20 L15 30 L11 30 L16 42" stroke="#F5C040" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M64 22 L69 32 L65 32 L70 44" stroke="#F5C040" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* Daisy petals */}
      {[0,40,80,120,160,200,240,280,320].map((a) => (
        <ellipse key={a} cx="40" cy="40" rx="5.5" ry="14"
          fill="#FFFFFF" stroke="#D8D8C0" strokeWidth="1"
          transform={`rotate(${a} 40 40) translate(0 -20)`} />
      ))}
      {/* Center disc */}
      <circle cx="40" cy="40" r="13" fill="#F5C840" stroke="#C08A10" strokeWidth="1.5" />
      {/* Excited >< eyes */}
      <path d="M33 38 L36 40 L33 42" stroke="#8A5000" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M47 38 L44 40 L47 42" stroke="#8A5000" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M35 45 Q40 50 45 45" stroke="#8A5000" strokeWidth="1.5" fill="#FF9999" strokeLinecap="round" />
      <ellipse cx="33" cy="43" rx="3" ry="2" fill="#FFB0B0" opacity="0.6" />
      <ellipse cx="47" cy="43" rx="3" ry="2" fill="#FFB0B0" opacity="0.6" />
      {/* Stem */}
      <line x1="40" y1="53" x2="40" y2="70" stroke="#4A8030" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="31" cy="63" rx="8" ry="3.2" fill="#5A9040" transform="rotate(-30 31 63)" />
      <Grass y={70} cx={40} />
    </svg>
  );
}

function DewdropIrisArt() {
  // Single large sad bluebell (like in the reference image - "Rainy")
  return (
    <svg viewBox="0 0 80 74" width="100%" style={{ display: "block" }}>
      {/* Raindrops falling */}
      {[[16,14],[26,8],[58,10],[66,18],[12,34],[70,30]].map(([cx,cy],i) => (
        <ellipse key={i} cx={cx} cy={cy} rx="2.5" ry="4" fill="#88AADD" />
      ))}
      {/* Stem */}
      <line x1="40" y1="62" x2="40" y2="68" stroke="#4A8030" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M40 56 Q28 50 26 58 Q34 64 40 60Z" fill="#5A9040" />
      <path d="M40 60 Q52 52 54 60 Q46 66 40 62Z" fill="#5A9040" />
      {/* Large bell dome body */}
      <ellipse cx="40" cy="44" rx="16" ry="18" fill="#8898D8" stroke="#6070B8" strokeWidth="1.8" />
      {/* Flared bottom of bell */}
      <path d="M24 52 Q20 64 40 66 Q60 64 56 52" fill="#8898D8" stroke="#6070B8" strokeWidth="1.2" />
      {/* Stamen at top */}
      <circle cx="40" cy="26" r="3" fill="#6070B8" />
      {/* Sad down-turned eyes */}
      <path d="M34 42 Q36 40 38 42" stroke="#303888" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M42 42 Q44 40 46 42" stroke="#303888" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* Sad mouth (upside-down arc) */}
      <path d="M36 50 Q40 46 44 50" stroke="#303888" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      {/* Teardrops from eyes */}
      <path d="M35 42 Q34 46 32 50" stroke="#88AADD" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M45 42 Q46 46 48 50" stroke="#88AADD" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Cheeks */}
      <ellipse cx="33" cy="45" rx="3" ry="2.2" fill="#FFB0B0" opacity="0.5" />
      <ellipse cx="47" cy="45" rx="3" ry="2.2" fill="#FFB0B0" opacity="0.5" />
      {/* Water puddle at base */}
      <ellipse cx="40" cy="70" rx="22" ry="4" fill="#A8D0F0" opacity="0.5" />
      <Grass y={68} cx={40} />
    </svg>
  );
}

function MossPuffArt() {
  return (
    <svg viewBox="0 0 80 74" width="100%" style={{ display: "block" }}>
      {/* Zzz */}
      <text x="52" y="22" fontSize="11" fontWeight="800" fontStyle="italic" fill="#9CCA7C">Z</text>
      <text x="60" y="15" fontSize="9"  fontWeight="800" fontStyle="italic" fill="#9CCA7C">z</text>
      <text x="66" y="10" fontSize="7"  fontWeight="800" fontStyle="italic" fill="#9CCA7C">z</text>
      {/* Moon */}
      <path d="M12 20 Q10 12 16 8 Q8 10 7 18 Q6 26 12 28 Q8 24 12 20Z" fill="#E8D840" />
      {/* Stars */}
      <text x="22" y="14" fontSize="7" fill="#E8D840">✦</text>
      {/* Blanket/wrap */}
      <ellipse cx="40" cy="64" rx="26" ry="10" fill="#F5E8D0" stroke="#C8B090" strokeWidth="1.5" />
      <path d="M14 66 Q40 63 66 66" stroke="#D8CAAA" strokeWidth="2" fill="none" />
      <path d="M16 70 Q40 67 64 70" stroke="#D8CAAA" strokeWidth="1.5" fill="none" />
      {/* Fluffy puff body */}
      <circle cx="40" cy="46" r="20" fill="#7AC058" stroke="#5A9040" strokeWidth="1.5" />
      {/* Bumpy top texture */}
      <path d="M22 46 Q26 39 30 46 Q34 39 38 46 Q42 39 46 46 Q50 39 54 46 Q57 41 58 46"
        stroke="#5A9040" strokeWidth="1.5" fill="none" />
      {/* Sleepy eyes */}
      <path d="M33 44 Q35.5 47 38 44" stroke="#2A5820" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M42 44 Q44.5 47 47 44" stroke="#2A5820" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* Cheeks */}
      <ellipse cx="31" cy="49" rx="3.5" ry="2.5" fill="#FFB0B0" opacity="0.6" />
      <ellipse cx="49" cy="49" rx="3.5" ry="2.5" fill="#FFB0B0" opacity="0.6" />
      <Grass y={70} cx={40} />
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
      borderRadius: "1.4rem",
      overflow: "hidden",
      background: c.bg,
      border: `2.5px solid ${c.deep}`,
      boxShadow: isSelected
        ? `0 0 0 3px ${c.bg}, 0 0 0 5.5px ${c.deep}, 0 12px 32px -6px ${c.deep}88`
        : "0 4px 14px rgba(0,0,0,0.18)",
      transition: "box-shadow 0.22s ease",
      display: "flex",
      flexDirection: "column",
    }}>

      {/* ─ Top band: hang hole + icon ─ */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "7px 8px 5px", position: "relative", flexShrink: 0,
      }}>
        <div style={{
          width: 12, height: 12, borderRadius: "50%",
          border: "2px solid rgba(0,0,0,0.25)",
          background: "rgba(255,255,255,0.45)",
        }} />
        <span style={{
          position: "absolute", right: 7, top: 4,
          fontSize: "0.75rem", lineHeight: 1,
          filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.2))",
        }}>
          {c.topIcon}
        </span>
      </div>

      {/* ─ Lighter interior: text + illustration ─ */}
      <div style={{
        margin: "0 5px",
        borderRadius: "0.9rem",
        background: c.panel,
        padding: "5px 7px 5px",
        flex: 1,
        display: "flex",
        flexDirection: "column",
      }}>
        {/* Title */}
        <p style={{
          fontFamily: "var(--font-display)", fontSize: "0.9rem",
          fontWeight: 700, color: c.text, margin: 0, lineHeight: 1.1,
        }}>
          {c.title}
        </p>
        {/* Description */}
        <p style={{
          fontFamily: "var(--font-sans)", fontSize: "0.5rem",
          fontStyle: "italic", color: c.text + "99",
          margin: "2px 0 3px", lineHeight: 1.3,
        }}>
          {mood.note}
        </p>
        {/* Badge row with optional decorations */}
        <div style={{ display: "flex", alignItems: "center", gap: "3px", flexWrap: "wrap" as const, marginBottom: 3 }}>
          {c.decorLeft && (
            <span style={{ fontSize: "0.55rem", color: c.deep, lineHeight: 1 }}>{c.decorLeft}</span>
          )}
          <span style={{
            display: "inline-flex", alignItems: "center",
            background: c.bg, border: `1.5px solid ${c.deep}`,
            borderRadius: 99, padding: "1px 8px",
            fontSize: "0.48rem", fontWeight: 700,
            color: c.text, fontFamily: "var(--font-sans)",
            lineHeight: 1.6,
          }}>
            {c.badge}
          </span>
          {c.decorRight && (
            <span style={{ fontSize: "0.55rem", color: c.deep, lineHeight: 1 }}>{c.decorRight}</span>
          )}
        </div>

        {/* Illustration */}
        <div style={{ flex: 1, minHeight: 0 }}>
          {ART[moodId]}
        </div>
      </div>

      {/* ─ Bottom colored label ─ */}
      <div style={{ padding: "5px 6px 7px", textAlign: "center", flexShrink: 0 }}>
        <span style={{
          display: "inline-block",
          background: c.deep, borderRadius: 99,
          padding: "3px 10px",
          fontFamily: "var(--font-sans)", fontWeight: 800,
          textTransform: "uppercase" as const,
          letterSpacing: "0.1em", fontSize: "0.5rem", color: "#fff",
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

// ── Main SeedDrawer ────────────────────────────────────────────────────
export function SeedDrawer({ onPlant, onRegisterOpen }: Props) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<MoodId | null>(null);
  const [note, setNote] = useState("");
  const overlayRef = useRef<HTMLDivElement>(null);
  const active = MOODS.find((m) => m.id === selected) ?? null;

  useEffect(() => { onRegisterOpen?.(() => setOpen(true)); }, [onRegisterOpen]);
  useEffect(() => { if (!open) { setSelected(null); setNote(""); } }, [open]);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => { if (e.target === overlayRef.current) setOpen(false); };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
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
      {/* ── FAB ── */}
      <button
        type="button" id="seed-drawer-trigger"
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

      {/* ── Glassmorphism overlay ── */}
      <div
        ref={overlayRef}
        aria-hidden={!open}
        style={{
          position: "fixed", inset: 0, zIndex: 60,
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "20px 16px",
          background: "oklch(0.12 0.04 140 / 0.5)",
          backdropFilter: open ? "blur(14px) saturate(1.4)" : "blur(0px)",
          WebkitBackdropFilter: open ? "blur(14px) saturate(1.4)" : "blur(0px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease, backdrop-filter 0.3s ease",
        }}
      >
        {/* ── Popup ── */}
        <div
          role="dialog" aria-modal="true" aria-label="Choose a seed to plant"
          style={{
            background: "oklch(0.99 0.015 90 / 0.92)",
            backdropFilter: "blur(30px)", WebkitBackdropFilter: "blur(30px)",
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
              }}>seed pouch</p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.55rem", margin: 0, lineHeight: 1.1 }}>
                Pick a seed 🌱
              </h2>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close"
              style={{
                width: 34, height: 34, borderRadius: "50%",
                border: "2px solid var(--border)",
                background: "oklch(0.97 0.01 100 / 0.7)",
                cursor: "pointer", display: "grid", placeItems: "center",
                fontSize: "0.85rem", color: "var(--muted-foreground)",
                fontWeight: 700, flexShrink: 0,
              }}>✕</button>
          </div>

          {/* ── Seed packet grid ── */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
            {MOODS.map((m, i) => {
              const isOn = selected === m.id;
              const rot = i % 2 === 0 ? -2 : 2;
              return (
                <button key={m.id} type="button" id={`seed-option-${m.id}`}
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

          {/* ── Note + plant button ── */}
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
                id="seed-drawer-note" value={note} maxLength={80}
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
              <button type="button" id="seed-drawer-plant-btn"
                onClick={handlePlant} className="wiggle-hover"
                style={{
                  marginTop: 12, width: "100%", borderRadius: 999,
                  border: "2.5px solid var(--foreground)",
                  background: active ? P[active.id].bg : "var(--primary)",
                  color: active ? P[active.id].text : "var(--primary-foreground)",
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
