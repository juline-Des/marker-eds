"use client";

import { useMemo } from "react";
import { matchIconGallerySearch } from "@/lib/icon-gallery-search";
import { edsIconPublicUrl } from "@/lib/showcase-crypto";

function ShowcaseStrokeIcon({ name }: { name: string }) {
  return (
    <span className="components-gallery__icon-visual">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={edsIconPublicUrl(name)} alt="" width={24} height={24} />
    </span>
  );
}

export function IconsGallery({
  names,
  query,
}: {
  names: string[];
  query: string;
}) {
  const filtered = useMemo(
    () => names.filter((name) => matchIconGallerySearch(name, query)),
    [names, query],
  );

  return (
    <section id="icons-gallery" className="tokens-showcase__section scroll-mt-28">
      {filtered.length === 0 ? (
        <p className="components-gallery__empty">没有匹配的图标。</p>
      ) : (
        <div className="components-gallery__icon-grid">
          {filtered.map((name) => (
            <div key={name} className="components-gallery__icon-cell">
              <ShowcaseStrokeIcon name={name} />
              <span className="components-gallery__icon-name">{name}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}