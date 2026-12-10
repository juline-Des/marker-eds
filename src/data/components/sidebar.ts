import { isZhFamilyLocale } from "@/components/showcase/showcase-locale";
import type { ShowcaseLocale } from "@/components/showcase/showcase-locale";
import {
  componentCatalog,
  type ComponentCatalogItem,
  type ComponentCatalogSection,
} from "./catalog";
import { familyComponentHref } from "./navigation";

export type ComponentsSidebarFamily = {
  id: string;
  label: string;
  href: string;
};

export type ComponentsSidebarGroup = {
  id: string;
  label: string;
  families: ComponentsSidebarFamily[];
};

export type ComponentsSidebarSection = {
  id: string;
  label: string;
  families?: ComponentsSidebarFamily[];
  groups?: ComponentsSidebarGroup[];
};

function mapItem(
  item: ComponentCatalogItem,
  locale: ShowcaseLocale,
): ComponentsSidebarFamily {
  const label =
    !isZhFamilyLocale(locale) && item.labelEn ? item.labelEn : item.label;
  return {
    id: item.slug,
    label,
    href: familyComponentHref(item),
  };
}

export function buildComponentsSidebarSections(
  locale: ShowcaseLocale,
): ComponentsSidebarSection[] {
  return componentCatalog.map((section: ComponentCatalogSection) => {
    const label = isZhFamilyLocale(locale) ? section.label : section.labelEn;

    if (section.groups?.length) {
      return {
        id: section.id,
        label,
        groups: section.groups.map((group) => ({
          id: group.id,
          label:
            isZhFamilyLocale(locale) || !group.labelEn ? group.label : group.labelEn,
          families: group.items.map((item) => mapItem(item, locale)),
        })),
      };
    }

    return {
      id: section.id,
      label,
      families: (section.items ?? []).map((item) => mapItem(item, locale)),
    };
  });
}