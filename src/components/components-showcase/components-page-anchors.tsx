"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  findCatalogChildPage,
  findCatalogFamilySlug,
  findCatalogItem,
  getCatalogChildPageSlug,
} from "@/data/components/navigation";
import type { CatalogChildItem } from "@/data/components/catalog";
import {
  isShowcaseScenesSectionChild,
  resolveShowcasePageComponentTag,
} from "@/data/components/showcase-page-meta";
import { cn } from "@/lib/cn";

type NavLink = {
  id: string;
  href: string;
  primary: string;
  secondary?: string;
};

function familyScopedChildren(familySlug: string): CatalogChildItem[] {
  const entry = findCatalogItem(familySlug);
  return entry?.item.children ?? [];
}

function splitBodyAndScenes(children: CatalogChildItem[]) {
  const sectionIndex = children.findIndex((c) => c.navSection);
  if (sectionIndex < 0) {
    return { body: children, scenes: [] as CatalogChildItem[] };
  }
  return {
    body: children.slice(0, sectionIndex),
    scenes: children.slice(sectionIndex + 1),
  };
}

function buildNavLinks(children: CatalogChildItem[]): NavLink[] {
  const links: NavLink[] = [];
  for (const child of children) {
    if (!child.standalonePage) continue;
    const pageSlug = getCatalogChildPageSlug(child);
    if (isShowcaseScenesSectionChild(child)) {
      const tag = resolveShowcasePageComponentTag(pageSlug);
      if (tag) {
        links.push({
          id: pageSlug,
          href: `/components/${pageSlug}`,
          primary: tag,
          secondary: child.label,
        });
      }
    } else {
      links.push({
        id: pageSlug,
        href: `/components/${pageSlug}`,
        primary: resolveShowcasePageComponentTag(pageSlug) ?? child.label,
      });
    }
  }
  return links;
}

function AnchorNavBlock({
  links,
  activeNavId,
}: {
  links: NavLink[];
  activeNavId: string;
}) {
  const listRef = useRef<HTMLElement>(null);
  const linkRefs = useRef(new Map<string, HTMLElement>());
  const [indicator, setIndicator] = useState({
    top: 0,
    height: 0,
    visible: false,
  });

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

  const activeInBlock = links.some((l) => l.id === activeNavId);

  useEffect(() => {
    if (activeInBlock) syncIndicator(activeNavId);
    else setIndicator((s) => ({ ...s, visible: false }));
  }, [activeNavId, activeInBlock, links, syncIndicator]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const ro = new ResizeObserver(() => {
      if (activeInBlock) syncIndicator(activeNavId);
    });
    ro.observe(list);
    return () => ro.disconnect();
  }, [activeInBlock, activeNavId, syncIndicator]);

  return (
    <nav ref={listRef} className="components-page-anchors__nav">
      <div
        className={cn(
          "components-page-anchors__indicator",
          indicator.visible && "components-page-anchors__indicator--visible",
        )}
        style={{
          transform: `translateY(${indicator.top}px)`,
          height: `${indicator.height}px`,
        }}
        aria-hidden
      />
      {links.map((link) => {
        const isActive = activeNavId === link.id;
        return (
          <Link
            key={link.href}
            href={link.href}
            ref={(el) => {
              if (el) linkRefs.current.set(link.id, el);
              else linkRefs.current.delete(link.id);
            }}
            className={cn(
              "components-page-anchors__link",
              link.secondary && "components-page-anchors__link--scene",
              isActive && "components-page-anchors__link--active",
            )}
          >
            {link.secondary ? (
              <span className="components-page-anchors__link-stack">
                <span>{link.primary}</span>
                <span className="components-page-anchors__link-secondary">
                  {link.secondary}
                </span>
              </span>
            ) : (
              link.primary
            )}
          </Link>
        );
      })}
    </nav>
  );
}

export function ComponentsPageAnchors() {
  const pathname = usePathname();
  const activeSlug =
    pathname.match(/^\/components\/([^/]+)/)?.[1] ?? "icons";
  const familySlug = findCatalogFamilySlug(activeSlug);
  const children = familyScopedChildren(familySlug);
  const { body, scenes } = useMemo(
    () => splitBodyAndScenes(children),
    [children],
  );

  const bodyLinks = useMemo(() => buildNavLinks(body), [body]);
  const sceneLinks = useMemo(() => buildNavLinks(scenes), [scenes]);

  const activeNavId = useMemo(() => {
    const childPage = findCatalogChildPage(activeSlug);
    if (childPage) return getCatalogChildPageSlug(childPage.child);
    return activeSlug;
  }, [activeSlug]);

  if (!bodyLinks.length && !sceneLinks.length) {
    return null;
  }

  return (
    <aside
      className="components-page-anchors tokens-showcase__anchors"
      aria-label="Components navigation"
    >
      {bodyLinks.length ? (
        <div className="components-page-anchors__block">
          <span className="components-page-anchors__heading">本体</span>
          <AnchorNavBlock links={bodyLinks} activeNavId={activeNavId} />
        </div>
      ) : null}
      {sceneLinks.length ? (
        <div className="components-page-anchors__block">
          <span className="components-page-anchors__heading">场景化</span>
          <AnchorNavBlock links={sceneLinks} activeNavId={activeNavId} />
        </div>
      ) : null}
    </aside>
  );
}