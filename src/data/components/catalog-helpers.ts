import type { CatalogChildItem } from "./catalog";

export function catalogBody(
  id: string,
  label: string,
  pageSlug?: string,
): CatalogChildItem {
  return { id, label, standalonePage: true, pageSlug: pageSlug ?? id };
}

export function catalogScenesSection(id: string): CatalogChildItem {
  return { id, label: "Scenes", navSection: true };
}

export function catalogScene(
  id: string,
  label: string,
  scenesSectionId: string,
  pageSlug?: string,
): CatalogChildItem {
  return {
    id,
    label,
    navParent: scenesSectionId,
    standalonePage: true,
    pageSlug: pageSlug ?? id,
  };
}

export function catalogFamilyBodyAndScenes(
  body: CatalogChildItem,
  scenesSectionId: string,
  scenes: Array<{ id: string; label: string; pageSlug?: string }>,
): CatalogChildItem[] {
  return [
    body,
    catalogScenesSection(scenesSectionId),
    ...scenes.map((scene) =>
      catalogScene(scene.id, scene.label, scenesSectionId, scene.pageSlug),
    ),
  ];
}