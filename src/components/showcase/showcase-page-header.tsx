"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export function ShowcasePageHeader({
  title,
  lead,
}: {
  title: string;
  lead?: React.ReactNode;
}) {
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const scrollRoot =
      headerRef.current?.closest(".showcase-content__scroll") ?? null;

    const onScroll = () => {
      const top = scrollRoot ? scrollRoot.scrollTop : window.scrollY;
      setScrolled(top > 4);
    };

    onScroll();
    if (scrollRoot) {
      scrollRoot.addEventListener("scroll", onScroll, { passive: true });
      return () => scrollRoot.removeEventListener("scroll", onScroll);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      className={cn(
        "tokens-showcase__header",
        scrolled && "tokens-showcase__header--scrolled",
      )}
    >
      <div className="tokens-showcase__title-row">
        <h1 className="tokens-showcase__title">{title}</h1>
      </div>
      {lead ? <p className="tokens-showcase__lead">{lead}</p> : null}
    </header>
  );
}

export function ShowcaseWithAnchors({
  children,
  anchors,
}: {
  children: React.ReactNode;
  anchors: React.ReactNode;
}) {
  return (
    <div className="showcase-with-anchors tokens-showcase">
      <div className="showcase-inner-page">{children}</div>
      {anchors}
    </div>
  );
}