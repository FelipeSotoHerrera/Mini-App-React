import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark((v) => !v)}
      aria-label="Cambiar tema"
      className="group relative inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold text-card-foreground shadow-[var(--shadow-soft)] transition-all hover:scale-105 hover:shadow-[var(--shadow-playful)]"
    >
      <span className="text-xl transition-transform group-hover:rotate-12">
        {isDark ? "🌙" : "☀️"}
      </span>
      <span>{isDark ? "Modo oscuro" : "Modo claro"}</span>
    </button>
  );
}
