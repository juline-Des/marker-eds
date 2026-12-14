/** HP 批量文档：Figma 真源 `mus0EYqhAdkrRaP9BpTv34` 页面标注。 */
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
    figmaPageLabel: "CJ · canvas `55:3381`",
  },
  verify: {
    title: "Verify",
    lead: "安全校验。",
    componentTag: "EgVerify",
    figmaPageLabel: "CI · canvas `55:3380`",
  },
  "verify-scene-pending": {
    title: "Verify",
    lead: "场景化示例（待 Figma 场景帧）。",
    componentTag: "EgVerifyScene",
    figmaPageLabel: "CI · 场景帧待 MCP",
  },
  detail: {
    title: "Detail",
    lead: "详情。",
    componentTag: "EgDetail",
    figmaPageLabel: "CF · canvas `55:3376`",
  },
  progress: {
    title: "Progress",
    lead: "进度。",
    componentTag: "EgProgress",
    figmaPageLabel: "BH · 页 node 待 MCP",
  },
  "form-submission": {
    title: "FormSubmission",
    componentTag: "EgFormSubmission",
    figmaPageLabel: "BH · 待 MCP",
  },
  "end-feedback-card": {
    title: "EndFeedbackCard",
    componentTag: "EgEndFeedbackCard",
    figmaPageLabel: "BH · 待 MCP",
  },
  reddot: {
    title: "Reddot",
    componentTag: "EgReddot",
    figmaPageLabel: "BH · 待 MCP",
  },
  message: {
    title: "Message",
    componentTag: "EgMessage",
    figmaPageLabel: "BH · 待 MCP",
  },
  toast: {
    title: "Toast",
    componentTag: "EgToast",
    figmaPageLabel: "BH · 待 MCP",
  },
  dialog: {
    title: "Dialog",
    componentTag: "EgDialog",
    figmaPageLabel: "BD · 待 MCP",
  },
  flotation: {
    title: "Flotation",
    componentTag: "EgFlotation",
    figmaPageLabel: "BD · 待 MCP",
  },
  "flotation-trigger": {
    title: "Flotation",
    lead: "触发器。",
    componentTag: "EgFlotationTrigger",
    figmaPageLabel: "BD · 触发器场景待 MCP",
  },
  "flotation-container": {
    title: "Flotation",
    lead: "容器。",
    componentTag: "EgFlotationContainer",
    figmaPageLabel: "BD · 容器场景待 MCP",
  },
  "flotation-slot": {
    title: "Flotation",
    lead: "插槽。",
    componentTag: "EgFlotationSlot",
    figmaPageLabel: "BD · 插槽场景待 MCP",
  },
  popover: {
    title: "Popover",
    componentTag: "EgPopover",
    figmaPageLabel: "BD · 待 MCP",
  },
  tooltip: {
    title: "Tooltip",
    componentTag: "EgTooltip",
    figmaPageLabel: "BC · 待 MCP",
  },
  streamer: {
    title: "Streamer",
    componentTag: "EgStreamer",
    figmaPageLabel: "BE · 待 MCP",
  },
};