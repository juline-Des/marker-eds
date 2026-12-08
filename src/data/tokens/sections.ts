export type TokenAnchorItem = {
  id: string;
  label: string;
  depth?: number;
};

const scaleSemanticAnchors: TokenAnchorItem[] = [
  { id: "scale-semantic-spacing", label: "Spacing", depth: 2 },
  { id: "scale-semantic-radius", label: "Radius", depth: 2 },
  { id: "scale-semantic-stroke", label: "Stroke", depth: 2 },
];

export const tokenAnchorItems: TokenAnchorItem[] = [
  { id: "color-base", label: "Color Base" },
  { id: "color-semantic", label: "Color Semantic" },
  { id: "scale-base", label: "Scale Base" },
  { id: "scale-semantic", label: "Scale Semantic" },
  ...scaleSemanticAnchors,
  { id: "typography-base", label: "Typography Base" },
  { id: "typography-semantic", label: "Typography Semantic" },
  { id: "text-style", label: "Text Style" },
  { id: "motion-base", label: "Motion Base" },
  { id: "motion-recipe", label: "Motion Recipe" },
  { id: "motion-semantic", label: "Motion Semantic" },
  { id: "effect-base", label: "Effect Base" },
  { id: "effect-semantic", label: "Effect Semantic" },
];

export const themeColumnLabels = [
  { key: "cregis-light", label: "Cregis Light" },
  { key: "cregis-dark", label: "Cregis Dark" },
  { key: "udun-light", label: "UDun Light" },
  { key: "udun-dark", label: "UDun Dark" },
] as const;