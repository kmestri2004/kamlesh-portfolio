import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "color-scheme";

function readStoredTheme() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    // Ignore storage access errors (e.g. private browsing restrictions)
    return "light";
  }
}

function applyThemeToDocument(theme) {
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="color-scheme"]');
  const themeColor = document.querySelector('meta[name="theme-color"]');

  if (meta) {
    meta.setAttribute("content", theme);
  }
  if (themeColor) {
    themeColor.setAttribute("content", theme === "dark" ? "#0A0A0A" : "#FFFFFF");
  }
  root.dataset.theme = theme;
}

export function useTheme() {
  // Always defaults to "light" unless the visitor previously selected "dark".
  const [theme, setThemeState] = useState(() =>
    typeof window === "undefined" ? "light" : readStoredTheme()
  );

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  // Stay in sync across multiple tabs
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      setThemeState(readStoredTheme());
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const setTheme = useCallback((nextTheme) => {
    const normalized = nextTheme === "dark" ? "dark" : "light";
    const root = document.documentElement;

    // Brief transition window only during explicit user switches
    root.classList.add("theme-transitioning");
    window.clearTimeout(window.__themeTransitionTimer);
    window.__themeTransitionTimer = window.setTimeout(() => {
      root.classList.remove("theme-transitioning");
    }, 280);

    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch {
      // Theme still applies for the current session
    }

    setThemeState(normalized);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  return {
    theme,
    isDark: theme === "dark",
    setTheme,
    toggleTheme,
  };
}
