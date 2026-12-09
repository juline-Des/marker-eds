"use client";

import { useMemo, useState } from "react";
import { AtomsGallerySearch } from "@/components/components-showcase/atoms-gallery-search";
import { ComponentsDocLayout } from "@/components/components-showcase/components-doc-layout";
import { CryptoGallery } from "@/components/components-showcase/crypto-gallery";
import { GalleryKindSegmented } from "@/components/components-showcase/gallery-kind-segmented";
import {
  ATOMS_GALLERY_SEARCH_PLACEHOLDER,
  CRYPTO_GALLERY_KIND_LABELS,
  getCryptoPageLead,
} from "@/lib/showcase-atoms-copy";
import { showcaseCryptoManifestCount } from "@/lib/showcase-figma-manifest";
import type { CryptoAssetKind } from "@/lib/showcase-crypto";

const KIND_BY_INDEX: [CryptoAssetKind, CryptoAssetKind] = ["Network", "Crypto"];

export function CryptoDoc({ names }: { names: string[] }) {
  const [query, setQuery] = useState("");
  const [kindIndex, setKindIndex] = useState<0 | 1>(1);

  const lead = useMemo(
    () => getCryptoPageLead(names.length, showcaseCryptoManifestCount()),
    [names.length],
  );
  const activeKind = KIND_BY_INDEX[kindIndex];

  return (
    <ComponentsDocLayout
      title="Crypto"
      lead={lead}
      afterTitle={
        <GalleryKindSegmented
          labels={[
            CRYPTO_GALLERY_KIND_LABELS.network,
            CRYPTO_GALLERY_KIND_LABELS.crypto,
          ]}
          index={kindIndex}
          onChange={setKindIndex}
        />
      }
      afterLead={
        <AtomsGallerySearch
          placeholder={ATOMS_GALLERY_SEARCH_PLACEHOLDER.crypto}
          value={query}
          onChange={setQuery}
          ariaLabel="搜索币种或网络图标"
        />
      }
    >
      <CryptoGallery names={names} query={query} kind={activeKind} />
    </ComponentsDocLayout>
  );
}