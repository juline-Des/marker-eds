"use client";

import { ShowcaseWithAnchors } from "@/components/showcase/showcase-page-header";
import { ComponentsPageAnchors } from "@/components/components-showcase/components-page-anchors";
import {
  findCatalogFamilySlug,
  findCatalogItem,
  moleculeUsesChildPages,
} from "@/data/components/navigation";

export function ComponentsDocChrome({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  const familySlug = findCatalogFamilySlug(slug);
  const familyItem = findCatalogItem(familySlug)?.item;
  const showAnchors = Boolean(
    familyItem && moleculeUsesChildPages(familyItem),
  );

  if (!showAnchors) {
    return <>{children}</>;
  }

  return (
    <ShowcaseWithAnchors anchors={<ComponentsPageAnchors />}>
      {children}
    </ShowcaseWithAnchors>
  );
}