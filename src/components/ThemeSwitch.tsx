"use client";

import { useEffect, useState } from "react";

const THEME_KEY = "theme";

function getStoredTheme(): "light" | "dark" | null {
  if (typeof window === "undefined") return null;
  const t = localStorage.getItem(THEME_KEY);
  return t === "light" || t === "dark" ? t : null;
}

function getSystemDark(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export default function ThemeSwitch() {
  const [theme, setThemeState] = useState<"light" | "dark">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = getStoredTheme();
    const next = stored ?? (getSystemDark() ? "dark" : "light");
    setThemeState(next);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme, mounted]);

  function toggle() {
    setThemeState((prev) => (prev === "dark" ? "light" : "dark"));
  }

  if (!mounted) {
    return (
      <div
        className="h-9 w-14 shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)]"
        aria-hidden
      />
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex h-9 w-14 shrink-0 items-center rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-1 transition-colors hover:border-[var(--muted)]"
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface)] shadow-sm transition-transform duration-200 ${
          theme === "dark" ? "translate-x-0" : "translate-x-5"
        }`}
      >
        {theme === "dark" ? (
          <svg className="h-4 w-4 text-[var(--muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
          </svg>
        ) : (
          <svg className="h-4 w-4 text-[var(--muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
          </svg>
        )}
      </span>
    </button>
  );
}
