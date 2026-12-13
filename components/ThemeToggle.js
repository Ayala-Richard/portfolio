"use client";

import { useTheme } from "@/components/ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="rounded-lg border border-gray-500/40 px-3 py-1 text-sm hover:bg-gray-500/10"
    >
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  );
}