import {
  findCatalogChildPage,
  findCatalogItem,
} from "@/data/components/navigation";
import { resolveShowcasePageComponentTag } from "@/data/components/showcase-page-meta";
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
import {
  ContainerDocPage,
  DataListDocPage,
  NavBarDocPage,
  TextareaDocPage,
} from "./figma-template-doc-pages";

export function ComponentDetail({ slug }: { slug: string }) {
  const childPage = findCatalogChildPage(slug);
  const entry = findCatalogItem(slug);
  const pageTitle =
    resolveShowcasePageComponentTag(slug) ??
    entry?.item.label ??
    childPage?.child.label ??
    slug;
  const pageLead =
    childPage?.parent.item.description ?? entry?.item.description;

  switch (slug) {
    case "icons":
      return <IconsDoc names={listShowcaseIconNames()} />;
    case "crypto":
      return <CryptoDoc names={listShowcaseCryptoAssetNames()} />;
    case "button":
      return <ButtonDocPage />;
    case "input-input":
      return <InputDocPage />;
    case "tag":
      return <TagDocPage />;
    case "switch":
      return <SwitchDocPage />;
    case "divider":
      return <DividerDocPage />;
    case "avatar":
      return <AvatarDoc />;
    case "textarea":
      return <TextareaDocPage />;
    case "nav-bar":
      return <NavBarDocPage />;
    case "container":
      return <ContainerDocPage />;
    case "data-list":
      return <DataListDocPage />;
    case "layout":
      return (
        <PlaceholderDocPage
          title="Layout"
          lead={entry?.item.description}
          demoHref="/cregis-earn"
          demoLabel="Layout@Cregis 示例（/cregis-earn）"
        />
      );
    case "input-combo-input":
    case "input-verify-input":
    case "input-search":
    case "input-amount-input":
      return (
        <PlaceholderDocPage
          title={pageTitle}
          lead={pageLead}
        />
      );
    default:
      return (
        <PlaceholderDocPage
          title={pageTitle}
          lead={pageLead}
        />
      );
  }
}