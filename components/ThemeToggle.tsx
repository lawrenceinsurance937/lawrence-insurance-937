"use client";

import { useEffect, useState } from "react";

const THEMES = [
  { id: "warm", label: "Warm", swatch: "#1E7A61", dot: "#C76A22" },
  { id: "blue", label: "Classic", swatch: "#1857C0", dot: "#1660CC" },
] as const;

type ThemeId = (typeof THEMES)[number]["id"];

function applyTheme(t: ThemeId) {
  const el = document.documentElement;
  el.classList.remove("theme-warm", "theme-blue");
  el.classList.add(`theme-${t}`);
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeId>("warm");

  useEffect(() => {
    const saved = (localStorage.getItem("ali-theme") as ThemeId) || "warm";
    setTheme(saved);
    applyTheme(saved);
  }, []);

  function choose(t: ThemeId) {
    setTheme(t);
    applyTheme(t);
    try {
      localStorage.setItem("ali-theme", t);
    } catch {}
  }

  return (
    <div className="fixed bottom-20 left-4 z-[60] lg:bottom-5 lg:left-5">
      <div className="flex items-center gap-1 rounded-full border border-black/10 bg-white/90 p-1 shadow-lift backdrop-blur">
        <span className="px-2 text-[11px] font-semibold uppercase tracking-wide text-black/40">
          Preview
        </span>
        {THEMES.map((t) => {
          const active = theme === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => choose(t.id)}
              aria-pressed={active}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                active ? "bg-black/[0.06] text-black" : "text-black/55 hover:text-black"
              }`}
            >
              <span className="flex">
                <span className="h-3 w-3 rounded-full" style={{ background: t.swatch }} />
                <span className="-ml-1 h-3 w-3 rounded-full ring-1 ring-white" style={{ background: t.dot }} />
              </span>
              {t.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
