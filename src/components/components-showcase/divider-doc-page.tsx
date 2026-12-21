"use client";

import { Divider, type DividerDirection, type DividerType } from "@/components/eds/divider";
import { ComponentsDocLayout } from "./components-doc-layout";
import {
  ComponentDocLayout,
  type DocCustomizeControl,
  type DocPropRow,
} from "./component-doc-layout";
import { cn } from "@/lib/cn";

const DIVIDER_IMPORT = `import { Divider } from "@/components/eds/divider";`;

const customizeDefaults = {
  type: "module",
  direction: "horizontal",
  hide: false,
  dash: false,
} as const;

const customizeControls: DocCustomizeControl[] = [
  {
    kind: "select",
    key: "type",
    label: "类型",
    options: [
      { value: "module", label: "Module" },
      { value: "page", label: "Page" },
      { value: "navigator", label: "Navigator" },
    ],
  },
  {
    kind: "select",
    key: "direction",
    label: "方向",
    options: [
      { value: "horizontal", label: "Horizontal" },
      { value: "vertical", label: "Vertical" },
    ],
  },
  { kind: "boolean", key: "hide", label: "隐藏" },
  { kind: "boolean", key: "dash", label: "虚线" },
];

const propRows: DocPropRow[] = [
  {
    name: "type",
    type: "'module' | 'page' | 'navigator'",
    defaultValue: "'module'",
    description:
      "分割线语义：Module（stroke-sm + eds-module-stroke）、Page（stroke-xs + stroke-divider-page）、Navigator（stroke-xs + base quaternary）。",
  },
  {
    name: "direction",
    type: "'horizontal' | 'vertical'",
    defaultValue: "'horizontal'",
    description:
      "方向；水平为通栏线，垂直为通高线（容器需有高度）。粗细随 type 而定（Module 为 sm，Page / Navigator 为 xs）。",
  },
  {
    name: "hide",
    type: "boolean",
    defaultValue: "false",
    description:
      "为 true 时保留占位不显示线条（如 Combo 可选顶部分隔）。",
  },
  {
    name: "dash",
    type: "boolean",
    defaultValue: "false",
    description:
      "Figma Page Horizontal `Dash=Yes`。仅 type=page 且水平时生效：0.5px 线宽，1px 实线 + 1px 间隔。",
  },
];

function previewHostClass(direction: string) {
  return cn(
    direction === "vertical"
      ? "component-doc__preview-host--vertical"
      : "component-doc__preview-host--horizontal",
  );
}

export function DividerDocPage() {
  return (
    <ComponentsDocLayout
      title="Divider"
      lead="水平与垂直内容分割线（AD · Divider）。"
    >
      <ComponentDocLayout
        componentTag="Divider"
        importCode={DIVIDER_IMPORT}
        customizeControls={customizeControls}
        customizeDefaults={customizeDefaults}
        propRows={propRows}
        propsSectionId="divider-props"
        previewHostClassName="w-full"
        renderPreview={(state) => {
          const direction = state.direction as DividerDirection;
          const type = state.type as DividerType;
          const hide = Boolean(state.hide);
          const dash = Boolean(state.dash);
          return (
            <div className={previewHostClass(direction)}>
              <Divider type={type} direction={direction} hide={hide} dash={dash} />
            </div>
          );
        }}
      />
    </ComponentsDocLayout>
  );
}