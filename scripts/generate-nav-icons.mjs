/**
 * Generate processed NavBar icon markup from EDS-UED/eds-desktop (same rules as processSvg.ts).
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EDS_ROOT =
  process.env.EDS_DESKTOP_ROOT ?? "/tmp/eds-desktop/packages/components/src/atoms";
const ICON_DIR = path.join(EDS_ROOT, "icons");
const AVATAR_DIR = path.join(EDS_ROOT, "avatar");

const ICON_NAMES = [
  "eds-wallet",
  "eds-wallet-fill",
  "eds-circulation",
  "eds-circulation-fill",
  "eds-floder-favorite",
  "eds-floder-favorite-fill",
  "eds-global-payments",
  "eds-global-payments -fill",
  "eds-bill",
  "eds-bill-fill",
  "eds-database-safety",
  "eds-database-safety-fill",
  "eds-categorization",
  "eds-categorization-fill",
  "eds-app-ecology",
  "eds-app-ecology-fill",
  "eds-application-22",
  "eds-notice",
  "eds-notice-fill",
  "eds-earphone",
  "eds-earphone-fill",
  "eds-interface-lock",
  "eds-interface-lock-fill",
  "eds-close-mini",
  "eds-reduction-mini",
  "eds-add-mini",
];

const BASE_INK = "#020304";
const BRAND_GREEN = "#1FC35A";
const IGNORED_FILLS = new Set(["#FFF", "#FFFFFF", "NONE"]);
const SHAPE_TAG = "(path|line|circle|rect|polyline|polygon)";

function normalizeHex(hex) {
  const h = hex.trim().toUpperCase();
  if (h.length === 4 && h.startsWith("#")) {
    return `#${h[1]}${h[1]}${h[2]}${h[2]}${h[3]}${h[3]}`;
  }
  return h;
}

function collectPaintColors(raw) {
  const colors = new Set();
  const attrRe = /\b(?:fill|stroke)=["']([^"']+)["']/gi;
  let match;
  while ((match = attrRe.exec(raw))) {
    const value = match[1].trim();
    if (!value || value.toLowerCase() === "none") continue;
    if (value.startsWith("#")) {
      const hex = normalizeHex(value);
      if (!IGNORED_FILLS.has(hex)) colors.add(hex);
    }
  }
  const styleRe = /(?:fill|stroke):\s*(#[0-9A-Fa-f]{3,8})/gi;
  while ((match = styleRe.exec(raw))) {
    colors.add(normalizeHex(match[1]));
  }
  return colors;
}

function normalizeSvgShell(iconName, raw) {
  let svg = raw.replace(/<\?xml[^?]*\?\>\s*/i, "");
  const viewBoxMatch = svg.match(/viewBox="([^"]+)"/i);
  const viewBox = viewBoxMatch?.[1] ?? "0 0 32 32";
  svg = svg.replace(/<svg[\s\S]*?>/i, `<svg viewBox="${viewBox}" fill="none" xmlns="http://www.w3.org/2000/svg">`);
  svg = svg.replace(/\sid="([^"]+)"/g, ` id="${iconName}-$1"`);
  svg = svg.replace(/url\(#([^)]+)\)/g, `url(#${iconName}-$1)`);
  return svg;
}

function shapeHasStroke(tag, attrs) {
  if (tag === "line" || tag === "polyline") return true;
  return /stroke-width=/i.test(attrs);
}

function isStructuralFill(value) {
  const normalized = value.trim().toLowerCase();
  return normalized === "none" || normalized === "white" || normalized === "#fff" || normalized === "#ffffff";
}

function shapeHasTokenFill(attrs) {
  const fillMatch = attrs.match(/\bfill="([^"]+)"/i);
  if (fillMatch && !isStructuralFill(fillMatch[1])) return true;
  if (/fill-rule=/i.test(attrs) && !/stroke-width=/i.test(attrs)) return true;
  return false;
}

function injectClass(attrs, className) {
  const classMatch = attrs.match(/\bclass="([^"]*)"/i);
  if (classMatch) {
    const merged = `${classMatch[1]} ${className}`.trim();
    return attrs.replace(classMatch[0], `class="${merged}"`);
  }
  return `${attrs} class="${className}"`;
}

function stripTokenColors(attrs) {
  return attrs
    .replace(/\sstyle="[^"]*"/gi, "")
    .replace(/\s(stroke|fill)="#[^"]*"/gi, "")
    .replace(/\s(stroke|fill)-opacity="[^"]*"/gi, "")
    .replace(/\sopacity="[^"]*"/gi, "")
    .replace(/\sstroke-width="[^"]*"/gi, "")
    .replace(/\svector-effect="[^"]*"/gi, "");
}

function annotateTokenShapes(svg) {
  const shapeRe = new RegExp(`<${SHAPE_TAG}\\b([^>]*?)(\\/?)>`, "gi");
  return svg.replace(shapeRe, (match, tag, attrs, selfClose) => {
    const stroke = shapeHasStroke(tag, attrs);
    const fill = shapeHasTokenFill(attrs);
    let clean = stripTokenColors(attrs);
    const classes = [];
    if (stroke) classes.push("eds-i-s");
    if (fill) classes.push("eds-i-f");
    if (classes.length > 0) clean = injectClass(clean, classes.join(" "));
    return `<${tag}${clean}${selfClose}>`;
  });
}

function stripRedundantStylesOnly(svg) {
  return svg.replace(/\sstyle="[^"]*"/gi, "");
}

function usesFixedPalette(raw, colors) {
  if (/<(?:linear|radial)Gradient\b/i.test(raw)) return true;
  if (/\b(?:fill|stroke)=["']url\(#/i.test(raw)) return true;
  if (colors.size > 1) return true;
  if (colors.size === 1) {
    const [only] = [...colors];
    if (only !== BASE_INK && only !== BRAND_GREEN) return true;
  }
  return false;
}

function detectShapePaint(raw) {
  const shapeRe = new RegExp(`<${SHAPE_TAG}\\b([^>]*?)(\\/?)>`, "gi");
  let hasStroke = false;
  let hasFill = false;
  let match;
  while ((match = shapeRe.exec(raw))) {
    const tag = match[1];
    const attrs = match[2];
    if (shapeHasStroke(tag, attrs)) hasStroke = true;
    if (shapeHasTokenFill(attrs)) hasFill = true;
  }
  return { hasStroke, hasFill };
}

function processFixedSvg(iconName, raw) {
  let svg = normalizeSvgShell(iconName, raw);
  svg = stripRedundantStylesOnly(svg);
  return { markup: svg.trim(), colorMode: "fixed" };
}

function processSvg(iconName, raw) {
  if (/^eds-application-\d+$/.test(iconName)) {
    return processFixedSvg(iconName, raw);
  }
  const colors = collectPaintColors(raw);
  if (usesFixedPalette(raw, colors)) {
    return processFixedSvg(iconName, raw);
  }
  const paint = detectShapePaint(raw);
  let svg = normalizeSvgShell(iconName, raw);
  svg = annotateTokenShapes(svg);
  return { markup: svg.trim(), colorMode: "token" };
}

function resolvePath(name) {
  if (/^eds-application-\d+$/.test(name)) {
    const p = path.join(AVATAR_DIR, `${name}.svg`);
    if (existsSync(p)) return p;
  }
  const direct = path.join(ICON_DIR, `${name}.svg`);
  if (existsSync(direct)) return direct;
  throw new Error(`Missing icon: ${name}`);
}

const entries = {};
for (const name of ICON_NAMES) {
  const raw = readFileSync(resolvePath(name), "utf8");
  entries[name] = processSvg(name, raw);
}

const out = `/* AUTO-GENERATED by scripts/generate-nav-icons.mjs — do not edit */
export type NavIconRecord = { markup: string; colorMode: "token" | "fixed" };

export const NAV_ICON_MARKUP: Record<string, NavIconRecord> = ${JSON.stringify(entries, null, 2)} as const;
`;

writeFileSync(path.join(__dirname, "../src/lib/nav-icon-markup.generated.ts"), out);
console.log(`Wrote ${Object.keys(entries).length} icons`);