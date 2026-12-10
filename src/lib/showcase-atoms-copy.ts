export function getIconsPageLead(count: number, _manifestCount?: number): string {
  return `共 ${count} 个图标；name 与 packages/components/src/atoms/icons/*.svg 文件名一致（不含 .svg）。`;
}

export function getCryptoPageLead(count: number, manifestCount: number): string {
  return `共 ${count} 个资产（Figma AI - Crypto 页登记 ${manifestCount} 项）；name 与实例/主组件名一致（不含 .svg）。无 eds- 前缀为网络链图标（Network），eds-* 为币种图标（Crypto）。展示名去掉 eds- 前缀；SVG 原样渲染。`;
}

export function getAvatarPageLead(
  manifestCount: number,
  svgBackedCount: number,
  pageNodeId: string,
): string {
  return `AJ · Avatar 头像（Figma 节点 ${pageNodeId}，页名含 🕒 进行中）。登记 ${manifestCount} 项，分 User / Application / Business 三节；本地 SVG ${svgBackedCount} 项（web3-avatar-* 可先用字母占位，待导出至 public/eds/avatar）。资产描述来自 Figma 组件 Description；NavBar 等场景通过 NavBar-Avatar（CA 页）嵌套 web3-avatar 实例。name 与主组件名一致（不含 .svg）。`;
}

export const ATOMS_GALLERY_SEARCH_PLACEHOLDER = {
  icons: "例如 eds-add 或 锁",
  crypto: "例如 eds-eth-ethereum",
  avatar: "例如 web3-avatar 或 eds-application",
} as const;

export const CRYPTO_GALLERY_KIND_LABELS = {
  network: "网络",
  crypto: "币种",
} as const;