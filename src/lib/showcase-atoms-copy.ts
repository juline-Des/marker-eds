export function getIconsPageLead(count: number): string {
  return `共 ${count} 个图标；name 与 packages/components/src/atoms/icons/*.svg 文件名一致（不含 .svg）。`;
}

export function getCryptoPageLead(count: number): string {
  return `共 ${count} 个资产；name 与 packages/components/src/atoms/crypto/*.svg 文件名一致（不含 .svg）。无 eds- 前缀为网络链图标（Network），eds-* 为币种图标（Crypto）。画廊展示名去掉 eds- 前缀；类型标签见 resolveCryptoAssetKind。SVG 原样渲染，不做换色或结构改写。`;
}

export const ATOMS_GALLERY_SEARCH_PLACEHOLDER = {
  icons: "例如 eds-add 或 锁",
  crypto: "例如 eds-eth-ethereum",
} as const;

export const CRYPTO_GALLERY_KIND_LABELS = {
  network: "网络",
  crypto: "币种",
} as const;