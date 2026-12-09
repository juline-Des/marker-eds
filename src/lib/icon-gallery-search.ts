import descriptions from "@/data/icon-figma-descriptions.json";

type IconFigmaDescriptionEntry = {
  description: string;
  keywords: string[];
};

const iconFigmaDescriptionMap = descriptions as Record<
  string,
  IconFigmaDescriptionEntry
>;

export function matchIconGallerySearch(iconName: string, query: string): boolean {
  const rawQuery = query.trim();
  if (!rawQuery) return true;

  const normalizedQuery = rawQuery.toLowerCase();
  if (iconName.toLowerCase().includes(normalizedQuery)) return true;

  const entry = iconFigmaDescriptionMap[iconName];
  if (!entry) return false;

  if (entry.description.includes(rawQuery)) return true;

  return entry.keywords.some(
    (keyword) =>
      keyword.includes(rawQuery) ||
      keyword.toLowerCase().includes(normalizedQuery),
  );
}