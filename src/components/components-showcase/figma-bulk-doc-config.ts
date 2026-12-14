/** HP 批量文档：Figma 真源 `mus0EYqhAdkrRaP9BpTv34` — 仍缺 Apply/文档画板的 slug。 */
export type FigmaPendingDocSpec = {
  title: string;
  lead?: string;
  componentTag: string;
  figmaPageLabel: string;
};

export const FIGMA_PENDING_DOCS: Record<string, FigmaPendingDocSpec> = {
  filter: {
    title: "Filter",
    lead: "筛选。",
    componentTag: "EgFilter",
    figmaPageLabel: "CJ · canvas `55:3381`（MCP 空）",
  },
  verify: {
    title: "Verify",
    lead: "安全校验。",
    componentTag: "EgVerify",
    figmaPageLabel: "CI · canvas `55:3380`（MCP 空）",
  },
  "verify-scene-pending": {
    title: "Verify",
    lead: "场景化示例（待 Figma 场景帧）。",
    componentTag: "EgVerifyScene",
    figmaPageLabel: "CI · 场景帧待 MCP",
  },
  progress: {
    title: "Progress",
    lead: "进度。",
    componentTag: "EgProgress",
    figmaPageLabel: "BH · 无 Progress 组件帧（仅反馈族）",
  },
};