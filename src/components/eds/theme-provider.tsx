"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type EdsTheme = "cregis" | "udun";
export type EdsMode = "light" | "dark";

type ThemeContextValue = {
  theme: EdsTheme;
  mode: EdsMode;
  setTheme: (theme: EdsTheme) => void;
  setMode: (mode: EdsMode) => void;
  toggleMode: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "marker-eds-theme";

type Stored = { theme: EdsTheme; mode: EdsMode };

function readStored(): Stored {
  if (typeof window === "undefined") {
    return { theme: "cregis", mode: "light" };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { theme: "cregis", mode: "light" };
    return JSON.parse(raw) as Stored;
  } catch {
    return { theme: "cregis", mode: "light" };
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<EdsTheme>("cregis");
  const [mode, setModeState] = useState<EdsMode>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = readStored();
    setThemeState(stored.theme);
    setModeState(stored.mode);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.mode = mode;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme, mode }));
  }, [theme, mode, ready]);

  const setTheme = useCallback((t: EdsTheme) => setThemeState(t), []);
  const setMode = useCallback((m: EdsMode) => setModeState(m), []);
  const toggleMode = useCallback(
    () => setModeState((m) => (m === "light" ? "dark" : "light")),
    [],
  );

  const value = useMemo(
    () => ({ theme, mode, setTheme, setMode, toggleMode }),
    [theme, mode, setTheme, setMode, toggleMode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useEdsTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useEdsTheme must be used within ThemeProvider");
  return ctx;
}