"use client";

import { useMemo, useState } from "react";
import { AtomsGallerySearch } from "@/components/components-showcase/atoms-gallery-search";
import { ComponentsDocLayout } from "@/components/components-showcase/components-doc-layout";
import { IconsGallery } from "@/components/components-showcase/icons-gallery";
import {
  ATOMS_GALLERY_SEARCH_PLACEHOLDER,
  getIconsPageLead,
} from "@/lib/showcase-atoms-copy";
import { showcaseIconManifestCount } from "@/lib/showcase-figma-manifest";

export function IconsDoc({ names }: { names: string[] }) {
  const [query, setQuery] = useState("");

  const lead = useMemo(
    () => getIconsPageLead(names.length, showcaseIconManifestCount()),
    [names.length],
  );

  return (
    <ComponentsDocLayout
      title="Icon"
      lead={lead}
      afterLead={
        <AtomsGallerySearch
          placeholder={ATOMS_GALLERY_SEARCH_PLACEHOLDER.icons}
          value={query}
          onChange={setQuery}
          ariaLabel="搜索图标"
        />
      }
    >
      <IconsGallery names={names} query={query} />
    </ComponentsDocLayout>
  );
}