"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/eds/input";
import { cryptoIconUrl } from "@/lib/crypto-icon-url";
import { Search } from "lucide-react";

function matchSearch(name: string, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return name.toLowerCase().includes(q);
}

export function CryptoGallery({ names }: { names: string[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () => names.filter((name) => matchSearch(name, query)),
    [names, query],
  );

  return (
    <>
      <div className="components-gallery__search-row">
        <Input
          size="md"
          className="w-full max-w-md"
          placeholder="例如 eds-eth-ethereum"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          leadingIcon={<Search className="size-4 text-[var(--text-tertiary)]" />}
          clearable
          onClear={() => setQuery("")}
          aria-label="搜索币种图标"
        />
      </div>

      <section id="crypto-gallery" className="tokens-showcase__section scroll-mt-28">
        <div className="components-gallery__icon-grid">
          {filtered.map((name) => {
            const src = cryptoIconUrl(name);
            return (
              <div key={name} className="components-gallery__icon-cell">
                <span className="components-gallery__icon-visual">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" width={24} height={24} />
                </span>
                <span className="components-gallery__icon-name">{name}</span>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}