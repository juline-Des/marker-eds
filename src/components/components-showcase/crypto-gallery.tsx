"use client";

import { useMemo } from "react";
import { Tag } from "@/components/eds/tag";
import {
  cryptoIconPublicUrl,
  formatCryptoDisplayName,
  resolveCryptoAssetKind,
  type CryptoAssetKind,
} from "@/lib/showcase-crypto";

function matchCryptoSearch(name: string, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (name.toLowerCase().includes(q)) return true;
  return formatCryptoDisplayName(name).toLowerCase().includes(q);
}

export function CryptoGallery({
  names,
  query,
  kind,
}: {
  names: string[];
  query: string;
  kind: CryptoAssetKind;
}) {
  const filtered = useMemo(
    () =>
      names.filter((name) => {
        if (resolveCryptoAssetKind(name) !== kind) return false;
        return matchCryptoSearch(name, query);
      }),
    [names, query, kind],
  );

  return (
    <section id="crypto-gallery" className="tokens-showcase__section scroll-mt-28">
      {filtered.length === 0 ? (
        <p className="components-gallery__empty">没有匹配的资产图标。</p>
      ) : (
        <div className="components-gallery__icon-grid">
          {filtered.map((name) => {
            const entryKind = resolveCryptoAssetKind(name);
            const src = cryptoIconPublicUrl(name);
            return (
              <div key={name} className="components-gallery__icon-cell">
                <Tag
                  size="sm"
                  style="subtle"
                  intent={entryKind === "Crypto" ? "brand" : "neutral"}
                  className="components-gallery__kind-tag"
                >
                  {entryKind}
                </Tag>
                <span className="components-gallery__crypto-visual">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" width={32} height={32} />
                </span>
                <span className="components-gallery__icon-name">
                  {formatCryptoDisplayName(name)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}