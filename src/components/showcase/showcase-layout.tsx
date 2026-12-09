"use client";

import { Suspense, useEffect, useRef } from "react";
import { useEdsTheme, type EdsMode } from "@/components/eds/theme-provider";
import { ShowcaseSidebarNav } from "@/components/showcase/showcase-sidebar-nav";
import {
  SHOWCASE_LOCALE_OPTIONS,
  useShowcaseLocale,
  type ShowcaseCopy,
  type ShowcaseLocale,
} from "@/components/showcase/showcase-locale";
import { cn } from "@/lib/cn";
import "@/styles/showcase-layout.css";

const THEME_MODES: EdsMode[] = ["light", "dark"];

export function ShowcaseLayout({ children }: { children: React.ReactNode }) {
  const contentRef = useRef<HTMLElement>(null);
  const { theme, mode, setTheme, setMode } = useEdsTheme();
  const { locale, setLocale, copy } = useShowcaseLocale();

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    el.dataset.theme = theme;
    el.dataset.mode = mode;
    document.documentElement.style.colorScheme = mode;
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.removeAttribute("data-mode");
  }, [theme, mode]);

  useEffect(() => {
    if (theme !== "cregis") setTheme("cregis");
  }, [theme, setTheme]);

  return (
    <div className="showcase-shell">
      <aside className="showcase-sidebar">
        <div className="showcase-brand">
          <p className="showcase-brand__title">Marker System</p>
          <p className="showcase-brand__sub">{copy.brandSub}</p>
        </div>

        <div className="showcase-sidebar__scroll">
          <Suspense fallback={null}>
            <ShowcaseSidebarNav />
          </Suspense>
        </div>

        <SidebarFooter
          mode={mode}
          locale={locale}
          setMode={setMode}
          setLocale={setLocale}
          copy={copy}
        />
      </aside>

      <main ref={contentRef} className="showcase-content">
        <div className="showcase-content__scroll">{children}</div>
      </main>
    </div>
  );
}

function themeModeLabel(copy: ShowcaseCopy, mode: EdsMode): string {
  return mode === "light" ? copy.themeLight : copy.themeDark;
}

function SidebarFooter({
  mode,
  locale,
  setMode,
  setLocale,
  copy,
}: {
  mode: EdsMode;
  locale: ShowcaseLocale;
  setMode: (m: EdsMode) => void;
  setLocale: (l: ShowcaseLocale) => void;
  copy: ShowcaseCopy;
}) {
  return (
    <div className="showcase-sidebar__footer">
      <div className="showcase-sidebar-footer__row">
        <div className="showcase-sidebar-footer__col">
          <span className="showcase-theme-footer__label" id="showcase-footer-theme">
            {copy.themeLabel}
          </span>
          <div
            className="showcase-theme-footer__segment"
            role="group"
            aria-labelledby="showcase-footer-theme"
          >
            {THEME_MODES.map((m) => (
              <button
                key={m}
                type="button"
                className={cn(
                  "showcase-theme-footer__btn",
                  mode === m && "showcase-theme-footer__btn--active",
                )}
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
              >
                {themeModeLabel(copy, m)}
              </button>
            ))}
          </div>
        </div>
        <div className="showcase-sidebar-footer__col">
          <span className="showcase-theme-footer__label" id="showcase-footer-locale">
            {copy.localeLabel}
          </span>
          <div
            className="showcase-theme-footer__segment showcase-theme-footer__segment--locale"
            role="group"
            aria-labelledby="showcase-footer-locale"
          >
            {SHOWCASE_LOCALE_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                className={cn(
                  "showcase-theme-footer__btn",
                  locale === option.id && "showcase-theme-footer__btn--active",
                )}
                aria-pressed={locale === option.id}
                onClick={() => setLocale(option.id)}
              >
                {option.label(copy)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}