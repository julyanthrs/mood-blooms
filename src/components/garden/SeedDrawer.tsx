import { useEffect, useRef, useState } from "react";
import { MOODS, type MoodId } from "@/lib/moods";

// ── Per-mood packet theme ──────────────────────────────────────────────────────
const P: Record<MoodId, {
  bg: string; deep: string; panel: string; text: string;
  badge: string; title: string; topIcon: React.ReactNode;
  decorLeft?: string; decorRight?: string;
}> = {
  joy: {
    bg: "#F0B828", deep: "#C07810", panel: "#FFFBE8", text: "#5C3800",
    badge: "happy",    title: "Sunbud",   topIcon: <span style={{fontSize:"0.7rem"}}>●</span>,
    decorLeft: "☀",
  },
  calm: {
    bg: "#C0AEE0", deep: "#7858B8", panel: "#F5F0FF", text: "#3A2878",
    badge: "calm",     title: "Hushbell", topIcon: <span style={{fontSize:"0.65rem"}}>🔔</span>,
    decorLeft: "+",  decorRight: "☁",
  },
  love: {
    bg: "#EEA0B8", deep: "#C05878", panel: "#FFF0F5", text: "#882050",
    badge: "♥ loved",  title: "Loved",    topIcon: <span style={{fontSize:"0.65rem"}}>🌷</span>,
  },
  spark: {
    bg: "#F0A050", deep: "#C06020", panel: "#FFF5E8", text: "#883018",
    badge: "+ excited", title: "Fizzy",  topIcon: <span style={{fontSize:"0.7rem"}}>✿</span>,
    decorLeft: "✦",  decorRight: "✦",
  },
  gloom: {
    bg: "#A0C0E0", deep: "#4080C0", panel: "#EEF6FF", text: "#204080",
    badge: "sad",      title: "Rainy",    topIcon: <span style={{fontSize:"0.7rem"}}>☁</span>,
  },
  tired: {
    bg: "#98C868", deep: "#489838", panel: "#F0FBEA", text: "#285820",
    badge: "+ sleepy",  title: "Sleepy",  topIcon: <span style={{fontSize:"0.65rem"}}>🌙</span>,
    decorLeft: "+",  decorRight: "z Z",
  },
};

// ── Grass helper ───────────────────────────────────────────────────────────────
function Grass({ y = 72, cx = 40 }: { y?: number; cx?: number }) {
  return (
    <>
      <ellipse cx={cx} cy={y + 3} rx={20} ry={4} fill="#88CC58" opacity={0.3} />
      {[-10,-5,0,5,10].map((dx, i) => (
        <path key={i}
          d={`M${cx+dx} ${y} Q${cx+dx-1.5} ${y-6} ${cx+dx} ${y-9} Q${cx+dx+1.5} ${y-6} ${cx+dx+2} ${y}`}
          fill="#5AA838" />
      ))}
    </>
  );
}

// ── 1. SUNBUD — happy sunflower ────────────────────────────────────────────────
function SunbudArt() {
  const petals = Array.from({length: 12}, (_, i) => i * 30);
  return (
    <svg viewBox="0 0 80 72" width="100%" style={{display:"block"}}>
      {/* Sun decoration */}
      <text x="5" y="22" fontSize="11" fill="#F0C020">☀</text>
      {/* Petals */}
      {petals.map(a => (
        <ellipse key={a} cx={40} cy={40} rx={5} ry={13}
          fill="#FFE040" stroke="#D4A800" strokeWidth="1"
          transform={`rotate(${a} 40 40) translate(0 -21)`}/>
      ))}
      {/* Dark center */}
      <circle cx={40} cy={40} r={13} fill="#6B3A1A" stroke="#4A2810" strokeWidth="1.5"/>
      {/* Eyes */}
      <circle cx={36.5} cy={38} r={2.2} fill="#2A1808"/>
      <circle cx={43.5} cy={38} r={2.2} fill="#2A1808"/>
      <circle cx={37.5} cy={37.2} r={0.9} fill="#fff"/>
      <circle cx={44.5} cy={37.2} r={0.9} fill="#fff"/>
      {/* Cheeks */}
      <ellipse cx={33} cy={42} rx={3.2} ry={2.2} fill="#FF9090" opacity={0.6}/>
      <ellipse cx={47} cy={42} rx={3.2} ry={2.2} fill="#FF9090" opacity={0.6}/>
      {/* Smile */}
      <path d="M36 44 Q40 49 44 44" stroke="#2A1808" strokeWidth={1.5} fill="none" strokeLinecap="round"/>
      {/* Stem */}
      <line x1={40} y1={53} x2={40} y2={68} stroke="#4A8030" strokeWidth={3} strokeLinecap="round"/>
      {/* Leaves */}
      <path d="M40 62 C32 58 28 64 30 68 C34 66 38 64 40 62Z" fill="#5A9040"/>
      <path d="M40 58 C48 54 52 60 50 64 C46 62 42 60 40 58Z" fill="#5A9040"/>
      <Grass y={68} cx={40}/>
    </svg>
  );
}

// ── 2. HUSHBELL — two hanging bluebells on one tall stem ────────────────────────
function HushbellArt() {
  // Bell: dome at top (attachment), widens in body, opens at bottom
  function Bell({ cx, yTop, w, h, fill, stroke: sk }:
    {cx:number;yTop:number;w:number;h:number;fill:string;stroke:string}) {
    const hw = w / 2;
    const fw = hw + 3; // flare wider
    return (
      <g>
        {/* Stamen dot at very top */}
        <circle cx={cx} cy={yTop} r={2.5} fill={sk}/>
        {/* Bell body: narrow at top attachment, dome widens, slight bottom opening */}
        <path d={`
          M ${cx} ${yTop+2}
          C ${cx-2} ${yTop+2} ${cx-hw} ${yTop+h*0.12} ${cx-hw} ${yTop+h*0.38}
          C ${cx-hw} ${yTop+h*0.62} ${cx-fw} ${yTop+h*0.82} ${cx-fw} ${yTop+h}
          Q ${cx} ${yTop+h+4} ${cx+fw} ${yTop+h}
          C ${cx+fw} ${yTop+h*0.82} ${cx+hw} ${yTop+h*0.62} ${cx+hw} ${yTop+h*0.38}
          C ${cx+hw} ${yTop+h*0.12} ${cx+2} ${yTop+2} ${cx} ${yTop+2}
          Z`}
          fill={fill} stroke={sk} strokeWidth={1.5}/>
        {/* Face: sleepy curved eyes */}
        <path d={`M${cx-5} ${yTop+h*0.42} Q${cx-3} ${yTop+h*0.48} ${cx-1} ${yTop+h*0.42}`}
          stroke="#4A3888" strokeWidth={1.3} fill="none" strokeLinecap="round"/>
        <path d={`M${cx+1} ${yTop+h*0.42} Q${cx+3} ${yTop+h*0.48} ${cx+5} ${yTop+h*0.42}`}
          stroke="#4A3888" strokeWidth={1.3} fill="none" strokeLinecap="round"/>
        {/* Cheeks */}
        <ellipse cx={cx-6} cy={yTop+h*0.5} rx={2.5} ry={1.8} fill="#FFB0B0" opacity={0.6}/>
        <ellipse cx={cx+6} cy={yTop+h*0.5} rx={2.5} ry={1.8} fill="#FFB0B0" opacity={0.6}/>
      </g>
    );
  }

  return (
    <svg viewBox="0 0 80 74" width="100%" style={{display:"block"}}>
      {/* Sparkles */}
      <text x="6"  y="34" fontSize="9" fill="#C0A0E0">✦</text>
      <text x="65" y="28" fontSize="8" fill="#C0A0E0">✦</text>
      <text x="10" y="52" fontSize="7" fill="#D0B8F0">+</text>
      {/* Main central stem going tall */}
      <path d="M40 68 L40 38" stroke="#4A8030" strokeWidth={2.5} strokeLinecap="round" fill="none"/>
      {/* Branch left to bell 1 (smaller) */}
      <path d="M40 46 Q32 38 26 32" stroke="#4A8030" strokeWidth={1.8} strokeLinecap="round" fill="none"/>
      {/* Branch right to bell 2 (larger, higher) */}
      <path d="M40 40 Q50 32 55 26" stroke="#4A8030" strokeWidth={2} strokeLinecap="round" fill="none"/>
      {/* Leaf on stem */}
      <path d="M40 54 C32 50 28 56 30 62 C34 60 38 56 40 54Z" fill="#5A9040"/>
      {/* Bell 1 — smaller, left */}
      <Bell cx={26} yTop={32} w={17} h={20} fill="#9080D0" stroke="#6050A0"/>
      {/* Bell 2 — larger, right */}
      <Bell cx={55} yTop={26} w={20} h={24} fill="#8878C8" stroke="#6050A0"/>
      <Grass y={68} cx={40}/>
    </svg>
  );
}

// ── 3. TULIP HEART — wide cup-shaped pink tulip, happy face, hearts ───────────
function TulipHeartArt() {
  return (
    <svg viewBox="0 0 80 72" width="100%" style={{display:"block"}}>
      {/* Floating hearts */}
      <text x="5"  y="26" fontSize="13" fill="#E87898">♥</text>
      <text x="62" y="22" fontSize="11" fill="#E87898">♥</text>
      <text x="8"  y="48" fontSize="9"  fill="#F0AAC0">♥</text>
      <text x="63" y="46" fontSize="9"  fill="#F0AAC0">♥</text>
      {/* Stem */}
      <line x1={40} y1={58} x2={40} y2={68} stroke="#4A8030" strokeWidth={2.5} strokeLinecap="round"/>
      {/* Leaves */}
      <path d="M40 64 C30 58 26 64 28 70 C32 68 37 65 40 64Z" fill="#5A9040"/>
      <path d="M40 64 C50 58 54 64 52 70 C48 68 43 65 40 64Z" fill="#5A9040"/>
      {/* Tulip — wide goblet/cup shape */}
      {/* Left outer petal: starts at stem, swings wide left, curls inward at top */}
      <path d="M38 58 C28 52 20 38 24 22 C30 18 36 32 38 48 Z"
        fill="#E87898" stroke="#C05878" strokeWidth={1.4}/>
      {/* Right outer petal: mirror */}
      <path d="M42 58 C52 52 60 38 56 22 C50 18 44 32 42 48 Z"
        fill="#E87898" stroke="#C05878" strokeWidth={1.4}/>
      {/* Center petal: rounded top, slightly lighter */}
      <path d="M40 58 C34 50 33 36 36 18 Q40 12 44 18 C47 36 46 50 40 58Z"
        fill="#F0A8BE" stroke="#C05878" strokeWidth={1.3}/>
      {/* Face: peeks from inside the cup (around y=44-52) */}
      {/* Closed happy eyes */}
      <path d="M35 44 Q37.5 47 40 44" stroke="#882050" strokeWidth={1.8} fill="none" strokeLinecap="round"/>
      <path d="M40 44 Q42.5 47 45 44" stroke="#882050" strokeWidth={1.8} fill="none" strokeLinecap="round"/>
      {/* Cheeks */}
      <ellipse cx={33} cy={48} rx={3} ry={2.2} fill="#FFB0B0" opacity={0.65}/>
      <ellipse cx={47} cy={48} rx={3} ry={2.2} fill="#FFB0B0" opacity={0.65}/>
      {/* Smile */}
      <path d="M37 51 Q40 54 43 51" stroke="#882050" strokeWidth={1.3} fill="none" strokeLinecap="round"/>
      <Grass y={68} cx={40}/>
    </svg>
  );
}

// ── 4. ZING DAISY — energetic daisy with sun-like center ──────────────────────
function ZingDaisyArt() {
  const petalAngles = Array.from({length: 10}, (_, i) => i * 36);
  return (
    <svg viewBox="0 0 80 72" width="100%" style={{display:"block"}}>
      {/* Lightning bolts */}
      <path d="M10 24 L15 34 L11 34 L16 46" stroke="#F5C030" strokeWidth={2.5}
        fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M66 22 L71 32 L67 32 L72 44" stroke="#F5C030" strokeWidth={2.5}
        fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Sparkles */}
      <text x="5"  y="52" fontSize="8" fill="#F5D040">✦</text>
      <text x="65" y="50" fontSize="7" fill="#F5D040">✦</text>
      {/* White petals */}
      {petalAngles.map(a => (
        <ellipse key={a} cx={40} cy={40} rx={4.5} ry={13}
          fill="#FFFFFF" stroke="#E0E0C8" strokeWidth={0.8}
          transform={`rotate(${a} 40 40) translate(0 -20)`}/>
      ))}
      {/* Orange-yellow center */}
      <circle cx={40} cy={40} r={13} fill="#F5C030" stroke="#D09000" strokeWidth={1.5}/>
      {/* Excited squinting eyes */}
      <path d="M33 38 L36 40 L33 42" stroke="#884000" strokeWidth={1.8}
        fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M47 38 L44 40 L47 42" stroke="#884000" strokeWidth={1.8}
        fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Grin */}
      <path d="M35 45 Q40 51 45 45" stroke="#884000" strokeWidth={1.5}
        fill="#FF9999" strokeLinecap="round"/>
      <ellipse cx={33} cy={43} rx={3} ry={2} fill="#FFB0B0" opacity={0.6}/>
      <ellipse cx={47} cy={43} rx={3} ry={2} fill="#FFB0B0" opacity={0.6}/>
      {/* Stem */}
      <line x1={40} y1={53} x2={40} y2={68} stroke="#4A8030" strokeWidth={2.5} strokeLinecap="round"/>
      <path d="M40 62 C30 58 26 64 28 68 C32 66 38 64 40 62Z" fill="#5A9040"/>
      <Grass y={68} cx={40}/>
    </svg>
  );
}

// ── 5. DEWDROP IRIS — ONE large sad hanging bluebell, tears, rain, puddle ──────
function DewdropIrisArt() {
  const raindrops: [number,number][] = [[12,12],[20,6],[58,8],[66,16],[10,30],[70,26],[16,46],[72,44]];
  return (
    <svg viewBox="0 0 80 74" width="100%" style={{display:"block"}}>
      {/* Rain drops scattered */}
      {raindrops.map(([x,y],i) => (
        <ellipse key={i} cx={x} cy={y} rx={2.2} ry={4} fill="#88AADD" opacity={0.8}/>
      ))}
      {/* Stem */}
      <path d="M40 60 Q40 68 40 68" stroke="#4A8030" strokeWidth={2.5} strokeLinecap="round" fill="none"/>
      {/* Stem curve going up from ground then arching right */}
      <path d="M40 68 L40 52" stroke="#4A8030" strokeWidth={2.5} strokeLinecap="round" fill="none"/>
      {/* Leaves off the stem */}
      <path d="M40 58 C28 54 24 62 26 68 C30 66 36 61 40 58Z" fill="#5A9040"/>
      <path d="M40 54 C52 50 56 58 54 64 C50 62 44 57 40 54Z" fill="#5A9040"/>
      {/* Stamen top dot */}
      <circle cx={40} cy={18} r={3.5} fill="#5868B0"/>
      {/* THE large bluebell body: dome top (attachment), widens, flare at bottom opening */}
      <path d={`
        M 40 20
        C 38 20 28 22 26 32
        C 24 42 26 52 30 56
        Q 40 62 50 56
        C 54 52 56 42 54 32
        C 52 22 42 20 40 20
        Z`}
        fill="#8898D8" stroke="#5868B8" strokeWidth={1.8}/>
      {/* Bell flare at bottom opening (wider) */}
      <path d="M28 54 Q24 62 40 65 Q56 62 52 54 Z"
        fill="#8898D8" stroke="#5868B8" strokeWidth={1}/>
      {/* Sad down-turned eyes */}
      <path d="M33 38 Q35.5 36 38 38" stroke="#303888" strokeWidth={2} fill="none" strokeLinecap="round"/>
      <path d="M42 38 Q44.5 36 47 38" stroke="#303888" strokeWidth={2} fill="none" strokeLinecap="round"/>
      {/* Sad mouth */}
      <path d="M35 47 Q40 43 45 47" stroke="#303888" strokeWidth={1.5} fill="none" strokeLinecap="round"/>
      {/* Tear drops from eyes */}
      <path d="M34 38 Q32 44 30 50" stroke="#88AADD" strokeWidth={2} fill="none" strokeLinecap="round"/>
      <path d="M46 38 Q48 44 50 50" stroke="#88AADD" strokeWidth={2} fill="none" strokeLinecap="round"/>
      {/* Cheeks */}
      <ellipse cx={31} cy={43} rx={3.5} ry={2.5} fill="#FFB0B0" opacity={0.5}/>
      <ellipse cx={49} cy={43} rx={3.5} ry={2.5} fill="#FFB0B0" opacity={0.5}/>
      {/* Water puddle at base */}
      <ellipse cx={40} cy={70} rx={22} ry={4.5} fill="#A8D0F0" opacity={0.55}/>
      <Grass y={67} cx={40}/>
    </svg>
  );
}

// ── 6. MOSS PUFF — cozy green puff in cream blanket, moon, Z's ───────────────
function MossPuffArt() {
  return (
    <svg viewBox="0 0 80 74" width="100%" style={{display:"block"}}>
      {/* ZZZ letters */}
      <text x="50" y="22" fontSize="12" fontWeight="800" fontStyle="italic" fill="#78B848">Z</text>
      <text x="59" y="15" fontSize="10" fontWeight="800" fontStyle="italic" fill="#78B848">z</text>
      <text x="67" y="10" fontSize="8"  fontWeight="800" fontStyle="italic" fill="#78B848">z</text>
      {/* Moon */}
      <path d="M14 20 Q10 12 17 7 Q8 9 7 18 Q6 27 14 29 Q9 24 14 20Z" fill="#EED840"/>
      {/* Stars */}
      <text x="22" y="14" fontSize="7" fill="#EED840">✦</text>
      <text x="7"  y="38" fontSize="7" fill="#EED840">+</text>
      {/* Cream blanket / base (drawn FIRST so puff sits ON it) */}
      <ellipse cx={40} cy={65} rx={26} ry={9} fill="#F5E8D0" stroke="#C8B090" strokeWidth={1.5}/>
      {/* Blanket fold lines */}
      <path d="M16 67 Q40 64 64 67" stroke="#D8C8A8" strokeWidth={1.8} fill="none"/>
      <path d="M18 71 Q40 68 62 71" stroke="#D8C8A8" strokeWidth={1.4} fill="none"/>
      {/* Puff body — fluffy round green ball */}
      <circle cx={40} cy={48} r={20} fill="#7AC050" stroke="#5A9038" strokeWidth={1.5}/>
      {/* Bumpy texture around the puff */}
      <path d="M21 48 Q24 40 28 48 Q31 40 35 48 Q38 40 42 48 Q45 40 49 48 Q52 40 55 47 Q57 42 59 48"
        stroke="#5A9038" strokeWidth={1.5} fill="none"/>
      {/* Sleepy eyes (closed arcs drooping down) */}
      <path d="M32 46 Q35.5 50 39 46" stroke="#2A5820" strokeWidth={2.5} fill="none" strokeLinecap="round"/>
      <path d="M41 46 Q44.5 50 48 46" stroke="#2A5820" strokeWidth={2.5} fill="none" strokeLinecap="round"/>
      {/* Cheeks */}
      <ellipse cx={29} cy={51} rx={4} ry={2.8} fill="#FFB0B0" opacity={0.65}/>
      <ellipse cx={51} cy={51} rx={4} ry={2.8} fill="#FFB0B0" opacity={0.65}/>
      {/* Tiny happy mouth */}
      <path d="M37 54 Q40 57 43 54" stroke="#2A5820" strokeWidth={1.2} fill="none" strokeLinecap="round"/>
      <Grass y={68} cx={40}/>
    </svg>
  );
}

// ── Illustration map ───────────────────────────────────────────────────────────
const ART: Record<MoodId, React.ReactNode> = {
  joy:   <SunbudArt />,
  calm:  <HushbellArt />,
  love:  <TulipHeartArt />,
  spark: <ZingDaisyArt />,
  gloom: <DewdropIrisArt />,
  tired: <MossPuffArt />,
};

// ── Seed Packet Card ───────────────────────────────────────────────────────────
function SeedPacket({ moodId, isSelected }: { moodId: MoodId; isSelected: boolean }) {
  const mood = MOODS.find(m => m.id === moodId)!;
  const c = P[moodId];
  return (
    <div style={{
      borderRadius: "1.35rem",
      overflow: "hidden",
      background: c.bg,
      border: `2.5px solid ${c.deep}`,
      boxShadow: isSelected
        ? `0 0 0 3px ${c.bg}, 0 0 0 6px ${c.deep}, 0 14px 30px -6px ${c.deep}99`
        : "0 4px 16px rgba(0,0,0,0.20)",
      transition: "box-shadow 0.22s ease",
      display: "flex",
      flexDirection: "column",
    }}>

      {/* ── Top band: hang hole + small icon ── */}
      <div style={{
        display:"flex", alignItems:"center", justifyContent:"center",
        padding:"7px 8px 4px", position:"relative", flexShrink:0,
      }}>
        <div style={{
          width:12, height:12, borderRadius:"50%",
          border:"2px solid rgba(0,0,0,0.22)",
          background:"rgba(255,255,255,0.45)",
        }}/>
        <span style={{position:"absolute", right:8, top:5, lineHeight:1}}>
          {c.topIcon}
        </span>
      </div>

      {/* ── Lighter interior: no border, just bg change ── */}
      <div style={{
        margin:"0 5px",
        borderRadius:"0.85rem",
        background: c.panel,
        padding:"5px 7px 4px",
        flex:1,
        display:"flex",
        flexDirection:"column",
      }}>
        {/* Title */}
        <p style={{
          fontFamily:"var(--font-display)", fontSize:"0.88rem",
          fontWeight:700, color:c.text,
          margin:0, lineHeight:1.1,
        }}>{c.title}</p>

        {/* Description */}
        <p style={{
          fontFamily:"var(--font-sans)", fontSize:"0.48rem",
          fontStyle:"italic", color:c.text+"99",
          margin:"2px 0 3px", lineHeight:1.3,
        }}>{mood.note}</p>

        {/* Badge row */}
        <div style={{
          display:"flex", alignItems:"center",
          gap:"3px", flexWrap:"wrap" as const, marginBottom:3,
        }}>
          {c.decorLeft && (
            <span style={{fontSize:"0.55rem", color:c.deep, lineHeight:1}}>{c.decorLeft}</span>
          )}
          <span style={{
            display:"inline-flex", alignItems:"center",
            background:c.bg, border:`1.5px solid ${c.deep}`,
            borderRadius:99, padding:"1px 7px",
            fontSize:"0.46rem", fontWeight:700,
            color:c.text, fontFamily:"var(--font-sans)",
            lineHeight:1.7,
          }}>{c.badge}</span>
          {c.decorRight && (
            <span style={{fontSize:"0.55rem", color:c.deep, lineHeight:1}}>{c.decorRight}</span>
          )}
        </div>

        {/* Illustration (fills remaining space) */}
        <div style={{flex:1, minHeight:0}}>
          {ART[moodId]}
        </div>
      </div>

      {/* ── Bottom label ── */}
      <div style={{padding:"4px 6px 7px", textAlign:"center", flexShrink:0}}>
        <span style={{
          display:"inline-block",
          background:c.deep, borderRadius:99,
          padding:"3px 10px",
          fontFamily:"var(--font-sans)", fontWeight:800,
          textTransform:"uppercase" as const,
          letterSpacing:"0.1em", fontSize:"0.48rem",
          color:"#fff",
        }}>{mood.flower}</span>
      </div>
    </div>
  );
}

// ── Props ──────────────────────────────────────────────────────────────────────
type Props = {
  onPlant: (mood: MoodId, note?: string) => void;
  onRegisterOpen?: (openFn: () => void) => void;
};

// ── Main SeedDrawer ────────────────────────────────────────────────────────────
export function SeedDrawer({ onPlant, onRegisterOpen }: Props) {
  const [open, setOpen]       = useState(false);
  const [selected, setSelected] = useState<MoodId | null>(null);
  const [note, setNote]       = useState("");
  const overlayRef            = useRef<HTMLDivElement>(null);
  const active = MOODS.find(m => m.id === selected) ?? null;

  useEffect(() => { onRegisterOpen?.(() => setOpen(true)); }, [onRegisterOpen]);
  useEffect(() => { if (!open) { setSelected(null); setNote(""); } }, [open]);

  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => { if (e.target === overlayRef.current) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [open]);

  return (
    <>
      {/* FAB */}
      <button type="button" id="seed-drawer-trigger" onClick={() => setOpen(true)}
        aria-label="Open seed pouch"
        style={{
          position:"fixed", bottom:28, left:20,
          width:58, height:58, borderRadius:"50%",
          background:"var(--bloom-joy)",
          border:"2.5px solid var(--foreground)",
          boxShadow:"var(--shadow-sticker)",
          cursor:"pointer", display:"grid", placeItems:"center",
          fontSize:"1.6rem", zIndex:50,
          transition:"transform 0.25s cubic-bezier(0.2,1.4,0.4,1)",
        }}>🌱</button>

      {/* Glassmorphism overlay */}
      <div ref={overlayRef} aria-hidden={!open}
        style={{
          position:"fixed", inset:0, zIndex:60,
          display:"flex", alignItems:"center", justifyContent:"center",
          padding:"20px 16px",
          background:"oklch(0.12 0.04 140 / 0.5)",
          backdropFilter: open ? "blur(14px) saturate(1.4)" : "blur(0px)",
          WebkitBackdropFilter: open ? "blur(14px) saturate(1.4)" : "blur(0px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition:"opacity 0.3s ease, backdrop-filter 0.3s ease",
        }}>

        {/* Popup */}
        <div role="dialog" aria-modal="true" aria-label="Choose a seed"
          style={{
            background:"oklch(0.99 0.015 90 / 0.93)",
            backdropFilter:"blur(30px)", WebkitBackdropFilter:"blur(30px)",
            borderRadius:"2rem",
            border:"2px solid oklch(1 0 0 / 0.7)",
            boxShadow:"0 40px 80px -20px oklch(0.2 0.06 140 / 0.5), 0 0 0 1px oklch(1 0 0 / 0.4) inset",
            padding:"22px 18px 24px",
            width:"100%", maxWidth:490,
            maxHeight:"92dvh", overflowY:"auto",
            transform: open ? "scale(1) translateY(0)" : "scale(0.9) translateY(28px)",
            transition:"transform 0.4s cubic-bezier(0.175,0.885,0.32,1.275)",
          }}>

          {/* Header */}
          <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:18}}>
            <div>
              <p style={{
                fontFamily:"var(--font-sans)", fontWeight:700,
                textTransform:"uppercase", letterSpacing:"0.14em",
                fontSize:"0.58rem", color:"var(--muted-foreground)", marginBottom:3,
              }}>seed pouch</p>
              <h2 style={{fontFamily:"var(--font-display)", fontSize:"1.55rem", margin:0, lineHeight:1.1}}>
                Pick a seed 🌱
              </h2>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close"
              style={{
                width:34, height:34, borderRadius:"50%",
                border:"2px solid var(--border)",
                background:"oklch(0.97 0.01 100 / 0.7)",
                cursor:"pointer", display:"grid", placeItems:"center",
                fontSize:"0.85rem", color:"var(--muted-foreground)",
                fontWeight:700, flexShrink:0,
              }}>✕</button>
          </div>

          {/* Seed grid */}
          <div style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12}}>
            {MOODS.map((m, i) => (
              <button key={m.id} type="button" id={`seed-option-${m.id}`}
                onClick={() => setSelected(selected === m.id ? null : m.id)}
                aria-pressed={selected === m.id}
                style={{
                  padding:0, border:"none", background:"transparent",
                  cursor:"pointer", outline:"none",
                  transform: selected === m.id
                    ? "rotate(0deg) scale(1.08) translateY(-5px)"
                    : `rotate(${i%2===0?-2:2}deg) scale(1)`,
                  transition:"transform 0.28s cubic-bezier(0.2,1.4,0.4,1)",
                }}>
                <SeedPacket moodId={m.id} isSelected={selected === m.id}/>
              </button>
            ))}
          </div>

          {/* Note + plant */}
          <div style={{
            overflow:"hidden",
            maxHeight: active ? 220 : 0,
            opacity: active ? 1 : 0,
            transition:"max-height 0.38s cubic-bezier(0.2,1.2,0.4,1), opacity 0.28s ease",
          }}>
            <div style={{
              marginTop:18, borderRadius:"1.25rem",
              border:"2px solid oklch(0.88 0.04 100)",
              background:"oklch(0.99 0.01 100 / 0.75)",
              padding:14,
            }}>
              <label htmlFor="seed-drawer-note" style={{
                display:"block", fontFamily:"var(--font-sans)", fontWeight:700,
                textTransform:"uppercase", letterSpacing:"0.14em",
                fontSize:"0.58rem", color:"var(--muted-foreground)", marginBottom:8,
              }}>a little note on the seed tag (optional)</label>
              <input id="seed-drawer-note" value={note} maxLength={80}
                onChange={e => setNote(e.target.value)}
                placeholder="had coffee with mom…"
                style={{
                  width:"100%", borderRadius:"0.75rem",
                  border:"2px solid var(--input)",
                  background:"oklch(1 0 0 / 0.65)",
                  padding:"8px 12px", fontSize:"0.9rem",
                  outline:"none", fontFamily:"var(--font-sans)",
                  color:"var(--foreground)", boxSizing:"border-box",
                }}/>
              <button type="button" id="seed-drawer-plant-btn"
                onClick={() => { if (!active) return; onPlant(active.id, note.trim()||undefined); setOpen(false); }}
                style={{
                  marginTop:12, width:"100%", borderRadius:999,
                  border:"2.5px solid var(--foreground)",
                  background: active ? P[active.id].bg : "var(--primary)",
                  color: active ? P[active.id].text : "var(--primary-foreground)",
                  padding:"12px 16px",
                  fontFamily:"var(--font-display)", fontSize:"1.1rem",
                  cursor:"pointer", boxShadow:"var(--shadow-sticker)", fontWeight:700,
                }}>
                Plant my {active?.flower} 🌱
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
