"use client";

import { useCallback, useEffect, useMemo, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import "@/styles/dev-inspect.css";

const PREVIEW_SELECTOR = ".cregis-app-preview";
const HOVER_ACCENT = "#6F4DFF";
const PINNED_ACCENT = "#FF308D";

type Box = { top: number; left: number; width: number; height: number };

type MapItem = Box & { role: "frame" | "padding" | "gap"; key: string };

type Selection = {
  element: Element;
  label: string;
  box: Box;
  sizeLabel: string;
  padding: { side: string; box: Box; label: string }[];
  gaps: { box: Box; label: string }[];
  styleSummary: { label: string; value: string }[];
};

function roundPx(value: number) {
  return Math.round(value * 10) / 10;
}

function toBox(rect: DOMRect): Box {
  return { top: rect.top, left: rect.left, width: rect.width, height: rect.height };
}

function px(value: string) {
  const n = Number.parseFloat(value);
  return Number.isFinite(n) ? n : 0;
}

function resolveLabel(el: Element): string {
  const name = el.getAttribute("data-name")?.trim();
  if (name) return name;
  const figma = el.getAttribute("data-figma-ref")?.trim();
  if (figma) return figma;
  return el.tagName.toLowerCase();
}

function isShellDebug(el: Element) {
  return Boolean(el.closest("[data-shell-debug-ui], .shell-debug-rail, .dev-inspect-panel"));
}

function pickFromPoint(x: number, y: number, preview: Element): Element | null {
  const stack = document.elementsFromPoint(x, y);
  for (const el of stack) {
    if (!(el instanceof Element)) continue;
    if (isShellDebug(el)) continue;
    if (el.closest(".dev-inspect-overlay")) continue;
    if (!preview.contains(el)) continue;
    if (el === preview) continue;
    return el;
  }
  return null;
}

function buildPadding(el: Element): Selection["padding"] {
  const rect = el.getBoundingClientRect();
  const style = getComputedStyle(el);
  const sides = [
    ["top", style.paddingTop],
    ["right", style.paddingRight],
    ["bottom", style.paddingBottom],
    ["left", style.paddingLeft],
  ] as const;
  const out: Selection["padding"] = [];
  for (const [side, raw] of sides) {
    const t = px(raw);
    if (t <= 0.5) continue;
    let box: Box;
    if (side === "top") box = { top: rect.top, left: rect.left, width: rect.width, height: t };
    else if (side === "bottom")
      box = { top: rect.bottom - t, left: rect.left, width: rect.width, height: t };
    else if (side === "left") box = { top: rect.top, left: rect.left, width: t, height: rect.height };
    else box = { top: rect.top, left: rect.right - t, width: t, height: rect.height };
    out.push({ side, box, label: `${roundPx(t)}px` });
  }
  return out;
}

function buildGaps(el: Element): Selection["gaps"] {
  const children = [...el.children].filter(
    (child): child is HTMLElement =>
      child instanceof HTMLElement && child.getBoundingClientRect().width > 0.5,
  );
  const sorted = children
    .map((child) => ({ child, rect: child.getBoundingClientRect() }))
    .sort((a, b) => (Math.abs(a.rect.top - b.rect.top) > 1 ? a.rect.top - b.rect.top : a.rect.left - b.rect.left));
  const gaps: Selection["gaps"] = [];
  for (let i = 0; i < sorted.length - 1; i += 1) {
    const cur = sorted[i];
    const next = sorted[i + 1];
    if (next.rect.top >= cur.rect.bottom - 0.5) {
      const d = next.rect.top - cur.rect.bottom;
      if (d > 0.5) {
        const left = Math.max(cur.rect.left, next.rect.left);
        const right = Math.min(cur.rect.right, next.rect.right);
        gaps.push({
          box: {
            top: cur.rect.bottom,
            left,
            width: Math.max(right - left, 1),
            height: d,
          },
          label: `${roundPx(d)}px`,
        });
      }
    } else if (next.rect.left >= cur.rect.right - 0.5) {
      const d = next.rect.left - cur.rect.right;
      if (d > 0.5) {
        const top = Math.max(cur.rect.top, next.rect.top);
        const bottom = Math.min(cur.rect.bottom, next.rect.bottom);
        gaps.push({
          box: {
            top,
            left: cur.rect.right,
            width: d,
            height: Math.max(bottom - top, 1),
          },
          label: `${roundPx(d)}px`,
        });
      }
    }
  }
  return gaps.slice(0, 12);
}

function buildSelection(el: Element): Selection {
  const rect = el.getBoundingClientRect();
  const style = getComputedStyle(el);
  return {
    element: el,
    label: resolveLabel(el),
    box: toBox(rect),
    sizeLabel: `${roundPx(rect.width)} × ${roundPx(rect.height)}`,
    padding: buildPadding(el),
    gaps: buildGaps(el),
    styleSummary: [
      { label: "尺寸", value: `${roundPx(rect.width)} × ${roundPx(rect.height)}` },
      { label: "padding", value: style.padding },
      { label: "margin", value: style.margin },
      { label: "gap", value: style.gap || "—" },
      { label: "display", value: style.display },
      { label: "font", value: `${style.fontSize} / ${style.lineHeight}` },
    ],
  };
}

function collectMapHosts(preview: Element): HTMLElement[] {
  const hosts: HTMLElement[] = [];
  const seen = new Set<Element>();
  const push = (el: Element | null) => {
    if (!(el instanceof HTMLElement) || seen.has(el)) return;
    if (isShellDebug(el) || el.closest(".dev-inspect-overlay")) return;
    const r = el.getBoundingClientRect();
    if (r.width < 20 || r.height < 14) return;
    seen.add(el);
    hosts.push(el);
  };

  for (const el of preview.querySelectorAll("[data-name], [data-figma-ref]")) {
    push(el);
  }
  // Structural layout hosts (flex/grid) fill gaps when data-name coverage is thin.
  for (const el of preview.querySelectorAll("div, section, header, main, nav, ul, li, article")) {
    if (hosts.length >= 220) break;
    if (!(el instanceof HTMLElement)) continue;
    const display = getComputedStyle(el).display;
    if (display !== "flex" && display !== "grid" && display !== "inline-flex") continue;
    push(el);
  }
  return hosts.slice(0, 220);
}

function collectMapItems(preview: Element): MapItem[] {
  const hosts = collectMapHosts(preview);
  const items: MapItem[] = [];
  let i = 0;
  for (const el of hosts) {
    const rect = el.getBoundingClientRect();
    items.push({ ...toBox(rect), role: "frame", key: `f-${i++}` });
    for (const pad of buildPadding(el).slice(0, 4)) {
      items.push({ ...pad.box, role: "padding", key: `p-${i++}` });
    }
    for (const gap of buildGaps(el).slice(0, 4)) {
      items.push({ ...gap.box, role: "gap", key: `g-${i++}` });
    }
  }
  return items;
}

function panelPosition(box: Box): CSSProperties {
  const width = 280;
  const margin = 12;
  let left = box.left + box.width + margin;
  if (left + width > window.innerWidth - margin) {
    left = Math.max(margin, box.left - width - margin);
  }
  let top = box.top;
  if (top + 280 > window.innerHeight - margin) {
    top = Math.max(margin, window.innerHeight - 300);
  }
  return { top, left };
}

/**
 * work-cregis-desktop Dev inspect（精简）：布局结构图 + 悬停/点选尺寸标注 + 详情面板。
 */
export function DevInspectOverlay({ active }: { active: boolean }) {
  const [mapItems, setMapItems] = useState<MapItem[]>([]);
  const [hover, setHover] = useState<Selection | null>(null);
  const [pinned, setPinned] = useState<Selection | null>(null);

  const clear = useCallback(() => {
    setHover(null);
    setPinned(null);
  }, []);

  const rebuildMap = useCallback(() => {
    const preview = document.querySelector(PREVIEW_SELECTOR);
    if (!preview) {
      setMapItems([]);
      return;
    }
    setMapItems(collectMapItems(preview));
  }, []);

  useEffect(() => {
    const preview = document.querySelector(PREVIEW_SELECTOR);
    if (!(preview instanceof HTMLElement)) return;
    if (active) {
      preview.setAttribute("data-dev-inspect-active", "");
      document.body.setAttribute("data-dev-inspect-active", "");
      rebuildMap();
    } else {
      preview.removeAttribute("data-dev-inspect-active");
      document.body.removeAttribute("data-dev-inspect-active");
      clear();
      setMapItems([]);
    }
  }, [active, rebuildMap, clear]);

  useEffect(() => {
    if (!active) return;

    const onMove = (event: PointerEvent) => {
      const preview = document.querySelector(PREVIEW_SELECTOR);
      if (!preview) return;
      if (isShellDebug(event.target as Element)) {
        setHover(null);
        return;
      }
      const picked = pickFromPoint(event.clientX, event.clientY, preview);
      if (!picked) {
        setHover(null);
        return;
      }
      if (pinned && picked === pinned.element) {
        setHover(null);
        return;
      }
      setHover(buildSelection(picked));
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (target instanceof Element && isShellDebug(target)) return;
      const preview = document.querySelector(PREVIEW_SELECTOR);
      if (!preview) return;
      if (!(target instanceof Element) || (!preview.contains(target) && target !== preview)) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      const picked = pickFromPoint(event.clientX, event.clientY, preview);
      if (!picked || picked === preview) {
        setPinned(null);
        return;
      }
      setPinned(buildSelection(picked));
      setHover(null);
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPinned(null);
    };

    const onScroll = () => {
      rebuildMap();
      setPinned((prev) => (prev ? buildSelection(prev.element) : null));
      setHover((prev) => (prev ? buildSelection(prev.element) : null));
    };

    document.addEventListener("pointermove", onMove, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("pointermove", onMove, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, [active, pinned, rebuildMap]);

  const showMap = active && !hover && !pinned;
  const activeChrome = pinned ?? hover;
  const accent = pinned ? PINNED_ACCENT : HOVER_ACCENT;

  const portal = useMemo(() => {
    if (typeof document === "undefined") return null;
    return document.body;
  }, []);

  if (!active || !portal) return null;

  return createPortal(
    <div className="dev-inspect-overlay" data-dev-inspect-overlay aria-hidden>
      {showMap
        ? mapItems.map((item) => (
            <div
              key={item.key}
              className={
                item.role === "padding"
                  ? "dev-inspect-overlay__map-padding"
                  : item.role === "gap"
                    ? "dev-inspect-overlay__map-gap"
                    : "dev-inspect-overlay__map-frame"
              }
              style={{
                top: item.top,
                left: item.left,
                width: item.width,
                height: item.height,
              }}
            />
          ))
        : null}

      {activeChrome ? (
        <>
          <div
            className="dev-inspect-overlay__selection"
            style={{
              top: activeChrome.box.top,
              left: activeChrome.box.left,
              width: activeChrome.box.width,
              height: activeChrome.box.height,
              ["--dev-inspect-accent" as string]: accent,
            }}
          >
            <span className="dev-inspect-overlay__label">{activeChrome.label}</span>
            <span className="dev-inspect-overlay__size">{activeChrome.sizeLabel}</span>
          </div>
          {activeChrome.padding.map((pad) => (
            <div
              key={`pad-${pad.side}`}
              className="dev-inspect-overlay__pad"
              style={{
                top: pad.box.top,
                left: pad.box.left,
                width: pad.box.width,
                height: pad.box.height,
              }}
            >
              <span className="dev-inspect-overlay__spacing-label">{pad.label}</span>
            </div>
          ))}
          {activeChrome.gaps.map((gap, index) => (
            <div
              key={`gap-${index}`}
              className="dev-inspect-overlay__gap"
              style={{
                top: gap.box.top,
                left: gap.box.left,
                width: gap.box.width,
                height: gap.box.height,
              }}
            >
              <span className="dev-inspect-overlay__spacing-label">{gap.label}</span>
            </div>
          ))}
        </>
      ) : null}

      {pinned ? (
        <aside
          className="dev-inspect-panel"
          data-dev-inspect-panel
          data-shell-debug-ui
          style={panelPosition(pinned.box)}
        >
          <div className="dev-inspect-panel__head">
            <p className="dev-inspect-panel__title">{pinned.label}</p>
            <button
              type="button"
              className="dev-inspect-panel__close"
              aria-label="关闭详情"
              onClick={() => setPinned(null)}
            >
              ×
            </button>
          </div>
          <div className="dev-inspect-panel__body">
            {pinned.styleSummary.map((row) => (
              <div key={row.label} className="dev-inspect-panel__row">
                <span className="dev-inspect-panel__row-label">{row.label}</span>
                <span className="dev-inspect-panel__row-value">{row.value}</span>
              </div>
            ))}
            <p className="dev-inspect-panel__hint">悬停其他元素可测间距 · 点击空白取消选中</p>
          </div>
        </aside>
      ) : null}
    </div>,
    portal,
  );
}
