/**
 * Showcase inventories — **Figma is source of truth** (`src/data/figma/showcase-*.json`).
 * SVG files live under `public/eds/icons` and `public/eds/crypto`.
 * Regenerate inventories via Figma MCP / `scripts/sync-figma-showcase-inventory.mjs`.
 * Bulk SVG backfill from eds-desktop: `npm run sync:showcase-assets`.
 */
import { existsSync } from "node:fs";
import path from "node:path";
import {
  showcaseCryptoManifestNames,
  showcaseIconManifestNames,
} from "@/lib/showcase-figma-manifest";

function publicSvgExists(relativeDir: "eds/icons" | "eds/crypto", basename: string) {
  const file = path.join(process.cwd(), "public", relativeDir, `${basename}.svg`);
  return existsSync(file);
}

export function listShowcaseIconNames(): string[] {
  return showcaseIconManifestNames.filter((name) =>
    publicSvgExists("eds/icons", name),
  );
}

export function listShowcaseCryptoAssetNames(): string[] {
  return showcaseCryptoManifestNames.filter((name) =>
    publicSvgExists("eds/crypto", name),
  );
}

export {
  showcaseCryptoManifestCount,
  showcaseIconManifestCount,
} from "@/lib/showcase-figma-manifest";