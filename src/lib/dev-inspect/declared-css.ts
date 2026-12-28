/** Declared CSS on the clicked node — ported from work-cregis-desktop inspectDeclaredStyles. */

export type DeclaredCssValues = Map<string, string>;

type CascadeEntry = {
  value: string;
  specificity: number;
  order: number;
};

const DEV_INSPECT_RULE_MARKERS = ["data-dev-inspect-active", "data-dev-inspect-overlay"] as const;

const SHORTHAND_EXPANSIONS: Record<string, readonly string[]> = {
  padding: ["padding-top", "padding-right", "padding-bottom", "padding-left"],
  margin: ["margin-top", "margin-right", "margin-bottom", "margin-left"],
  border: [
    "border-top",
    "border-right",
    "border-bottom",
    "border-left",
    "border-width",
    "border-style",
    "border-color",
  ],
  background: ["background-color", "background-image", "background-size", "background-position"],
  overflow: ["overflow-x", "overflow-y"],
  "border-radius": [
    "border-top-left-radius",
    "border-top-right-radius",
    "border-bottom-right-radius",
    "border-bottom-left-radius",
  ],
  "border-bottom": ["border-bottom-width", "border-bottom-style", "border-bottom-color"],
  font: ["font-size", "font-weight", "font-style", "line-height", "font-family"],
};

let cascadeOrderCounter = 0;

function splitCssSelectors(selectorText: string): string[] {
  const parts: string[] = [];
  let current = "";
  let depth = 0;
  for (const char of selectorText) {
    if (char === "(") depth += 1;
    else if (char === ")") depth = Math.max(0, depth - 1);
    else if (char === "," && depth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = "";
      continue;
    }
    current += char;
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

function computeSelectorSpecificity(selector: string): number {
  const withoutPseudoElements = selector.replace(/::[\w-]+/g, "");
  const idCount = (withoutPseudoElements.match(/#[\w-]+/g) ?? []).length;
  const classCount = (withoutPseudoElements.match(/\.[\w\\-]+/g) ?? []).length;
  const attrCount = (withoutPseudoElements.match(/\[[^\]]+\]/g) ?? []).length;
  const pseudoClassCount = (withoutPseudoElements.match(/:(?!:)[\w-]+(?:\([^)]*\))?/g) ?? []).length;
  const typeSelectorSource = withoutPseudoElements
    .replace(/#[\w-]+/g, " ")
    .replace(/\.[\w\\-]+/g, " ")
    .replace(/\[[^\]]+\]/g, " ")
    .replace(/:(?!:)[\w-]+(?:\([^)]*\))?/g, " ");
  const typeCount = (typeSelectorSource.match(/(?:^|[\s>+~])([a-z][\w-]*)/gi) ?? []).length;
  return idCount * 1_000_000 + (classCount + attrCount + pseudoClassCount) * 1_000 + typeCount;
}

function maxMatchingSelectorSpecificity(selectorText: string, element: Element): number | null {
  let max: number | null = null;
  for (const selector of splitCssSelectors(selectorText)) {
    try {
      if (!element.matches(selector)) continue;
    } catch {
      continue;
    }
    const specificity = computeSelectorSpecificity(selector);
    if (max == null || specificity > max) max = specificity;
  }
  return max;
}

function shouldApplyCascadeEntry(
  next: CascadeEntry,
  current: CascadeEntry | undefined,
): boolean {
  if (!current) return true;
  if (next.specificity > current.specificity) return true;
  if (next.specificity < current.specificity) return false;
  return next.order > current.order;
}

function applyDeclaration(
  cascade: Map<string, CascadeEntry>,
  property: string,
  value: string,
  specificity: number,
) {
  const normalizedProp = property.trim().toLowerCase();
  const normalizedValue = value.trim();
  if (!normalizedProp || !normalizedValue) return;
  const entry: CascadeEntry = {
    value: normalizedValue,
    specificity,
    order: cascadeOrderCounter++,
  };
  const existing = cascade.get(normalizedProp);
  if (shouldApplyCascadeEntry(entry, existing)) cascade.set(normalizedProp, entry);
}

const DECLARED_PROPERTY_PROBES = [
  "display",
  "flex-direction",
  "flex-wrap",
  "width",
  "height",
  "min-width",
  "min-height",
  "max-width",
  "max-height",
  "padding",
  "padding-top",
  "padding-right",
  "padding-bottom",
  "padding-left",
  "margin",
  "margin-top",
  "margin-right",
  "margin-bottom",
  "margin-left",
  "gap",
  "row-gap",
  "column-gap",
  "flex",
  "flex-grow",
  "flex-shrink",
  "flex-basis",
  "align-items",
  "justify-content",
  "align-self",
  "position",
  "top",
  "right",
  "bottom",
  "left",
  "overflow",
  "overflow-x",
  "overflow-y",
  "background",
  "background-color",
  "border",
  "border-radius",
  "border-top",
  "border-right",
  "border-bottom",
  "border-left",
  "box-shadow",
  "opacity",
  "filter",
  "backdrop-filter",
  "mix-blend-mode",
] as const;

function applyStyleDeclaration(
  cascade: Map<string, CascadeEntry>,
  style: CSSStyleDeclaration,
  specificity: number,
) {
  const seen = new Set<string>();
  for (let i = 0; i < style.length; i += 1) {
    const property = style[i];
    seen.add(property.trim().toLowerCase());
    applyDeclaration(cascade, property, style.getPropertyValue(property), specificity);
  }
  /** Tailwind / shorthand 声明不一定出现在 CSSStyleDeclaration 索引里，按属性名再读一遍 authored 值。 */
  for (const property of DECLARED_PROPERTY_PROBES) {
    if (seen.has(property)) continue;
    const value = style.getPropertyValue(property);
    if (value) applyDeclaration(cascade, property, value, specificity);
  }
}

function isAuthorStylesheet(sheet: CSSStyleSheet): boolean {
  if (sheet.ownerNode instanceof Element) return true;
  return Boolean(sheet.href);
}

function isDevInspectRuleSelector(selector: string): boolean {
  return DEV_INSPECT_RULE_MARKERS.some((marker) => selector.includes(marker));
}

function collectFromRuleList(
  rules: CSSRuleList,
  element: Element,
  cascade: Map<string, CascadeEntry>,
) {
  for (const rule of rules) {
    if (rule instanceof CSSStyleRule) {
      if (isDevInspectRuleSelector(rule.selectorText)) continue;
      const specificity = maxMatchingSelectorSpecificity(rule.selectorText, element);
      if (specificity === null) continue;
      applyStyleDeclaration(cascade, rule.style, specificity);
      continue;
    }
    if (rule instanceof CSSMediaRule) {
      if (typeof window !== "undefined" && window.matchMedia(rule.conditionText).matches) {
        collectFromRuleList(rule.cssRules, element, cascade);
      }
      continue;
    }
    if (rule instanceof CSSSupportsRule) {
      try {
        if (CSS.supports(rule.conditionText)) {
          collectFromRuleList(rule.cssRules, element, cascade);
        }
      } catch {
        // ignore
      }
      continue;
    }
    if (rule instanceof CSSGroupingRule) {
      collectFromRuleList(rule.cssRules, element, cascade);
    }
  }
}

export function collectDeclaredCssValues(element: Element): DeclaredCssValues {
  cascadeOrderCounter = 0;
  const cascade = new Map<string, CascadeEntry>();
  const doc = element.ownerDocument;
  if (doc) {
    for (const sheet of doc.styleSheets) {
      if (!isAuthorStylesheet(sheet)) continue;
      try {
        collectFromRuleList(sheet.cssRules, element, cascade);
      } catch {
        // cross-origin stylesheet
      }
    }
  }
  if (element instanceof HTMLElement || element instanceof SVGElement) {
    applyStyleDeclaration(cascade, element.style, 2_000_000);
  }
  const values: DeclaredCssValues = new Map();
  for (const [property, entry] of cascade) values.set(property, entry.value);
  return values;
}

export function pickDeclaredCssValue(
  values: DeclaredCssValues,
  properties: readonly string[],
): string | null {
  for (const property of properties) {
    const direct = values.get(property.trim().toLowerCase());
    if (direct) return direct;
  }
  for (const property of properties) {
    const normalized = property.trim().toLowerCase();
    for (const [shorthand, longhands] of Object.entries(SHORTHAND_EXPANSIONS)) {
      if (!longhands.includes(normalized)) continue;
      const shorthandValue = values.get(shorthand);
      if (shorthandValue) return shorthandValue;
    }
  }
  return null;
}

export function parseVarTokenName(value: string): string | null {
  const match = value.match(/var\(\s*(--[^),\s]+)/);
  return match?.[1] ?? null;
}

export function formatAuthoredInspectValue(value: string): {
  display: string;
  token: string | null;
} {
  const trimmed = value.trim();
  const token = parseVarTokenName(trimmed);
  if (token) {
    return { display: trimmed.includes("var(") ? trimmed : `var(${token})`, token };
  }
  return { display: trimmed, token: null };
}
