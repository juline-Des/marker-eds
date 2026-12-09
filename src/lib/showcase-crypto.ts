/** EgCrypto gallery helpers — aligned with @eds/desktop-components cryptoRegistry. */

export type CryptoAssetKind = "Crypto" | "Network";

export function resolveCryptoAssetKind(name: string): CryptoAssetKind {
  return name.toLowerCase().startsWith("eds-") ? "Crypto" : "Network";
}

/** Display label; `name` API stays the SVG basename. */
export function formatCryptoDisplayName(name: string): string {
  return name.replace(/^eds-/i, "");
}

export function cryptoIconPublicUrl(name: string): string {
  return `/eds/crypto/${encodeURIComponent(`${name}.svg`)}`;
}

export function edsIconPublicUrl(name: string): string {
  return `/eds/icons/${encodeURIComponent(`${name}.svg`)}`;
}