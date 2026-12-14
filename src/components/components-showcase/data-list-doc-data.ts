import type { DocCustomizeControl, DocPropRow } from "./component-doc-layout";

export const DATA_LIST_IMPORT = `import { EgDataList } from '@eds/desktop-components';`;

export const DATA_LIST_MARKER_IMPORT = `import { DataList } from "@/components/eds/data-list";`;

/** Figma page title `CE - Data List 数据列表` — 中文副标题作页头 lead。 */
export const DATA_LIST_PAGE_LEAD = "数据列表。";

export const dataListCustomizeDefaults = {
  size: "Xl",
  showToolbar: true,
  showPaginer: true,
  toolbarTitle: "Item",
  totalResults: 8,
  rowCount: "",
} as const;

export const dataListCustomizeControls: DocCustomizeControl[] = [
  {
    kind: "select",
    key: "size",
    label: "尺寸",
    options: [
      { value: "Xl", label: "Xl" },
      { value: "Md", label: "Md" },
    ],
  },
  { kind: "boolean", key: "showToolbar", label: "ToolBar" },
  { kind: "boolean", key: "showPaginer", label: "Paginer" },
  { kind: "text", key: "toolbarTitle", label: "ToolBar-Title" },
  { kind: "text", key: "totalResults", label: "Total Results" },
  {
    kind: "text",
    key: "rowCount",
    label: "行数",
    placeholder: "默认 Xl=8 / Md=12",
  },
];

export const dataListPropRows: DocPropRow[] = [
  {
    name: "size",
    type: "'Xl' | 'Md'",
    defaultValue: "'Xl'",
    description: "行高与 Apply_Data Table-Grids@Cregis 变体（Xl 66px / Md 48px）。",
  },
  {
    name: "showToolbar",
    type: "boolean",
    defaultValue: "true",
    description: "是否展示 ToolBar Slot（Batch / Refresh / Skid）。",
  },
  {
    name: "showPaginer",
    type: "boolean",
    defaultValue: "true",
    description: "是否展示 Paginer Slot。",
  },
  {
    name: "toolbarTitle",
    type: "string",
    defaultValue: "'Item'",
    description: "ToolBar-Title 文案（Figma `DataList` 默认 Item）。",
  },
  {
    name: "totalResults",
    type: "number",
    defaultValue: "8",
    description: "Paginer-Data Volume 中间数字（Figma 默认 8）。",
  },
  {
    name: "rowCount",
    type: "number | undefined",
    defaultValue: "-",
    description: "数据行数；未传时 Xl=8、Md=12。",
  },
];

export const dataListSlotRows: DocPropRow[] = [
  {
    name: "toolbar",
    type: "slot",
    defaultValue: "-",
    description: "ToolBar Slot；有插槽时替代默认 Apply_ToolBar@Cregis。",
  },
  {
    name: "default",
    type: "slot",
    defaultValue: "-",
    description: "Page Slot 表格区；有插槽时替代默认 Data Table-Grids 列。",
  },
  {
    name: "paginer",
    type: "slot",
    defaultValue: "-",
    description: "Paginer Slot；有插槽时替代默认 Apply_Paginer@Cregis。",
  },
];