/**
 * Validate Figma-driven showcase inventories against public SVG files.
 *
 * Source JSON (updated from Figma file mus0EYqhAdkrRaP9BpTv34):
 *   src/data/figma/showcase-icons.json   — AH + AK + AJ eds/cds components
 *   src/data/figma/showcase-crypto.json  — AI - Crypto instances/components
 *
 * Export missing SVGs via Figma MCP (use_figma exportAsync) or design handoff;
 * optionally bulk-backfill unrelated assets from eds-desktop:
 *   npm run sync:showcase-assets
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

function loadJson(rel) {
  return JSON.parse(readFileSync(path.join(ROOT, rel), "utf8"));
}

function check(manifest, publicSubdir) {
  const missing = [];
  for (const name of manifest.names) {
    const file = path.join(ROOT, "public", publicSubdir, `${name}.svg`);
    if (!existsSync(file)) missing.push(name);
  }
  return missing;
}

const icons = loadJson("src/data/figma/showcase-icons.json");
const crypto = loadJson("src/data/figma/showcase-crypto.json");

const missIcons = check(icons, "eds/icons");
const missCrypto = check(crypto, "eds/crypto");

console.log(`Figma icons manifest: ${icons.names.length}`);
console.log(`Figma crypto manifest: ${crypto.names.length}`);
console.log(`Missing icon SVGs: ${missIcons.length}`);
console.log(`Missing crypto SVGs: ${missCrypto.length}`);

if (missIcons.length || missCrypto.length) {
  if (missIcons.length) console.error(missIcons.join("\n"));
  if (missCrypto.length) console.error(missCrypto.join("\n"));
  process.exit(1);
}

console.log("OK — all Figma showcase assets present on disk.");