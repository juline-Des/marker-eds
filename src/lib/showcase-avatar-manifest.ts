import avatarManifest from "@/data/figma/showcase-avatar.json";

export type AvatarManifestItem = {
  name: string;
  description: string;
};

export type AvatarManifestSection = {
  id: string;
  name: string;
  figmaNodeId: string;
  items: AvatarManifestItem[];
};

export const showcaseAvatarPageNodeId = avatarManifest.pageNodeId;
export const showcaseAvatarPageName = avatarManifest.pageName;

export const showcaseAvatarSections: AvatarManifestSection[] =
  avatarManifest.sections;

export function showcaseAvatarManifestCount(): number {
  return showcaseAvatarSections.reduce(
    (sum, section) => sum + section.items.length,
    0,
  );
}

export function listShowcaseAvatarItems(): AvatarManifestItem[] {
  return showcaseAvatarSections.flatMap((section) => section.items);
}

export function isWeb3AvatarName(name: string): boolean {
  return name.startsWith("web3-avatar-");
}

export function web3AvatarMonogram(name: string): string {
  const match = name.match(/web3-avatar-(\d+)$/);
  if (!match) return "?";
  const n = Number.parseInt(match[1], 10);
  if (n <= 0) return "?";
  return String((n - 1) % 10);
}

/** Preferred public URL; web3 assets use `public/eds/avatar`, eds-* use `public/eds/icons`. */
export function avatarAssetPublicUrl(name: string): string {
  if (isWeb3AvatarName(name)) {
    return `/eds/avatar/${encodeURIComponent(`${name}.svg`)}`;
  }
  return `/eds/icons/${encodeURIComponent(`${name}.svg`)}`;
}