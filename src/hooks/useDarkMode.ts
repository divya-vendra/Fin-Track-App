import { useEffect, useState } from "react";
import {
  STORAGE_KEY_THEME,
  THEME_DARK,
  THEME_LIGHT,
  type ThemeMode
} from "../constants/theme";

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return THEME_LIGHT;
  const stored = window.localStorage.getItem(STORAGE_KEY_THEME);
  if (stored === THEME_DARK || stored === THEME_LIGHT) {
    return stored;
  }
  if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
    return THEME_DARK;
  }
  return THEME_LIGHT;
}

export function useDarkMode(): [ThemeMode, (mode: ThemeMode) => void] {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === THEME_DARK) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    window.localStorage.setItem(STORAGE_KEY_THEME, theme);
  }, [theme]);

  return [theme, setTheme];
}

