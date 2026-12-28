import {
  collectDeclaredCssValues,
  formatAuthoredInspectValue,
  pickDeclaredCssValue,
  type DeclaredCssValues,
} from "@/lib/dev-inspect/declared-css";
import { deriveInspectMotion } from "@/lib/dev-inspect/motion";
import {
  resolveInspectAncestorName,
  resolveInspectPrimaryLabel,
} from "@/lib/dev-inspect/naming";
import type {
  ElementInspectInfo,
  InspectCodeSection,
  InspectPropertyItem,
} from "@/lib/dev-inspect/types";

const LAYOUT_ORDER = [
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
  "margin",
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
  "justify-self",
  "position",
  "top",
  "right",
  "bottom",
  "left",
  "overflow",
  "overflow-x",
  "overflow-y",
] as const;

const STYLE_ORDER = [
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

function roundPx(value: number): string {
  return `${Math.round(value * 10) / 10}px`;
}

function normalizeCss(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function isZeroSpacing(value: string): boolean {
  const normalized = normalizeCss(value).toLowerCase();
  return !normalized || normalized === "0" || normalized === "0px" || normalized === "0%";
}

function isInactiveGap(value: string): boolean {
  const normalized = normalizeCss(value).toLowerCase();
  return isZeroSpacing(value) || normalized === "normal";
}

function isMeaninglessBorder(value: string): boolean {
  const normalized = normalizeCss(value).toLowerCase();
  return normalized === "none" || normalized === "0" || normalized.startsWith("0px");
}

function propertyRank(property: string, order: readonly string[]): number {
  const index = order.indexOf(property as (typeof order)[number]);
  return index >= 0 ? index : order.length + 1;
}

function makeItem(property: string, value: string): InspectPropertyItem {
  const { display, token } = formatAuthoredInspectValue(value);
  return {
    label: property,
    value: display,
    token,
    copyLine: `${property}: ${display};`,
  };
}

function pushUnique(items: InspectPropertyItem[], item: InspectPropertyItem) {
  if (items.some((entry) => entry.label === item.label)) return;
  items.push(item);
}

function joinBoxShorthand(top: string, right: string, bottom: string, left: string): string {
  if (top === right && right === bottom && bottom === left) return top;
  if (top === bottom && right === left) return `${top} ${right}`;
  if (right === left) return `${top} ${right} ${bottom}`;
  return `${top} ${right} ${bottom} ${left}`;
}

function buildBoxShorthand(
  declared: DeclaredCssValues,
  style: CSSStyleDeclaration,
  kind: "padding" | "margin",
): string | null {
  const shorthand = pickDeclaredCssValue(declared, [kind]);
  if (shorthand) return shorthand;
  const keys =
    kind === "padding"
      ? (["paddingTop", "paddingRight", "paddingBottom", "paddingLeft"] as const)
      : (["marginTop", "marginRight", "marginBottom", "marginLeft"] as const);
  const sides = keys.map((key) => {
    const declaredSide = declared.get(key.replace(/[A-Z]/g, (ch) => `-${ch.toLowerCase()}`));
    if (declaredSide) return declaredSide;
    const computed = style[key];
    return computed && !isZeroSpacing(computed) ? computed : "0";
  });
  if (sides.every((side) => isZeroSpacing(side))) return null;
  return joinBoxShorthand(sides[0]!, sides[1]!, sides[2]!, sides[3]!);
}

function buildLayoutItems(
  element: Element,
  style: CSSStyleDeclaration,
  declared: DeclaredCssValues,
): InspectPropertyItem[] {
  const items: InspectPropertyItem[] = [];
  const display = pickDeclaredCssValue(declared, ["display"]) ?? normalizeCss(style.display);
  const isFlex = display === "flex" || display === "inline-flex";
  const isGrid = display === "grid" || display === "inline-grid";

  if (pickDeclaredCssValue(declared, ["display"]) || isFlex || isGrid || display === "none") {
    pushUnique(items, makeItem("display", display));
  }

  if (isFlex || isGrid) {
    if (pickDeclaredCssValue(declared, ["flex-direction"]) || style.flexDirection !== "row") {
      pushUnique(
        items,
        makeItem("flex-direction", pickDeclaredCssValue(declared, ["flex-direction"]) ?? style.flexDirection),
      );
    }
    if (pickDeclaredCssValue(declared, ["flex-wrap"]) || style.flexWrap !== "nowrap") {
      pushUnique(
        items,
        makeItem("flex-wrap", pickDeclaredCssValue(declared, ["flex-wrap"]) ?? style.flexWrap),
      );
    }
  }

  for (const property of ["min-width", "max-width", "min-height", "max-height", "width", "height"] as const) {
    const declaredValue = pickDeclaredCssValue(declared, [property]);
    if (declaredValue) {
      pushUnique(items, makeItem(property, declaredValue));
      continue;
    }
    if (property === "width" || property === "height") {
      const computed = property === "width" ? style.width : style.height;
      if (computed && computed !== "auto") pushUnique(items, makeItem(property, computed));
    }
  }

  const padding = buildBoxShorthand(declared, style, "padding");
  if (padding && !isZeroSpacing(padding)) pushUnique(items, makeItem("padding", padding));
  const margin = buildBoxShorthand(declared, style, "margin");
  if (margin && !isZeroSpacing(margin)) pushUnique(items, makeItem("margin", margin));

  const gapDeclared = pickDeclaredCssValue(declared, ["gap"]);
  if (gapDeclared && !isInactiveGap(gapDeclared)) {
    pushUnique(items, makeItem("gap", gapDeclared));
  } else if (style.gap && !isInactiveGap(style.gap)) {
    pushUnique(items, makeItem("gap", style.gap));
  }

  const flex = pickDeclaredCssValue(declared, ["flex"]);
  if (flex) pushUnique(items, makeItem("flex", flex));
  else {
    for (const property of ["flex-grow", "flex-shrink", "flex-basis"] as const) {
      const value = pickDeclaredCssValue(declared, [property]);
      if (value) pushUnique(items, makeItem(property, value));
    }
  }

  if (isFlex || isGrid) {
    if (
      pickDeclaredCssValue(declared, ["align-items"]) ||
      (style.alignItems !== "normal" && style.alignItems !== "stretch")
    ) {
      pushUnique(
        items,
        makeItem("align-items", pickDeclaredCssValue(declared, ["align-items"]) ?? style.alignItems),
      );
    }
    if (
      pickDeclaredCssValue(declared, ["justify-content"]) ||
      (style.justifyContent !== "normal" && style.justifyContent !== "flex-start")
    ) {
      pushUnique(
        items,
        makeItem(
          "justify-content",
          pickDeclaredCssValue(declared, ["justify-content"]) ?? style.justifyContent,
        ),
      );
    }
  }

  const position = pickDeclaredCssValue(declared, ["position"]) ?? style.position;
  if (position && position !== "static") {
    pushUnique(items, makeItem("position", position));
    for (const offset of ["top", "right", "bottom", "left"] as const) {
      const value = pickDeclaredCssValue(declared, [offset]);
      if (value && value !== "auto") pushUnique(items, makeItem(offset, value));
    }
  }

  const overflow = pickDeclaredCssValue(declared, ["overflow"]);
  if (overflow && overflow !== "visible") pushUnique(items, makeItem("overflow", overflow));
  else if (style.overflow !== "visible") pushUnique(items, makeItem("overflow", style.overflow));

  items.sort((left, right) => propertyRank(left.label, LAYOUT_ORDER) - propertyRank(right.label, LAYOUT_ORDER));
  return items;
}

function buildStyleItems(style: CSSStyleDeclaration, declared: DeclaredCssValues): InspectPropertyItem[] {
  const items: InspectPropertyItem[] = [];
  const backgroundDeclared = pickDeclaredCssValue(declared, ["background", "background-color"]);
  if (backgroundDeclared && !isMeaninglessBorder(backgroundDeclared)) {
    const property = declared.has("background") ? "background" : "background-color";
    pushUnique(items, makeItem(property, backgroundDeclared));
  } else if (
    style.backgroundColor &&
    style.backgroundColor !== "rgba(0, 0, 0, 0)" &&
    style.backgroundColor !== "transparent"
  ) {
    pushUnique(items, makeItem("background-color", style.backgroundColor));
  }

  const border = pickDeclaredCssValue(declared, ["border"]);
  if (border && !isMeaninglessBorder(border)) pushUnique(items, makeItem("border", border));

  const radius = pickDeclaredCssValue(declared, ["border-radius"]);
  if (radius && !isMeaninglessBorder(radius)) pushUnique(items, makeItem("border-radius", radius));
  else if (style.borderRadius && !isMeaninglessBorder(style.borderRadius)) {
    pushUnique(items, makeItem("border-radius", style.borderRadius));
  }

  const shadow = pickDeclaredCssValue(declared, ["box-shadow"]);
  if (shadow && shadow !== "none") pushUnique(items, makeItem("box-shadow", shadow));

  const opacity = pickDeclaredCssValue(declared, ["opacity"]);
  if (opacity && opacity !== "1") pushUnique(items, makeItem("opacity", opacity));

  items.sort((left, right) => propertyRank(left.label, STYLE_ORDER) - propertyRank(right.label, STYLE_ORDER));
  return items;
}

function sectionFromItems(title: string, items: InspectPropertyItem[]): InspectCodeSection | null {
  if (items.length === 0) return null;
  return { title, content: items.map((item) => item.copyLine).join("\n") };
}

export function buildElementInspectInfo(element: Element, preview: Element): ElementInspectInfo | null {
  if (!preview.contains(element)) return null;
  const rect = element.getBoundingClientRect();
  const style = getComputedStyle(element);
  const declared = collectDeclaredCssValues(element);
  const ancestorName = resolveInspectAncestorName(element, preview);
  const motion = deriveInspectMotion(element);

  const propertyItems: InspectPropertyItem[] = [];
  if (ancestorName) {
    propertyItems.push({
      label: "祖先",
      value: ancestorName,
      token: null,
      copyLine: `ancestor: ${ancestorName}`,
    });
  }
  propertyItems.push({
    label: "尺寸",
    value: `${roundPx(rect.width)} × ${roundPx(rect.height)}`,
    token: null,
    copyLine: `size: ${roundPx(rect.width)} × ${roundPx(rect.height)}`,
  });
  propertyItems.push({
    label: "动效",
    value: motion,
    token: null,
    copyLine: motion === "无" ? "" : motion,
  });
  if (element.id) {
    propertyItems.push({
      label: "ID",
      value: element.id,
      token: null,
      copyLine: `#${element.id}`,
    });
  }

  const layout = buildLayoutItems(element, style, declared);
  const styleItems = buildStyleItems(style, declared);
  const codeSections: InspectCodeSection[] = [];
  const layoutSection = sectionFromItems("布局", layout);
  const styleSection = sectionFromItems("样式", styleItems);
  if (layoutSection) codeSections.push(layoutSection);
  if (styleSection) codeSections.push(styleSection);

  return {
    element,
    label: resolveInspectPrimaryLabel(element),
    propertyItems,
    codeSections,
    rect: {
      width: Math.round(rect.width * 10) / 10,
      height: Math.round(rect.height * 10) / 10,
    },
  };
}
