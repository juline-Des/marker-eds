/**
 * Runtime inventory from `public/eds/*` (populated via `npm run sync:showcase-assets`
 * from eds-desktop packages/components/src/atoms).
 */
import { readdirSync } from "node:fs";
import path from "node:path";

function listSvgBasenames(relativeDir: string): string[] {
  const dir = path.join(process.cwd(), "public", relativeDir);
  return readdirSync(dir)
    .filter((name) => name.endsWith(".svg"))
    .map((name) => name.replace(/\.svg$/i, ""))
    .sort((a, b) => a.localeCompare(b));
}

export function listShowcaseIconNames(): string[] {
  return listSvgBasenames("eds/icons");
}

export function listShowcaseCryptoAssetNames(): string[] {
  return listSvgBasenames("eds/crypto");
}