import { useEffect, useRef, useState } from "react";

type MenuItem = {
  id: string;
  emoji: string;
  label: string;
  anchor: string;
};

const ITEMS: MenuItem[] = [
  { id: "weather", emoji: "🌦", label: "Two weeks of weather", anchor: "#weather-strip" },
  { id: "growing", emoji: "🌸", label: "What's growing", anchor: "#whats-growing" },
  { id: "journal", emoji: "📖", label: "Garden journal", anchor: "#garden-journal" },
];

export function FloatingMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  function scrollTo(anchor: string) {
    const el = document.querySelector(anchor);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  }

  return (
    <div
      ref={ref}
      className="floating-menu-root"
      style={{
        position: "fixed",
        right: 16,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 50,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 10,
      }}
    >
      {/* Menu items — staggered pop-in */}
      {ITEMS.map((item, i) => (
        <button
          key={item.id}
          type="button"
          onClick={() => scrollTo(item.anchor)}
          aria-label={item.label}
          className={`floating-menu-item floating-menu-item-${i} ${open ? "floating-menu-item-open" : "floating-menu-item-closed"}`}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "var(--cream)",
            border: "2.5px solid var(--border)",
            borderRadius: 999,
            padding: "7px 14px 7px 10px",
            cursor: "pointer",
            boxShadow: "var(--shadow-sticker)",
            whiteSpace: "nowrap",
            fontFamily: "var(--font-sans)",
            fontWeight: 700,
            fontSize: "0.78rem",
            color: "var(--foreground)",
            animationDelay: open ? `${i * 55}ms` : "0ms",
            pointerEvents: open ? "auto" : "none",
          }}
        >
          <span style={{ fontSize: "1.1rem" }}>{item.emoji}</span>
          {item.label}
        </button>
      ))}

      {/* Trigger bubble */}
      <button
        type="button"
        id="floating-menu-trigger"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close menu" : "Open navigation menu"}
        aria-expanded={open}
        className={`floating-menu-trigger ${open ? "floating-menu-trigger-open" : ""}`}
        style={{
          width: 52,
          height: 52,
          borderRadius: "50%",
          background: "var(--primary)",
          border: "2.5px solid var(--foreground)",
          boxShadow: "var(--shadow-sticker)",
          cursor: "pointer",
          display: "grid",
          placeItems: "center",
          fontSize: "1.45rem",
          transition: "transform 0.25s cubic-bezier(0.2,1.4,0.4,1)",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            display: "inline-block",
            transition: "transform 0.3s cubic-bezier(0.2,1.4,0.4,1)",
            transform: open ? "rotate(45deg) scale(0.9)" : "rotate(0deg) scale(1)",
          }}
        >
          {open ? "✕" : "🌿"}
        </span>
      </button>
    </div>
  );
}
