"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type ShowcaseAnchorItem = {
  id: string;
  label: string;
  depth?: number;
};

export function ShowcasePageAnchors({
  items,
  heading,
}: {
  items: ShowcaseAnchorItem[];
  heading?: string;
}) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const listRef = useRef<HTMLElement>(null);
  const linkRefs = useRef(new Map<string, HTMLElement>());
  const [indicator, setIndicator] = useState({ top: 0, height: 0, visible: false });

  const syncIndicator = useCallback((id: string) => {
    const link = linkRefs.current.get(id);
    if (!link) {
      setIndicator((s) => ({ ...s, visible: false }));
      return;
    }
    setIndicator({
      top: link.offsetTop,
      height: link.offsetHeight,
      visible: true,
    });
  }, []);

  useEffect(() => {
    const elements = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: [0, 0.1, 0.5] },
    );
    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    syncIndicator(activeId);
  }, [activeId, syncIndicator]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const ro = new ResizeObserver(() => syncIndicator(activeId));
    ro.observe(list);
    return () => ro.disconnect();
  }, [activeId, syncIndicator]);

  return (
    <aside className="tokens-showcase__anchors" aria-label="On this page">
      {heading ? (
        <span className="tokens-showcase__anchors-heading">{heading}</span>
      ) : null}
      <nav ref={listRef} className="tokens-showcase__anchors-nav">
        <div
          className={cn(
            "tokens-showcase__anchor-indicator",
            indicator.visible && "tokens-showcase__anchor-indicator--visible",
          )}
          style={{
            transform: `translateY(${indicator.top}px)`,
            height: `${indicator.height}px`,
          }}
          aria-hidden
        />
        {items.map((item) => (
          <a
            key={item.id}
            ref={(el) => {
              if (el) linkRefs.current.set(item.id, el);
              else linkRefs.current.delete(item.id);
            }}
            href={`#${item.id}`}
            className={cn(
              "tokens-showcase__anchor-link",
              item.depth === 2 && "tokens-showcase__anchor-link--nested",
              activeId === item.id && "tokens-showcase__anchor-link--active",
            )}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(item.id)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
              history.replaceState(null, "", `#${item.id}`);
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}