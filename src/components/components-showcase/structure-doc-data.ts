import type { DocCustomizeControl, DocPropRow } from "./component-doc-layout";

export const CONTAINER_PAGE_LEAD =
  "标准内容宽度页面容器。Figma：开发时不透明度须为 80%（`--box-container`）。";
export const CONTAINER_IMPORT = `import { EgContainer } from "@/components/eds/container";`;
export const CONTAINER_DEMO_HREF = "/cregis-earn";
export const CONTAINER_DEMO_LABEL = "查看展示页 · EA- Cregis Earn";

export const LAYOUT_PAGE_LEAD =
  "Layout@Cregis 应用外壳（只读）；仅 Page Slot 注入业务内容。";
export const LAYOUT_IMPORT = `import { LayoutAtCregis } from "@/components/templates/layout-at-cregis";`;
export const LAYOUT_USAGE = `<LayoutAtCregis>
  {/* Page Slot */}
</LayoutAtCregis>`;

export const layoutSlotRows: DocPropRow[] = [
  {
    name: "Page Slot",
    type: "ReactNode",
    defaultValue: "—",
    description: "唯一可注入内容的插槽；不得增删改查布局结构。",
  },
];

export const SKID_PAGE_LEAD = "侧滑面板（DD · Apply_Skid@Cregis）。";
export const SKID_IMPORT = `import { ApplySkidCregis } from "@/components/eds/skid";`;

export const skidCustomizeControls: DocCustomizeControl[] = [
  { kind: "boolean", key: "button", label: "Button" },
];

export const skidCustomizeDefaults = { button: true };

export const skidPropRows: DocPropRow[] = [
  {
    name: "button",
    type: "boolean",
    defaultValue: "true",
    description: "Figma Button=Yes|No；控制底部 Combo/Action-Skid。",
  },
];

export const skidSlotRows: DocPropRow[] = [
  {
    name: "Skid Page Solt",
    type: "ReactNode",
    defaultValue: "—",
    description: "侧滑内容区（稿面拼写 Solt）。",
  },
];

export const POPUP_PAGE_LEAD =
  "弹窗模板（DC · Apply_Popup@Cregis · Uses=Detail）。Uses=Reminder / Verify 内容帧待对照，不编造。";
export const POPUP_IMPORT = `import { ApplyPopupCregisDetail } from "@/components/eds/overlay";`;
