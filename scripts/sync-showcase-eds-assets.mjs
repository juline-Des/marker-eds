/**
 * Copy eds-desktop atom SVGs into marker-eds showcase static assets.
 * Source: EDS-UED/eds-desktop packages/components/src/atoms/{icons,crypto}
 * (override with EDS_DESKTOP_ROOT=/path/to/eds-desktop/packages/components/src/atoms)
 *
 * **Showcase catalog counts** follow Figma (`src/data/figma/showcase-*.json`).
 * Run `npm run sync:figma-inventory` after updating inventories or SVG exports.
 */
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.join(__dirname, "..");
const EDS_ATOMS =
  process.env.EDS_DESKTOP_ROOT ??
  "/tmp/eds-desktop/packages/components/src/atoms";

const TARGETS = [
  { from: "icons", to: path.join(REPO_ROOT, "public/eds/icons") },
  { from: "crypto", to: path.join(REPO_ROOT, "public/eds/crypto") },
];

function copySvgDir(subdir, destDir) {
  const srcDir = path.join(EDS_ATOMS, subdir);
  if (!existsSync(srcDir)) {
    console.error(`Missing source directory: ${srcDir}`);
    process.exit(1);
  }
  mkdirSync(destDir, { recursive: true });
  const files = readdirSync(srcDir).filter((f) => f.endsWith(".svg"));
  let removed = 0;
  for (const existing of readdirSync(destDir)) {
    if (existing.endsWith(".svg")) {
      rmSync(path.join(destDir, existing));
      removed += 1;
    }
  }
  for (const file of files) {
    cpSync(path.join(srcDir, file), path.join(destDir, file));
  }
  console.log(`${subdir}: copied ${files.length} SVGs → ${destDir} (removed ${removed} old)`);
  return files.length;
}

function main() {
  let total = 0;
  for (const { from, to } of TARGETS) {
    total += copySvgDir(from, to);
  }
  console.log(`Done. ${total} showcase SVGs from ${EDS_ATOMS}`);
}

main();