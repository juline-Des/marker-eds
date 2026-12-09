"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type ShowcaseLocale = "zh" | "en";

const STORAGE_KEY = "marker-eds-showcase-locale";

const COPY = {
  en: {
    navComponents: "Components",
    navTokens: "Tokens",
    themeLabel: "Theme",
    localeLabel: "Language",
    localeZh: "中文",
    localeEn: "EN",
    brandSub: "@Desktop",
    componentsTitle: "Components",
    componentsLead:
      "Marker System (Desktop) component docs — structure aligned with eds-desktop.",
    tokensTitle: "Tokens",
    tokensLead:
      "Desktop global variables from src/styles/eds-tokens.css (Marker System).",
    anchorsOnThisPage: "ON THIS PAGE",
  },
  zh: {
    navComponents: "组件",
    navTokens: "令牌",
    themeLabel: "主题",
    localeLabel: "语言",
    localeZh: "中文",
    localeEn: "EN",
    brandSub: "@Desktop",
    componentsTitle: "组件",
    componentsLead: "Marker System（Desktop）组件文档，侧栏与 eds-desktop 组件库结构一致。",
    tokensTitle: "Tokens",
    tokensLead: "桌面端全局变量，源文件 src/styles/eds-tokens.css。",
    anchorsOnThisPage: "ON THIS PAGE",
  },
} as const;

type Copy = (typeof COPY)[ShowcaseLocale];

type LocaleContextValue = {
  locale: ShowcaseLocale;
  setLocale: (locale: ShowcaseLocale) => void;
  copy: Copy;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readStored(): ShowcaseLocale {
  if (typeof window === "undefined") return "zh";
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === "en" || raw === "zh") return raw;
  } catch {
    /* ignore */
  }
  return "zh";
}

export function ShowcaseLocaleProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<ShowcaseLocale>("zh");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLocaleState(readStored());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, locale);
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale, ready]);

  const setLocale = useCallback((l: ShowcaseLocale) => setLocaleState(l), []);

  const value = useMemo(
    () => ({ locale, setLocale, copy: COPY[locale] }),
    [locale, setLocale],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useShowcaseLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useShowcaseLocale must be used within ShowcaseLocaleProvider");
  }
  return ctx;
}