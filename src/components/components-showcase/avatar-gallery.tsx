"use client";

import { useMemo } from "react";
import { Avatar } from "@/components/eds/avatar";
import { Text } from "@/components/eds/typography";
import type {
  AvatarManifestItem,
  AvatarManifestSection,
} from "@/lib/showcase-avatar-manifest";

function matchAvatarSearch(item: AvatarManifestItem, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (item.name.toLowerCase().includes(q)) return true;
  return item.description.toLowerCase().includes(q);
}

export function AvatarGallery({
  sections,
  query,
}: {
  sections: AvatarManifestSection[];
  query: string;
}) {
  const filteredSections = useMemo(() => {
    return sections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => matchAvatarSearch(item, query)),
      }))
      .filter((section) => section.items.length > 0);
  }, [sections, query]);

  if (filteredSections.length === 0) {
    return (
      <p className="components-gallery__empty">没有匹配的头像资产。</p>
    );
  }

  return (
    <div className="components-gallery__avatar-sections">
      {filteredSections.map((section) => (
        <section
          key={section.id}
          id={`avatar-section-${section.id}`}
          className="tokens-showcase__section scroll-mt-28"
        >
          <h2 className="tokens-showcase__section-title">{section.name}</h2>
          <p className="components-gallery__avatar-section-meta">
            Figma{" "}
            <code className="font-mono text-[12px]">{section.figmaNodeId}</code>
          </p>
          <div className="components-gallery__icon-grid">
            {section.items.map((item) => (
              <div key={item.name} className="components-gallery__icon-cell">
                <span className="components-gallery__avatar-visual">
                  <Avatar name={item.name} size="2xl" />
                </span>
                <span className="components-gallery__icon-name">{item.name}</span>
                <Text
                  variant="footnote"
                  as="span"
                  className="components-gallery__avatar-desc"
                >
                  {item.description}
                </Text>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}