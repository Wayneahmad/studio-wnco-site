import { useEffect, useState } from "react";

type Mode = "system" | "light" | "dark";

export default function ThemeToggle() {
  const [mode, setMode] = useState<Mode>(
    () => (localStorage.getItem("mode") as Mode) || "system"
  );

  useEffect(() => {
    const root = document.documentElement;
    if (mode === "system") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", mode);
    }
    localStorage.setItem("mode", mode);
  }, [mode]);

  return (
    <div className="inline-flex items-center gap-2 rounded-[var(--radius-full)] border border-[var(--border-subtle)] p-1 bg-[var(--bg-soft)]">
      {(["system", "light", "dark"] as Mode[]).map((m) => (
        <button
          key={m}
          onClick={() => setMode(m)}
          className={`px-3 py-1 text-sm rounded-[var(--radius-full)] transition
            ${
              mode === m
                ? "bg-[var(--brand-soft)] text-[var(--text-default)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-default)]"
            }`}
          aria-pressed={mode === m}
        >
          {m}
        </button>
      ))}
    </div>
  );
}
