export function getIconsPageLead(count: number, manifestCount: number): string {
  return `共 ${count} 个图标（Figma Marker — System AH / AK / AJ 登记 ${manifestCount} 项）；name 与组件主组件名一致（不含 .svg），文件位于 public/eds/icons。`;
}

export function getCryptoPageLead(count: number, manifestCount: number): string {
  return `共 ${count} 个资产（Figma AI - Crypto 页登记 ${manifestCount} 项）；name 与实例/主组件名一致（不含 .svg）。无 eds- 前缀为网络链图标（Network），eds-* 为币种图标（Crypto）。展示名去掉 eds- 前缀；SVG 原样渲染。`;
}

export const ATOMS_GALLERY_SEARCH_PLACEHOLDER = {
  icons: "例如 eds-add 或 锁",
  crypto: "例如 eds-eth-ethereum",
} as const;

export const CRYPTO_GALLERY_KIND_LABELS = {
  network: "网络",
  crypto: "币种",
} as const;