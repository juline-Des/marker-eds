import { findCatalogItem } from "@/data/components/navigation";
import {
  listShowcaseCryptoAssetNames,
  listShowcaseIconNames,
} from "@/lib/showcase-icon-inventory";
import { CryptoDoc } from "./crypto-doc";
import { IconsDoc } from "./icons-doc";
import {
  ButtonDocPage,
  InputDocPage,
  PlaceholderDocPage,
  SwitchDocPage,
  TagDocPage,
} from "./molecule-docs";
import { DividerDocPage } from "./divider-doc-page";
import { AvatarDoc } from "./avatar-doc";

export function ComponentDetail({ slug }: { slug: string }) {
  const entry = findCatalogItem(slug);

  switch (slug) {
    case "icons":
      return <IconsDoc names={listShowcaseIconNames()} />;
    case "crypto":
      return <CryptoDoc names={listShowcaseCryptoAssetNames()} />;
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
    case "avatar":
      return <AvatarDoc />;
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