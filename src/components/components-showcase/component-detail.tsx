import { findCatalogItem } from "@/data/components/navigation";
import {
  listShowcaseCryptoAssetNames,
  listShowcaseIconNames,
} from "@/lib/showcase-icon-inventory";
import { ComponentsDocLayout } from "./components-doc-layout";
import { CryptoGallery } from "./crypto-gallery";
import { IconsGallery } from "./icons-gallery";
import {
  ButtonDocPage,
  InputDocPage,
  PlaceholderDocPage,
  SwitchDocPage,
  TagDocPage,
} from "./molecule-docs";
import { DividerDocPage } from "./divider-doc-page";

function iconsLead(count: number): string {
  return `共 ${count} 个图标；name 与 public/eds/icons/*.svg 文件名一致（不含 .svg）。`;
}

function cryptoLead(count: number): string {
  return `共 ${count} 个资产图标；文件名与 public/eds/crypto/*.svg 一致。`;
}

export function ComponentDetail({ slug }: { slug: string }) {
  const entry = findCatalogItem(slug);

  switch (slug) {
    case "icons": {
      const names = listShowcaseIconNames();
      return (
        <ComponentsDocLayout title="Icon" lead={iconsLead(names.length)}>
          <IconsGallery names={names} />
        </ComponentsDocLayout>
      );
    }
    case "crypto": {
      const names = listShowcaseCryptoAssetNames();
      return (
        <ComponentsDocLayout title="Crypto" lead={cryptoLead(names.length)}>
          <CryptoGallery names={names} />
        </ComponentsDocLayout>
      );
    }
    case "button":
      return <ButtonDocPage />;
    case "input":
      return <InputDocPage />;
    case "tag":
      return <TagDocPage />;
    case "switch":
      return <SwitchDocPage />;
    case "divider":
      return <DividerDocPage />;
    case "layout":
      return (
        <PlaceholderDocPage
          title="Layout"
          lead={entry?.item.description}
          demoHref="/cregis-earn"
          demoLabel="Layout@Cregis 示例（/cregis-earn）"
        />
      );
    default:
      return (
        <PlaceholderDocPage
          title={entry?.item.label ?? slug}
          lead={entry?.item.description}
        />
      );
  }
}