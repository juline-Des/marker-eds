import motionBase from "./spec/motion-base.json";
import motionRecipe from "./spec/motion-recipe.json";
import motionSemantic from "./spec/motion-semantic.json";

export type TokenRow = { name: string; value: string };

type BaseGroup = { tokens?: Record<string, string> };
type RecipeGroup = { tokenList?: Array<{ name: string; value: string }>; tokens?: Record<string, string> };
type SemanticGroup = {
  styles?: Array<{
    className?: string;
    properties?: Record<string, string>;
    stateStyles?: Array<{ hostClass?: string; properties?: Record<string, string> }>;
  }>;
};

function flattenBase(spec: { groups?: BaseGroup[] }): TokenRow[] {
  const rows: TokenRow[] = [];
  for (const group of spec.groups ?? []) {
    if (!group.tokens) continue;
    for (const [name, value] of Object.entries(group.tokens)) {
      rows.push({ name: `--${name}`, value });
    }
  }
  return rows;
}

function flattenRecipe(spec: { groups?: RecipeGroup[] }): TokenRow[] {
  const rows: TokenRow[] = [];
  for (const group of spec.groups ?? []) {
    if (group.tokenList) {
      for (const item of group.tokenList) {
        rows.push({ name: `--${item.name}`, value: item.value });
      }
    }
    if (group.tokens) {
      for (const [name, value] of Object.entries(group.tokens)) {
        rows.push({ name: `--${name}`, value });
      }
    }
  }
  return rows;
}

function flattenSemantic(spec: { groups?: SemanticGroup[] }): TokenRow[] {
  const rows: TokenRow[] = [];
  for (const group of spec.groups ?? []) {
    for (const style of group.styles ?? []) {
      if (style.className) {
        const props = style.properties ?? {};
        const val = Object.entries(props)
          .map(([k, v]) => `${k}: ${v}`)
          .join("; ");
        rows.push({
          name: `.${style.className}`,
          value: val || "（见 state modifier 组合）",
        });
      }
      for (const state of style.stateStyles ?? []) {
        if (!state.hostClass) continue;
        const val = Object.entries(state.properties ?? {})
          .map(([k, v]) => `${k}: ${v}`)
          .join("; ");
        rows.push({ name: `.${state.hostClass}`, value: val });
      }
    }
  }
  return rows;
}

function flattenMotionUtilities(spec: {
  utilities?: Array<{ className: string; properties: Record<string, string> }>;
}): TokenRow[] {
  const rows: TokenRow[] = [];
  for (const u of spec.utilities ?? []) {
    rows.push({
      name: `.${u.className}`,
      value: Object.entries(u.properties)
        .map(([k, v]) => `${k}: ${v}`)
        .join("; "),
    });
  }
  return rows;
}

export const motionBaseRows = flattenBase(motionBase as never);
export const motionRecipeRows = flattenRecipe(motionRecipe as never);
export const motionSemanticRows = flattenSemantic(motionSemantic as never);
export const motionUtilityRows = flattenMotionUtilities(motionSemantic as never);