"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/icons";

/**
 * Light/dark toggle. The initial theme is applied before hydration by the
 * inline script in the layout; this component only reads and switches it.
 */
export function ThemeToggle({ toLight, toDark }: { toLight: string; toDark: string }) {
  // null until mounted — the server doesn't know the active theme.
  const [theme, setTheme] = useState<"light" | "dark" | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // localStorage unavailable (private mode) — theme still applies for the session.
    }
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? toLight : toDark}
      className="border border-rule p-2 text-muted transition-colors hover:border-ink hover:text-ink"
    >
      {/* Render both icons and pick via CSS before mount to avoid a flash. */}
      {theme === null ? (
        <>
          <SunIcon className="hidden size-4 [html[data-theme=dark]_&]:block" />
          <MoonIcon className="size-4 [html[data-theme=dark]_&]:hidden" />
        </>
      ) : theme === "dark" ? (
        <SunIcon className="size-4" />
      ) : (
        <MoonIcon className="size-4" />
      )}
    </button>
  );
}
