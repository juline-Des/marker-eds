import type { InspectCodeToken, InspectPropertyItem } from "@/lib/dev-inspect/types";

const CSS_LINE = /^([\w-]+)(\s*:\s*)(.+?)(;?\s*)$/;

const CSS_KEYWORDS = new Set([
  "absolute",
  "auto",
  "baseline",
  "block",
  "center",
  "column",
  "column-reverse",
  "contents",
  "dashed",
  "dotted",
  "end",
  "fixed",
  "flex",
  "flex-end",
  "flex-start",
  "grid",
  "hidden",
  "inherit",
  "initial",
  "inline",
  "inline-block",
  "inline-flex",
  "inline-grid",
  "none",
  "normal",
  "nowrap",
  "relative",
  "row",
  "row-reverse",
  "scroll",
  "self-end",
  "self-start",
  "solid",
  "space-around",
  "space-between",
  "space-evenly",
  "start",
  "static",
  "sticky",
  "stretch",
  "transparent",
  "unset",
  "visible",
  "wrap",
  "wrap-reverse",
]);

export function inspectCodeTokenClass(kind: InspectCodeToken["kind"]): string {
  return `dev-inspect-code-token--${kind}`;
}

export function splitInspectCodeLines(content: string): string[] {
  return content.split("\n").filter((line) => line.length > 0);
}

function pushVarTokenReference(tokens: InspectCodeToken[], tokenName: string) {
  tokens.push({ kind: "function", text: "var" });
  tokens.push({ kind: "punct", text: "(" });
  tokens.push({ kind: "variable", text: tokenName });
  tokens.push({ kind: "punct", text: ")" });
}

function tokenizeCssValue(value: string): InspectCodeToken[] {
  const tokens: InspectCodeToken[] = [];
  let rest = value;
  while (rest.length > 0) {
    const varMatch = rest.match(/^var\(\s*(--[\w-]+)\s*\)/);
    if (varMatch) {
      pushVarTokenReference(tokens, varMatch[1]);
      rest = rest.slice(varMatch[0].length);
      continue;
    }
    const wordMatch = rest.match(/^([a-zA-Z-]+)/);
    if (wordMatch) {
      const word = wordMatch[1];
      tokens.push({ kind: CSS_KEYWORDS.has(word) ? "keyword" : "value", text: word });
      rest = rest.slice(word.length);
      continue;
    }
    const numberMatch = rest.match(/^(\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|fr)?)/);
    if (numberMatch) {
      tokens.push({ kind: "value", text: numberMatch[1] });
      rest = rest.slice(numberMatch[0].length);
      continue;
    }
    const punctMatch = rest.match(/^([(),;\s]+)/);
    if (punctMatch) {
      tokens.push({ kind: "punct", text: punctMatch[1] });
      rest = rest.slice(punctMatch[0].length);
      continue;
    }
    tokens.push({ kind: "plain", text: rest[0] });
    rest = rest.slice(1);
  }
  return tokens;
}

export function tokenizeCssLine(line: string): InspectCodeToken[] {
  const match = line.trim().match(CSS_LINE);
  if (!match) return [{ kind: "plain", text: line }];
  const [, prop, colon, rawValue, tail] = match;
  return [
    { kind: "prop", text: prop },
    { kind: "punct", text: colon },
    ...tokenizeCssValue(rawValue),
    ...(tail ? [{ kind: "punct" as const, text: tail }] : []),
  ];
}

function isMotionSemanticClassChain(value: string): boolean {
  return /^\.motion-[\w-]+(?:\.[\w-]+)*$/.test(value.trim());
}

export function resolveInspectPropertyValueTone(
  value: string,
  item?: Pick<InspectPropertyItem, "label">,
): "plain" | "token" | "code" {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "—" || trimmed === "无") return "plain";
  if (item?.label === "祖先") return "token";
  if (item?.label === "容器") return "code";
  if (trimmed.includes("var(") || trimmed.startsWith("--")) return "token";
  if (isMotionSemanticClassChain(trimmed)) return "token";
  if (/^\d/.test(trimmed) || trimmed.includes("px") || trimmed.includes("%")) return "code";
  if (/^[A-Z]/.test(trimmed)) return "token";
  return "plain";
}

export function tokenizeInspectPropertyTokenValue(value: string): InspectCodeToken[] {
  const trimmed = value.trim();
  if (isMotionSemanticClassChain(trimmed) || /^[A-Z]/.test(trimmed)) {
    return [{ kind: "string", text: trimmed }];
  }
  if (trimmed.startsWith("var(")) return tokenizeCssValue(trimmed);
  return [{ kind: "string", text: trimmed }];
}

export function tokenizeInspectPropertyCodeValue(value: string): InspectCodeToken[] {
  return tokenizeCssValue(value);
}
