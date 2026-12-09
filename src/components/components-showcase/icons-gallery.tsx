"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/eds/input";
import { Search } from "lucide-react";

function matchIconSearch(name: string, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return name.toLowerCase().includes(q);
}

function ShowcaseStrokeIcon({ name }: { name: string }) {
  return (
    <span className="components-gallery__icon-visual">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/eds/icons/${name}.svg`} alt="" width={24} height={24} />
    </span>
  );
}

export function IconsGallery({ names }: { names: string[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () => names.filter((name) => matchIconSearch(name, query)),
    [names, query],
  );

  return (
  <>
      <div className="components-gallery__search-row">
        <Input
          size="md"
          className="w-full max-w-md"
          placeholder="例如 eds-add 或 锁"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          leadingIcon={<Search className="size-4 text-[var(--text-tertiary)]" />}
          clearable
          onClear={() => setQuery("")}
          aria-label="搜索图标"
        />
      </div>

      <section id="icons-gallery" className="tokens-showcase__section scroll-mt-28">
        <div className="components-gallery__icon-grid">
          {filtered.map((name) => (
            <div key={name} className="components-gallery__icon-cell">
              <ShowcaseStrokeIcon name={name} />
              <span className="components-gallery__icon-name">{name}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}