import { useEffect, useRef, useState } from "react";

export type FeatureId = "weather" | "growing" | "journal";

type MenuItem = {
  id: FeatureId;
  icon: string;
  label: string;
  color: string;
  border: string;
};

const ITEMS: MenuItem[] = [
  {
    id: "weather",
    icon: "⛅",
    label: "Two weeks of weather",
    color: "oklch(0.88 0.08 220)",
    border: "oklch(0.68 0.1 225)",
  },
  {
    id: "growing",
    icon: "🌺",
    label: "What's growing",
    color: "oklch(0.87 0.11 10)",
    border: "oklch(0.65 0.16 12)",
  },
  {
    id: "journal",
    icon: "🌿",
    label: "Garden journal",
    color: "oklch(0.83 0.13 140)",
    border: "oklch(0.62 0.14 148)",
  },
];

type Props = {
  onOpen: (id: FeatureId) => void;
};

export function FloatingMenu({ onOpen }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    const t = setTimeout(() => document.addEventListener("mousedown", handleClick), 50);
    return () => {
      clearTimeout(t);
      document.removeEventListener("mousedown", handleClick);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function handleSelect(id: FeatureId) {
    setOpen(false);
    onOpen(id);
  }

  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        top: 20,
        left: 20,
        zIndex: 50,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 10,
      }}
    >
      {/* Trigger bubble */}
      <button
        type="button"
        id="floating-menu-trigger"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close menu" : "Open features menu"}
        aria-expanded={open}
        className="floating-trigger-btn"
        style={{
          width: 54,
          height: 54,
          borderRadius: "50%",
          background: open ? "var(--foreground)" : "var(--cream)",
          border: "2.5px solid var(--foreground)",
          boxShadow: "var(--shadow-sticker)",
          cursor: "pointer",
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
          transition: "background 0.22s ease, transform 0.25s cubic-bezier(0.2,1.4,0.4,1)",
        }}
      >
        <span
          style={{
            display: "inline-block",
            fontSize: open ? "1rem" : "1.5rem",
            transition: "all 0.28s cubic-bezier(0.2,1.4,0.4,1)",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
            color: open ? "var(--cream)" : "inherit",
            fontWeight: 700,
          }}
        >
          {open ? "✕" : "🪴"}
        </span>
      </button>

      {/* Menu items — drop down below */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          pointerEvents: open ? "auto" : "none",
        }}
      >
        {ITEMS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            id={`menu-item-${item.id}`}
            onClick={() => handleSelect(item.id)}
            aria-label={item.label}
            className={`floating-menu-item ${open ? "floating-menu-item-open" : "floating-menu-item-closed"}`}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "var(--cream)",
              border: `2.5px solid ${item.border}`,
              borderRadius: 999,
              padding: "8px 16px 8px 6px",
              cursor: "pointer",
              boxShadow: "var(--shadow-sticker)",
              whiteSpace: "nowrap",
              fontFamily: "var(--font-sans)",
              fontWeight: 700,
              fontSize: "0.8rem",
              color: "var(--foreground)",
              animationDelay: open ? `${i * 60}ms` : "0ms",
              textAlign: "left",
            }}
          >
            {/* Cute circular icon badge */}
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: item.color,
                border: `2px solid ${item.border}`,
                display: "grid",
                placeItems: "center",
                fontSize: "1rem",
                flexShrink: 0,
              }}
            >
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
