export type TokenRow = { name: string; value: string };

export function resolveTokenReference(
  value: string,
  lookup: Record<string, string>,
): string {
  const match = value.match(/^var\(--([^)]+)\)$/);
  if (!match) return value;
  const resolved = lookup[match[1]];
  if (!resolved) return value;
  return resolveTokenReference(resolved, lookup);
}

export function formatTokenDisplayValue(
  value: string,
  lookup: Record<string, string>,
): string {
  if (!/^var\(--/.test(value)) return value;
  const resolved = resolveTokenReference(value, lookup);
  if (resolved === value) return value;
  return `${value} / ${resolved}`;
}

export function entriesToResolvedRows(
  record: Record<string, string>,
  lookup: Record<string, string>,
): TokenRow[] {
  return Object.entries(record).map(([name, value]) => ({
    name: `--${name}`,
    value: formatTokenDisplayValue(value, lookup),
  }));
}

export function formatStyleLabel(tokenName: string): string {
  return tokenName
    .replace(/^--text-/, "")
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

/** Parse composite `font` shorthand → display metrics (size / line-height). */
export function formatTextStyleMetricsFromShorthand(value: string): string {
  const slash = value.match(/(\d+(?:\.\d+)?px)\/(\d+(?:\.\d+)?px)/);
  if (slash) return `${slash[1]} / ${slash[2]}`;
  return value;
}

export function formatEffectSemantic(value: Record<string, string>): string {
  return Object.entries(value)
    .map(([property, val]) => `${property}: ${val}`)
    .join("; ");
}