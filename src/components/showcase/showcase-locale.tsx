"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type ShowcaseLocale = "zh" | "en" | "zh-HK";

const STORAGE_KEY = "marker-eds-showcase-locale";

export type ShowcaseCopy = {
  navComponents: string;
  navTokens: string;
  navAnimations: string;
  navPatterns: string;
  navWorkflows: string;
  themeLabel: string;
  localeLabel: string;
  localeZh: string;
  localeEn: string;
  localeYue: string;
  localeSearchPlaceholder: string;
  themeLight: string;
  themeDark: string;
  brandTitle: string;
  brandSub: string;
  componentsTitle: string;
  componentsLead: string;
  tokensTitle: string;
  tokensLead: string;
  anchorsOnThisPage: string;
};

const COPY_ZH: ShowcaseCopy = {
  navComponents: "组件",
  navTokens: "设计令牌",
  navAnimations: "动画",
  navPatterns: "模式",
  navWorkflows: "工作流",
  themeLabel: "主题",
  localeLabel: "语言",
  localeZh: "中文",
  localeEn: "EN",
  localeYue: "粤语",
  localeSearchPlaceholder: "搜索",
  themeLight: "浅色",
  themeDark: "深色",
  brandTitle: "Marker System",
  brandSub: "（Desktop-zhu）",
  componentsTitle: "组件",
  componentsLead: "Marker System（Desktop）组件文档，侧栏与 eds-desktop 组件库结构一致。",
  tokensTitle: "Tokens",
  tokensLead: "桌面端全局变量，源文件 src/styles/eds-tokens.css。",
  anchorsOnThisPage: "ON THIS PAGE",
} as const;

const COPY_EN: ShowcaseCopy = {
  navComponents: "Components",
  navTokens: "Tokens",
  navAnimations: "Animations",
  navPatterns: "Patterns",
  navWorkflows: "Workflows",
  themeLabel: "Theme",
  localeLabel: "Language",
  localeZh: "中文",
  localeEn: "EN",
  localeYue: "Cantonese",
  localeSearchPlaceholder: "Search",
  themeLight: "Light",
  themeDark: "Dark",
  brandTitle: "Marker System",
  brandSub: "(Desktop-zhu)",
  componentsTitle: "Components",
  componentsLead:
    "Marker System (Desktop) component docs — structure aligned with eds-desktop.",
  tokensTitle: "Tokens",
  tokensLead:
    "Desktop global variables from src/styles/eds-tokens.css (Marker System).",
  anchorsOnThisPage: "ON THIS PAGE",
} as const;

function resolveCopy(locale: ShowcaseLocale): ShowcaseCopy {
  if (locale === "en") return COPY_EN;
  /* zh-HK: UI strings fall back to 简体中文 until dedicated copy lands. */
  return COPY_ZH;
}

export type ShowcaseLocaleCatalogEntry = {
  id: ShowcaseLocale;
  shortCode: string;
  nativeLabel: string;
  secondaryLabel: (uiLocale: ShowcaseLocale) => string;
};

export const SHOWCASE_LOCALE_CATALOG: ShowcaseLocaleCatalogEntry[] = [
  {
    id: "zh",
    shortCode: "CN",
    nativeLabel: "简体中文",
    secondaryLabel: (ui) => (ui === "en" ? "Simplified Chinese" : "中文"),
  },
  {
    id: "en",
    shortCode: "EN",
    nativeLabel: "English",
    secondaryLabel: () => "English",
  },
  {
    id: "zh-HK",
    shortCode: "HK",
    nativeLabel: "粤语",
    secondaryLabel: (ui) =>
      ui === "en" ? "Cantonese (Hong Kong)" : "繁體中文（香港）",
  },
];

type LocaleContextValue = {
  locale: ShowcaseLocale;
  setLocale: (locale: ShowcaseLocale) => void;
  copy: ShowcaseCopy;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function normalizeStored(raw: string | null): ShowcaseLocale {
  if (raw === "en" || raw === "zh" || raw === "zh-HK") return raw;
  if (raw === "yue" || raw === "cantonese") return "zh-HK";
  return "zh";
}

function readStored(): ShowcaseLocale {
  if (typeof window === "undefined") return "zh";
  try {
    return normalizeStored(localStorage.getItem(STORAGE_KEY));
  } catch {
    return "zh";
  }
}

function htmlLang(locale: ShowcaseLocale): string {
  if (locale === "en") return "en";
  if (locale === "zh-HK") return "zh-HK";
  return "zh-CN";
}

export function isZhFamilyLocale(locale: ShowcaseLocale): boolean {
  return locale === "zh" || locale === "zh-HK";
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
    document.documentElement.lang = htmlLang(locale);
  }, [locale, ready]);

  const setLocale = useCallback((l: ShowcaseLocale) => setLocaleState(l), []);

  const copy = useMemo(() => resolveCopy(locale), [locale]);

  const value = useMemo(
    () => ({ locale, setLocale, copy }),
    [locale, setLocale, copy],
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