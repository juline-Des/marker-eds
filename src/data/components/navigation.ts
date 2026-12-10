import {
  componentCatalog,
  defaultComponentSlug,
  type CatalogChildItem,
  type ComponentCatalogItem,
  type ComponentCatalogSection,
} from "./catalog";

export { defaultComponentSlug };

export type CatalogItemLocation = {
  section: ComponentCatalogSection;
  item: ComponentCatalogItem;
};

export type CatalogChildPageLocation = {
  parent: CatalogItemLocation;
  child: CatalogChildItem;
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

export function getCatalogChildPageSlug(child: CatalogChildItem): string {
  return child.pageSlug ?? child.id;
}

export function findCatalogChildPage(
  slug: string,
): CatalogChildPageLocation | undefined {
  for (const parent of iterItems()) {
    for (const child of parent.item.children ?? []) {
      if (getCatalogChildPageSlug(child) === slug) {
        return { parent, child };
      }
    }
  }
  return undefined;
}

export function findCatalogItem(slug: string): CatalogItemLocation | undefined {
  return iterItems().find((entry) => entry.item.slug === slug);
}

export function moleculeUsesChildPages(item: ComponentCatalogItem): boolean {
  return (item.children ?? []).some((child) => child.standalonePage);
}

export function getMoleculeLandingPageSlug(item: ComponentCatalogItem): string {
  const body = item.children?.find(
    (child) =>
      child.standalonePage &&
      !child.navParent &&
      !child.navSection,
  );
  if (body) return getCatalogChildPageSlug(body);

  const firstPage = item.children?.find((child) => child.standalonePage);
  if (firstPage) return getCatalogChildPageSlug(firstPage);

  return item.slug;
}

export function findCatalogFamilySlug(activeSlug: string): string {
  const child = findCatalogChildPage(activeSlug);
  if (child) return child.parent.item.slug;
  const entry = findCatalogItem(activeSlug);
  if (entry && moleculeUsesChildPages(entry.item)) return entry.item.slug;
  return activeSlug;
}

export function isValidComponentSlug(slug: string): boolean {
  if (findCatalogItem(slug)) return true;
  return findCatalogChildPage(slug) !== undefined;
}

export function findSectionIdForSlug(slug: string): string | undefined {
  const child = findCatalogChildPage(slug);
  if (child) return child.parent.section.id;
  return findCatalogItem(slug)?.section.id;
}

export function componentHref(slug: string): string {
  return `/components/${slug}`;
}

export function familyComponentHref(item: ComponentCatalogItem): string {
  if (moleculeUsesChildPages(item)) {
    return componentHref(getMoleculeLandingPageSlug(item));
  }
  return componentHref(item.slug);
}

export function listAllComponentRouteSlugs(): string[] {
  const slugs: string[] = [];
  for (const { item } of iterItems()) {
    if (item.children?.length) {
      for (const child of item.children) {
        if (child.standalonePage) {
          slugs.push(getCatalogChildPageSlug(child));
        }
      }
    } else {
      slugs.push(item.slug);
    }
  }
  return slugs;
}