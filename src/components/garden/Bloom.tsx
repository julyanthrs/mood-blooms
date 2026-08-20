import { moodById, seeded, type Entry } from "@/lib/moods";

type Props = { entry: Entry; index: number; size?: number };

/** Hand-drawn-ish flower drawn per mood, deterministic wobble from the date seed. */
export function Bloom({ entry, index, size = 84 }: Props) {
  const mood = moodById(entry.mood);
  const rnd = seeded(entry.date + entry.mood);
  const tilt = (rnd() - 0.5) * 16;
  const stemBend = (rnd() - 0.5) * 18;
  const petals = mood.id === "spark" ? 10 : mood.id === "joy" ? 12 : mood.id === "gloom" ? 5 : 6;
  const sway = 3.4 + rnd() * 2.6;

  return (
    <div
      className="bloom-sway relative"
      style={{
        width: size,
        height: size * 1.5,
        animationDuration: `${sway}s`,
        animationDelay: `${(index % 7) * -0.7}s`,
        ["--tilt" as string]: `${tilt}deg`,
      }}
    >
      <svg viewBox="0 0 100 150" className="h-full w-full overflow-visible">
        {/* stem */}
        <path
          d={`M50 148 C ${50 + stemBend} 110, ${50 - stemBend} 90, 50 66`}
          stroke="var(--stem)"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <path d={`M50 112 C 30 108, 22 96, 20 86 C 34 86, 46 96, 50 108 Z`} fill="var(--leaf)" />
        <path d={`M50 96 C 70 92, 78 80, 80 70 C 66 70, 54 80, 50 92 Z`} fill="var(--leaf-deep)" />

        <g transform="translate(50 52)">
          {mood.id === "love" ? (
            <>
              <path
                d="M0 22 C -26 6, -24 -20, -8 -20 C -2 -20, 0 -14, 0 -14 C 0 -14, 2 -20, 8 -20 C 24 -20, 26 6, 0 22 Z"
                fill={mood.petal}
                stroke={mood.petalDeep}
                strokeWidth="3"
              />
              <path
                d="M-9 -6 q 9 8 18 0"
                stroke={mood.heart}
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
            </>
          ) : mood.id === "tired" ? (
            <>
              <circle r="20" fill={mood.petal} stroke={mood.petalDeep} strokeWidth="3" />
              <circle r="12" cx="-6" cy="-6" fill={mood.petalDeep} opacity="0.45" />
              <path
                d="M-8 4 q 8 7 16 0"
                stroke={mood.heart}
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M-9 -4 h 6 M 4 -4 h 6"
                stroke={mood.heart}
                strokeWidth="3"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              {Array.from({ length: petals }).map((_, i) => {
                const a = (360 / petals) * i;
                const long = mood.id === "gloom" ? 26 : mood.id === "spark" ? 20 : 23;
                return (
                  <ellipse
                    key={i}
                    rx={mood.id === "spark" ? 5.5 : 8.5}
                    ry={long / 2}
                    cy={-long / 2 - 3}
                    fill={mood.petal}
                    stroke={mood.petalDeep}
                    strokeWidth="2.5"
                    transform={`rotate(${a})`}
                  />
                );
              })}
              <circle r="9" fill={mood.heart} />
              <circle r="3.4" cx="-3" cy="-3" fill="var(--cream)" opacity="0.75" />
            </>
          )}
        </g>
      </svg>
    </div>
  );
}

export function Sprout() {
  return (
    <svg viewBox="0 0 60 60" className="h-10 w-10">
      <path
        d="M30 56 C 30 40 30 34 30 28"
        stroke="var(--stem)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M30 34 C 16 32 10 22 10 14 C 22 16 29 24 30 32 Z" fill="var(--leaf)" />
      <path d="M30 40 C 44 38 50 28 50 20 C 38 22 31 30 30 38 Z" fill="var(--leaf-deep)" />
    </svg>
  );
}
