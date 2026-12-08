"use client";

import { ShowcasePageAnchors } from "@/components/showcase/showcase-page-anchors";
import {
  ShowcasePageHeader,
  ShowcaseWithAnchors,
} from "@/components/showcase/showcase-page-header";
import { useShowcaseLocale } from "@/components/showcase/showcase-locale";
import { galleryAnchorItems } from "@/components/gallery/doc-shell";
import "@/styles/tokens-showcase.css";

export function GalleryChrome({ children }: { children: React.ReactNode }) {
  const { copy } = useShowcaseLocale();

  return (
    <ShowcaseWithAnchors
      anchors={<ShowcasePageAnchors items={galleryAnchorItems} />}
    >
      <ShowcasePageHeader title={copy.componentsTitle} lead={copy.componentsLead} />
      {children}
    </ShowcaseWithAnchors>
  );
}