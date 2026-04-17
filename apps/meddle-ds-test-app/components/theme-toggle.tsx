"use client";

import { useTheme } from "./theme-provider";
import { Moon, Sun } from "@phosphor-icons/react";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="fixed bottom-5 right-5 z-50 flex items-center justify-center w-10 h-10 rounded-full shadow-lg transition-all duration-200 hover:scale-105 active:scale-95"
      style={{
        background: "var(--meddle-surface-2)",
        border: "1px solid var(--meddle-border)",
        color: "var(--meddle-text-secondary)",
      }}
    >
      {theme === "dark" ? <Sun size={18} weight="duotone" /> : <Moon size={18} weight="duotone" />}
    </button>
  );
}
