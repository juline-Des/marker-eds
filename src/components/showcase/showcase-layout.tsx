"use client";

import { Suspense, useEffect, useRef } from "react";
import { useEdsTheme } from "@/components/eds/theme-provider";
import { ShowcaseFooterControls } from "@/components/showcase/showcase-footer-controls";
import { ShowcaseSidebarNav } from "@/components/showcase/showcase-sidebar-nav";
import { useShowcaseLocale } from "@/components/showcase/showcase-locale";
import "@/styles/showcase-layout.css";

export function ShowcaseLayout({ children }: { children: React.ReactNode }) {
  const contentRef = useRef<HTMLElement>(null);
  const { theme, mode, setTheme, setMode } = useEdsTheme();
  const { copy } = useShowcaseLocale();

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
      <aside
        className="showcase-sidebar"
        data-theme="cregis"
        data-mode="light"
        data-showcase-chrome
      >
        <div className="showcase-brand">
          <p className="showcase-brand__title">EvergreenDesignSystem</p>
          <p className="showcase-brand__sub">{copy.brandSub}</p>
        </div>

        <div className="showcase-sidebar__scroll">
          <Suspense fallback={null}>
            <ShowcaseSidebarNav />
          </Suspense>
        </div>

        <div className="showcase-sidebar__footer">
          <ShowcaseFooterControls mode={mode} setMode={setMode} />
        </div>
      </aside>

      <main ref={contentRef} className="showcase-content">
        <div className="showcase-content__scroll">{children}</div>
      </main>
    </div>
  );
}