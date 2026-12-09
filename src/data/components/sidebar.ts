import { isZhFamilyLocale } from "@/components/showcase/showcase-locale";
import type { ShowcaseLocale } from "@/components/showcase/showcase-locale";
import {
  componentCatalog,
  type ComponentCatalogItem,
  type ComponentCatalogSection,
} from "./catalog";
import { componentHref } from "./navigation";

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

function mapItem(item: ComponentCatalogItem): ComponentsSidebarFamily {
  return {
    id: item.slug,
    label: item.label,
    href: componentHref(item.slug),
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
          label: group.label,
          families: group.items.map(mapItem),
        })),
      };
    }

    return {
      id: section.id,
      label,
      families: (section.items ?? []).map(mapItem),
    };
  });
}