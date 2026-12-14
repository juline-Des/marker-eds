import type { DocCustomizeControl, DocPropRow } from "./component-doc-layout";

export const PAGINATION_MARKER_IMPORT = `import { Paginer } from "@/components/eds/paginer";`;

export const PAGINATION_PAGE_LEAD = "分页器。";

export const paginationCustomizeDefaults = {
  totalResults: "8",
  showStatistics: true,
} as const;

export const paginationCustomizeControls: DocCustomizeControl[] = [
  { kind: "text", key: "totalResults", label: "Total Results" },
  { kind: "boolean", key: "showStatistics", label: "Statistics" },
];

export const paginationPropRows: DocPropRow[] = [
  {
    name: "totalResults",
    type: "number",
    defaultValue: "8",
    description: "Paginer-Data Volume（Figma 默认 8）。",
  },
  {
    name: "activePage",
    type: "number",
    defaultValue: "1",
    description: "当前页码展示。",
  },
  {
    name: "showStatistics",
    type: "boolean",
    defaultValue: "true",
    description: "是否展示 Paginer-Statistics Combo（Item 0 ×2）。",
  },
];