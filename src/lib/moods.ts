export type MoodId = "joy" | "calm" | "love" | "gloom" | "spark" | "tired";

export type Mood = {
  id: MoodId;
  label: string;
  flower: string;
  emoji: string;
  petal: string;
  petalDeep: string;
  heart: string;
  note: string;
  whisper: string;
};

export const MOODS: Mood[] = [
  {
    id: "joy",
    label: "Sunny",
    flower: "Sunbud",
    emoji: "🌻",
    petal: "var(--bloom-joy)",
    petalDeep: "var(--bloom-joy-deep)",
    heart: "var(--bloom-joy-heart)",
    note: "bouncy, giggly, warm",
    whisper: "A sunbud unfurled and turned its face to you.",
  },
  {
    id: "calm",
    label: "Calm",
    flower: "Hushbell",
    emoji: "🪻",
    petal: "var(--bloom-calm)",
    petalDeep: "var(--bloom-calm-deep)",
    heart: "var(--bloom-calm-heart)",
    note: "slow breath, soft edges",
    whisper: "A hushbell rang once, very quietly.",
  },
  {
    id: "love",
    label: "Loved",
    flower: "Tulip Heart",
    emoji: "🌷",
    petal: "var(--bloom-love)",
    petalDeep: "var(--bloom-love-deep)",
    heart: "var(--bloom-love-heart)",
    note: "full chest, held close",
    whisper: "A tulip heart leaned toward the neighbouring stem.",
  },
  {
    id: "spark",
    label: "Fizzy",
    flower: "Zing Daisy",
    emoji: "🌼",
    petal: "var(--bloom-spark)",
    petalDeep: "var(--bloom-spark-deep)",
    heart: "var(--bloom-spark-heart)",
    note: "restless, bright, buzzing",
    whisper: "A zing daisy popped open mid-sentence.",
  },
  {
    id: "gloom",
    label: "Rainy",
    flower: "Dewdrop Iris",
    emoji: "🌧️",
    petal: "var(--bloom-gloom)",
    petalDeep: "var(--bloom-gloom-deep)",
    heart: "var(--bloom-gloom-heart)",
    note: "heavy sky, quiet tears",
    whisper: "Rain fell, and a dewdrop iris drank it all up.",
  },
  {
    id: "tired",
    label: "Sleepy",
    flower: "Moss Puff",
    emoji: "🌙",
    petal: "var(--bloom-tired)",
    petalDeep: "var(--bloom-tired-deep)",
    heart: "var(--bloom-tired-heart)",
    note: "low battery, soft blanket",
    whisper: "A moss puff curled up right where you planted it.",
  },
];

export const moodById = (id: MoodId): Mood => MOODS.find((m) => m.id === id) ?? (MOODS[0] as Mood);

export type Entry = {
  date: string; // yyyy-mm-dd
  mood: MoodId;
  note?: string | undefined;
};

export const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
};

export const dayKeyOffset = (offset: number) => {
  const d = new Date();
  d.setDate(d.getDate() - offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
};

export const prettyDate = (key: string) => {
  const parts = key.split("-").map(Number);
  const y = parts[0] ?? 2026;
  const m = parts[1] ?? 1;
  const d = parts[2] ?? 1;
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
};

export const streakOf = (entries: Entry[]) => {
  const keys = new Set(entries.map((e) => e.date));
  let n = 0;
  while (keys.has(dayKeyOffset(n))) n++;
  return n;
};

// deterministic pseudo random from a string seed
export const seeded = (seed: string) => {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
