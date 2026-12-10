import { existsSync } from "node:fs";
import path from "node:path";
import {
  listShowcaseAvatarItems,
  type AvatarManifestItem,
} from "@/lib/showcase-avatar-manifest";

function publicAvatarSvgExists(basename: string): boolean {
  for (const relativeDir of ["eds/avatar", "eds/icons"] as const) {
    const file = path.join(
      process.cwd(),
      "public",
      relativeDir,
      `${basename}.svg`,
    );
    if (existsSync(file)) return true;
  }
  return false;
}

export function listShowcaseAvatarItemsWithSvg(): AvatarManifestItem[] {
  return listShowcaseAvatarItems().filter((item) =>
    publicAvatarSvgExists(item.name),
  );
}

export function countShowcaseAvatarItemsWithSvg(): number {
  return listShowcaseAvatarItemsWithSvg().length;
}