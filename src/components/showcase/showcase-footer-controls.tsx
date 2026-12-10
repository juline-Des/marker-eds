"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { EdsMode } from "@/components/eds/theme-provider";
import { Button } from "@/components/eds/button";
import { Input } from "@/components/eds/input";
import {
  SHOWCASE_LOCALE_CATALOG,
  useShowcaseLocale,
  type ShowcaseCopy,
  type ShowcaseLocale,
} from "@/components/showcase/showcase-locale";
import { cn } from "@/lib/cn";
import { Search } from "lucide-react";

function themeToggleLabel(copy: ShowcaseCopy, mode: EdsMode): string {
  return mode === "light" ? copy.themeDark : copy.themeLight;
}

export function ShowcaseFooterControls({
  mode,
  setMode,
}: {
  mode: EdsMode;
  setMode: (m: EdsMode) => void;
}) {
  const { locale, setLocale, copy } = useShowcaseLocale();

  return (
    <div className="showcase-sidebar-footer__row">
      <div className="showcase-sidebar-footer__col">
        <Button
          type="button"
          className="showcase-footer-control-btn !text-[var(--eds-same-white)]"
          tone="sameWhite"
          variant="outline"
          size="md"
          onClick={() => setMode(mode === "light" ? "dark" : "light")}
        >
          {themeToggleLabel(copy, mode)}
        </Button>
      </div>
      <div className="showcase-sidebar-footer__col showcase-footer-locale">
        <LocalePopover locale={locale} setLocale={setLocale} copy={copy} />
      </div>
    </div>
  );
}

function LocalePopover({
  locale,
  setLocale,
  copy,
}: {
  locale: ShowcaseLocale;
  setLocale: (l: ShowcaseLocale) => void;
  copy: ShowcaseCopy;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const active = SHOWCASE_LOCALE_CATALOG.find((e) => e.id === locale);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SHOWCASE_LOCALE_CATALOG;
    return SHOWCASE_LOCALE_CATALOG.filter((entry) => {
      const haystack = [
        entry.id,
        entry.shortCode,
        entry.nativeLabel,
        entry.secondaryLabel(locale),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, locale]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="showcase-footer-locale__root" ref={rootRef}>
      <Button
        type="button"
        className={cn(
          "showcase-footer-control-btn !text-[var(--eds-same-white)]",
          open && "ring-1 ring-white/30",
        )}
        tone="sameWhite"
        variant="outline"
        size="md"
        aria-label={copy.localeLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{active?.shortCode ?? "CN"}</span>
      </Button>

      {open ? (
        <div
          className="showcase-footer-locale__panel motion-ease is-paint-fade"
          role="presentation"
        >
          <div className="showcase-footer-locale__search">
            <Input
              size="sm"
              className="w-full"
              placeholder={copy.localeSearchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              leadingIcon={<Search className="size-3.5 text-[var(--text-tertiary)]" />}
              clearable
              onClear={() => setQuery("")}
              aria-label={copy.localeSearchPlaceholder}
            />
          </div>
          <ul
            className="showcase-footer-locale__list"
            role="listbox"
            id={listId}
            aria-label={copy.localeLabel}
          >
            {filtered.map((entry) => (
              <li key={entry.id} role="none">
                <button
                  type="button"
                  role="option"
                  aria-selected={locale === entry.id}
                  className={cn(
                    "showcase-footer-locale__option",
                    locale === entry.id && "showcase-footer-locale__option--selected",
                  )}
                  onClick={() => {
                    setLocale(entry.id);
                    setQuery("");
                    setOpen(false);
                  }}
                >
                  <span className="showcase-footer-locale__option-primary">
                    {entry.nativeLabel}
                  </span>
                  <span className="showcase-footer-locale__option-secondary">
                    {entry.secondaryLabel(locale)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}