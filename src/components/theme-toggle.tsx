"use client";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ withLabel = false }: { withLabel?: boolean }) {
  return (
    <button
      type="button"
      className={`theme-toggle ${withLabel ? "has-label" : ""}`}
      aria-label="Switch between light and dark mode"
      title="Light or dark mode"
      onClick={() => {
        const root = document.documentElement;
        const dark = root.dataset.theme !== "dark";
        if (dark) root.dataset.theme = "dark";
        else delete root.dataset.theme;
        try {
          localStorage.setItem("theme", dark ? "dark" : "light");
        } catch {}
      }}
    >
      <Moon className="theme-moon" size={19} aria-hidden="true" />
      <Sun className="theme-sun" size={19} aria-hidden="true" />
      {withLabel && (
        <>
          <span className="theme-moon">Dark mode</span>
          <span className="theme-sun">Light mode</span>
        </>
      )}
    </button>
  );
}
