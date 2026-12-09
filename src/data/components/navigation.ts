import {
  componentCatalog,
  defaultComponentSlug,
  type ComponentCatalogItem,
  type ComponentCatalogSection,
} from "./catalog";

export { defaultComponentSlug };

export type CatalogItemLocation = {
  section: ComponentCatalogSection;
  item: ComponentCatalogItem;
};

function iterItems(): CatalogItemLocation[] {
  const out: CatalogItemLocation[] = [];
  for (const section of componentCatalog) {
    if (section.items) {
      for (const item of section.items) {
        out.push({ section, item });
      }
    }
    if (section.groups) {
      for (const group of section.groups) {
        for (const item of group.items) {
          out.push({ section, item });
        }
      }
    }
  }
  return out;
}

export function findCatalogItem(slug: string): CatalogItemLocation | undefined {
  return iterItems().find((entry) => entry.item.slug === slug);
}

export function isValidComponentSlug(slug: string): boolean {
  return findCatalogItem(slug) !== undefined;
}

export function findSectionIdForSlug(slug: string): string | undefined {
  return findCatalogItem(slug)?.section.id;
}

export function componentHref(slug: string): string {
  return `/components/${slug}`;
}