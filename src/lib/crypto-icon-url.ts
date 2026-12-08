/** Map EgCrypto `name` strings to files copied from @eds/desktop-components. */
const CRYPTO_OVERRIDES: Record<string, string> = {
  "Arbitrum One": "eds-arb-arbitrum.svg",
  "Ethereum Mainnet": "Ethereum Mainnet.svg",
  "Mantel Network": "Mantel Network.svg",
};

export function cryptoIconUrl(cryptoName: string): string {
  const file =
    CRYPTO_OVERRIDES[cryptoName] ??
    (cryptoName.startsWith("eds-") ? `${cryptoName}.svg` : `${cryptoName}.svg`);
  return `/eds/crypto/${encodeURIComponent(file)}`;
}

export function edsIconUrl(iconName: string): string {
  return `/eds/icons/${iconName}.svg`;
}