"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n";
import { themeStorageKey } from "@/lib/theme";

const darkPreference = "(prefers-color-scheme: dark)";
const themeChange = "portfolio-theme-change";

function isDark() {
  const theme = document.documentElement.dataset.theme;
  return theme ? theme === "dark" : window.matchMedia(darkPreference).matches;
}

function subscribe(update: () => void) {
  const preference = window.matchMedia(darkPreference);
  preference.addEventListener("change", update);
  window.addEventListener(themeChange, update);
  return () => {
    preference.removeEventListener("change", update);
    window.removeEventListener(themeChange, update);
  };
}

function toggleTheme() {
  const theme = isDark() ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  try {
    window.localStorage.setItem(themeStorageKey, theme);
  } catch {
    // The current page can still switch themes when storage is unavailable.
  }
  window.dispatchEvent(new Event(themeChange));
}

export function ThemeSwitcher({ label, locale }: { label: string; locale: Locale }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  useLayoutEffect(() => {
    // A client-side locale change can refresh the attributes on the root element.
    try {
      const theme = window.localStorage.getItem(themeStorageKey);
      if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
    } catch {
      // The color-scheme preference still applies when storage is unavailable.
    }
    window.dispatchEvent(new Event(themeChange));
  }, [locale]);

  return (
    <button className="theme-switcher" type="button" aria-label={label} aria-pressed={dark} title={label} onClick={toggleTheme}>
      <svg className="theme-moon" aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M15.3 2.6a9.7 9.7 0 1 0 6.1 15.2A9.1 9.1 0 0 1 15.3 2.6Z" /></svg>
      <svg className="theme-sun" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" /></svg>
    </button>
  );
}
