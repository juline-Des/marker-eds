"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  useEdsTheme,
  type EdsMode,
  type EdsTheme,
} from "@/components/eds/theme-provider";
import {
  useShowcaseLocale,
  type ShowcaseLocale,
} from "@/components/showcase/showcase-locale";
import { cn } from "@/lib/cn";
import "@/styles/showcase-layout.css";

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

  const pathname = usePathname();

  const nav = [
    { href: "/", label: copy.navComponents },
    { href: "/tokens", label: copy.navTokens },
  ] as const;

  return (
    <div className="showcase-shell">
      <aside className="showcase-sidebar">
        <div className="showcase-brand">
          <p className="showcase-brand__title">Marker System</p>
          <p className="showcase-brand__sub">{copy.brandSub}</p>
        </div>

        <div className="showcase-sidebar__scroll">
          <nav className="showcase-nav" aria-label="Showcase">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "showcase-nav__link",
                  (item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href)) &&
                    "showcase-nav__link--active",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <SidebarFooter
          theme={theme}
          mode={mode}
          locale={locale}
          setTheme={setTheme}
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

function SidebarFooter({
  theme,
  mode,
  locale,
  setTheme,
  setMode,
  setLocale,
  copy,
}: {
  theme: EdsTheme;
  mode: EdsMode;
  locale: ShowcaseLocale;
  setTheme: (t: EdsTheme) => void;
  setMode: (m: EdsMode) => void;
  setLocale: (l: ShowcaseLocale) => void;
  copy: ReturnType<typeof useShowcaseLocale>["copy"];
}) {
  return (
    <div className="showcase-sidebar__footer">
      <div className="showcase-sidebar-footer__row">
        <div className="showcase-sidebar-footer__col">
          <span className="showcase-theme-footer__label">{copy.themeLabel}</span>
          <div className="showcase-theme-footer__segment" role="group">
            {(["cregis", "udun"] as const).map((t) => (
              <button
                key={t}
                type="button"
                className={cn(
                  "showcase-theme-footer__btn",
                  theme === t && "showcase-theme-footer__btn--active",
                )}
                onClick={() => setTheme(t)}
              >
                {t === "cregis" ? "Cregis" : "UDun"}
              </button>
            ))}
          </div>
          <div className="showcase-theme-footer__segment" role="group">
            {(["light", "dark"] as const).map((m) => (
              <button
                key={m}
                type="button"
                className={cn(
                  "showcase-theme-footer__btn",
                  mode === m && "showcase-theme-footer__btn--active",
                )}
                onClick={() => setMode(m)}
              >
                {m === "light" ? "Light" : "Dark"}
              </button>
            ))}
          </div>
        </div>
        <div className="showcase-sidebar-footer__col">
          <span className="showcase-theme-footer__label">{copy.localeLabel}</span>
          <div className="showcase-theme-footer__segment" role="group">
            <button
              type="button"
              className={cn(
                "showcase-theme-footer__btn",
                locale === "zh" && "showcase-theme-footer__btn--active",
              )}
              onClick={() => setLocale("zh")}
            >
              {copy.localeZh}
            </button>
            <button
              type="button"
              className={cn(
                "showcase-theme-footer__btn",
                locale === "en" && "showcase-theme-footer__btn--active",
              )}
              onClick={() => setLocale("en")}
            >
              {copy.localeEn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}