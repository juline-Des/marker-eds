/**
 * Parse src/styles/eds-tokens.css → src/data/tokens/catalog.json
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.join(__dirname, "..");
const cssPath = path.join(repoRoot, "src/styles/eds-tokens.css");
const outPath = path.join(repoRoot, "src/data/tokens/catalog.json");

const css = fs.readFileSync(cssPath, "utf8");

const COLOR_BASE_NAMES = new Set([
  "eds-brand",
  "eds-match",
  "eds-decor",
  "eds-success",
  "eds-danger",
  "eds-warning",
  "eds-base",
  "eds-face",
  "eds-same-black",
  "eds-same-white",
  "eds-container",
  "eds-menu",
  "eds-page",
  "eds-popup",
  "eds-flotation",
  "eds-inner-glow",
  "eds-vulvar-glow",
  "eds-data-table",
  "eds-module-stroke",
]);

const TYPOGRAPHY_SEMANTIC_NAMES = (name) =>
  name.startsWith("eds-") &&
  !name.startsWith("eds-font") &&
  (name.includes("-size") ||
    name.includes("-weight") ||
    name.includes("-line-height") ||
    name.includes("body-") ||
    name.includes("footnote") ||
    name.includes("display") ||
    name.includes("title") ||
    name.includes("bar-"));

const TYPOGRAPHY_SEMANTIC_ALIASES = new Set([
  "bar-size",
  "bar-line-height",
  "body-size-medium",
  "body-line-height-medium",
  "body-size-large",
  "body-line-height-large",
  "footnote-size",
  "footnote-line-height",
]);

const EFFECT_BASE_NAMES = new Set(["blur-shallow", "blur-deep"]);

const THEME_KEYS = [
  ["cregis", "light"],
  ["cregis", "dark"],
  ["udun", "light"],
  ["udun", "dark"],
];

function parseBlocks(source) {
  const rootMatch = source.match(/:root\s*\{([^}]+)\}/s);
  const rootVars = rootMatch ? parseDeclarations(rootMatch[1]) : {};

  const themes = {};
  for (const [theme, mode] of THEME_KEYS) {
    const re = new RegExp(
      `\\[data-theme="${theme}"\\]\\[data-mode="${mode}"\\]\\s*\\{([^}]+)\\}`,
      "s",
    );
    const m = source.match(re);
    themes[`${theme}-${mode}`] = m ? parseDeclarations(m[1]) : {};
  }
  return { root: rootVars, themes };
}

function parseDeclarations(block) {
  const vars = {};
  const re = /--([\w-]+)\s*:\s*([^;]+);/g;
  let m;
  while ((m = re.exec(block)) !== null) {
    vars[m[1]] = m[2].trim();
  }
  return vars;
}

function pickScaleBase(root) {
  return Object.entries(root)
    .filter(([k]) => k.startsWith("scale-"))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }));
}

function pickByPrefix(root, prefix) {
  return Object.entries(root)
    .filter(([k]) => k.startsWith(prefix))
    .sort(([a], [b]) => a.localeCompare(b));
}

function pickTypographySemantic(root) {
  return Object.entries(root)
    .filter(
      ([k]) =>
        TYPOGRAPHY_SEMANTIC_NAMES(k) || TYPOGRAPHY_SEMANTIC_ALIASES.has(k),
    )
    .sort(([a], [b]) => a.localeCompare(b));
}

function parseEffectSemanticClasses(source) {
  const rules = [];
  const re = /\.(eds-shadow-[\w-]+)\s*\{([^}]+)\}/gs;
  let m;
  while ((m = re.exec(source)) !== null) {
    const className = m[1];
    const body = m[2].replace(/\s+/g, " ").trim();
    const boxShadow = body.match(/box-shadow:\s*([^;]+);/);
    rules.push({
      name: `.${className}`,
      description: boxShadow ? `box-shadow: ${boxShadow[1].trim()}` : body,
    });
  }
  return rules;
}

const { root, themes } = parseBlocks(css);

const scaleStep =
  root["scale-1"]?.match(/^(\d+px)/)?.[1] ?? root["scale-1"] ?? "4px";

const colorBase = [...COLOR_BASE_NAMES].map((name) => {
  const row = { name: `--${name}` };
  for (const [theme, mode] of THEME_KEYS) {
    const key = `${theme}-${mode}`;
    const val = themes[key][name];
    row[key] = val ?? themes["cregis-light"][name] ?? "";
  }
  return row;
});

const semanticPrefixes = [
  "alpha-",
  "text-",
  "box-fill-",
  "event-",
  "stroke-outline",
  "status-",
  "shadow-",
];

const semanticNames = new Set();
for (const vars of Object.values(themes)) {
  for (const name of Object.keys(vars)) {
    if (COLOR_BASE_NAMES.has(name)) continue;
    if (
      semanticPrefixes.some((p) => name.startsWith(p) || name === p.replace(/-$/, ""))
    ) {
      semanticNames.add(name);
    }
  }
}

const colorSemantic = [...semanticNames].sort().map((name) => {
  const row = { name: `--${name}` };
  for (const [theme, mode] of THEME_KEYS) {
    const key = `${theme}-${mode}`;
    row[key] = themes[key][name] ?? "";
  }
  return row;
});

function groupSemanticColor(rows) {
  const order = ["alpha", "text", "box", "event", "stroke", "status", "shadow"];
  const labels = {
    alpha: "Alpha",
    text: "Text",
    box: "Box",
    event: "Event",
    stroke: "Stroke",
    status: "Status",
    shadow: "Shadow",
  };
  const groups = new Map();
  for (const row of rows) {
    const bare = row.name.replace(/^--/, "");
    let key = bare.split("-")[0];
    if (bare.startsWith("box-fill")) key = "box";
    if (bare.startsWith("stroke-outline")) key = "stroke";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  }
  return order
    .filter((k) => groups.has(k))
    .map((k) => ({ key: k, label: labels[k] ?? k, rows: groups.get(k) }));
}

const typographySemanticRaw = pickTypographySemantic(root);

const catalog = {
  generatedFrom: "src/styles/eds-tokens.css",
  themeKeys: THEME_KEYS.map(([t, m]) => `${t}-${m}`),
  scaleBase: [
    { name: "scale-base", value: scaleStep },
    ...pickScaleBase(root).map(([name, value]) => ({
      name: `--${name}`,
      value,
    })),
  ],
  scaleSemantic: {
    spacing: pickByPrefix(root, "spacing-").map(([name, value]) => ({
      name: `--${name}`,
      value,
    })),
    radius: pickByPrefix(root, "radius-").map(([name, value]) => ({
      name: `--${name}`,
      value,
    })),
    stroke: pickByPrefix(root, "stroke-").map(([name, value]) => ({
      name: `--${name}`,
      value,
    })),
  },
  typographyBase: [
    {
      name: "--eds-font-family",
      value: root["eds-font-family"] ?? "",
    },
  ],
  typographySemantic: typographySemanticRaw.map(([name, value]) => ({
    name: `--${name}`,
    value,
  })),
  textStyles: pickByPrefix(root, "text-").map(([name, value]) => ({
    name: `--${name}`,
    value,
  })),
  colorBase,
  colorSemanticGroups: groupSemanticColor(colorSemantic),
  effectBase: [...EFFECT_BASE_NAMES].map((name) => ({
    name: `--${name}`,
    value: root[name] ?? "",
  })),
  effectSemantic: parseEffectSemanticClasses(css),
};

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Wrote ${outPath}`);