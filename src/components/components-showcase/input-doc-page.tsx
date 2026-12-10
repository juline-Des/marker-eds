"use client";

import { useCallback, useState } from "react";
import { Input, type InputProps } from "@/components/eds/input";
import { ComponentsDocLayout } from "@/components/components-showcase/components-doc-layout";
import {
  ComponentDocLayout,
  type DocCustomizeControl,
  type DocPropRow,
} from "@/components/components-showcase/component-doc-layout";
import { cn } from "@/lib/cn";
import {
  inputEventHostClass,
  inputEventSnapshotHostClass,
  inputSnapshotDisabled,
  inputSnapshotModelValue,
  inputSnapshotReadonly,
  isInputInteractiveEvent,
  readInputDocEvent,
  resolveInputPreviewState,
} from "./input-doc-preview";

const INPUT_IMPORT = `import { Input } from "@/components/eds/input";`;

const INPUT_PAGE_LEAD =
  "文本与金额输入框，支持清空、单位与 Max 操作。";

const customizeDefaults = {
  variant: "standard",
  interaction: "full",
  size: "md",
  widthMode: "full",
  placeholder: "请输入",
  disabled: false,
  readonly: false,
  clearable: true,
} as const;

const customizeControls: DocCustomizeControl[] = [
  {
    kind: "select",
    key: "variant",
    label: "类型",
    options: [
      { value: "standard", label: "Standard" },
      { value: "search", label: "Search" },
    ],
  },
  {
    kind: "select",
    key: "interaction",
    label: "交互态",
    options: [
      { value: "full", label: "完整" },
      { value: "default", label: "Default" },
      { value: "hover", label: "Hover" },
      { value: "active", label: "Active" },
      { value: "focus", label: "Focus" },
      { value: "disabled", label: "Disabled" },
      { value: "readonly", label: "Readonly" },
    ],
  },
  {
    kind: "select",
    key: "size",
    label: "尺寸",
    options: [
      { value: "lg", label: "Lg" },
      { value: "md", label: "Md" },
      { value: "sm", label: "Sm" },
    ],
  },
  {
    kind: "select",
    key: "widthMode",
    label: "宽度",
    options: [
      { value: "full", label: "Full" },
      { value: "fixed", label: "Fixed (319px)" },
    ],
  },
  { kind: "boolean", key: "disabled", label: "禁用" },
  { kind: "boolean", key: "readonly", label: "只读" },
  { kind: "boolean", key: "clearable", label: "可清空" },
];

const propRows: DocPropRow[] = [
  {
    name: "value / defaultValue",
    type: "string",
    defaultValue: "''",
    description: "受控或非受控输入值。",
  },
  {
    name: "size",
    type: "'lg' | 'md' | 'sm'",
    defaultValue: "'md'",
    description:
      "三档尺寸；同时作用于输入外壳与字号行高（对应 Figma BA Input）。",
  },
  {
    name: "state",
    type: "'default' | 'active' | 'done'",
    defaultValue: "'default'",
    description:
      "视觉状态：Default、Active（品牌描边高亮）、Done（完成态）。禁用由 disabled 接管。",
  },
  {
    name: "placeholder",
    type: "string",
    defaultValue: "—",
    description: "占位文案。",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "是否禁用。",
  },
  {
    name: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "是否只读。",
  },
  {
    name: "clearable",
    type: "boolean",
    defaultValue: "false",
    description: "聚焦且有值时显示清空按钮。",
  },
  {
    name: "onClear",
    type: "() => void",
    defaultValue: "—",
    description: "点击清空时触发。",
  },
  {
    name: "type",
    type: "'text' | 'search' | …",
    defaultValue: "'text'",
    description: "原生 type；search 时自动展示 leading 搜索图标。",
  },
];

function previewHostClass(widthMode: string) {
  return cn(
    "component-doc__preview-host--input",
    widthMode === "fixed" && "component-doc__preview-host--input-fixed",
  );
}

function InputDocPreviewBody({
  state,
  heroValue,
  onHeroChange,
  onHeroClear,
}: {
  state: Record<string, unknown>;
  heroValue: string;
  onHeroChange: (value: string) => void;
  onHeroClear: () => void;
}) {
  const interaction = readInputDocEvent(state.interaction);
  const interactive = isInputInteractiveEvent(interaction);
  const placeholder = String(state.placeholder ?? "请输入");
  const size = state.size as InputProps["size"];
  const widthMode = String(state.widthMode ?? "full");
  const variant = String(state.variant ?? "standard");
  const clearable = Boolean(state.clearable);

  const eventClass = inputEventHostClass(interaction);
  const snapshotClass = inputEventSnapshotHostClass(interaction);
  const snapshotValue = inputSnapshotModelValue(interaction, placeholder);
  const previewState = resolveInputPreviewState(interaction, placeholder);

  const disabled = interactive
    ? Boolean(state.disabled)
    : inputSnapshotDisabled(interaction);
  const readOnly = interactive
    ? Boolean(state.readonly)
    : inputSnapshotReadonly(interaction);

  const shared: InputProps = {
    size,
    placeholder,
    disabled,
    readOnly,
    clearable,
    type: variant === "search" ? "search" : "text",
    ...previewState,
  };

  const hostClass = cn(
    previewHostClass(widthMode),
    eventClass,
    snapshotClass,
  );

  if (interactive) {
    return (
      <div className={hostClass}>
        <Input
          {...shared}
          value={heroValue}
          onChange={(e) => onHeroChange(e.target.value)}
          onClear={onHeroClear}
          state={
            heroValue && !shared.disabled
              ? shared.state ?? "active"
              : shared.state ?? "default"
          }
        />
      </div>
    );
  }

  return (
    <div className={hostClass}>
      <Input
        {...shared}
        value={snapshotValue}
        readOnly={readOnly || interaction !== "default"}
        onClear={undefined}
      />
    </div>
  );
}

export function InputDocPage() {
  const [heroValue, setHeroValue] = useState("");

  const resetHero = useCallback(() => {
    setHeroValue("");
  }, []);

  return (
    <ComponentsDocLayout
      title="Input"
      lead={INPUT_PAGE_LEAD}
      compactHeader
    >
      <ComponentDocLayout
        componentTag="Input"
        importCode={INPUT_IMPORT}
        customizeControls={customizeControls}
        customizeDefaults={customizeDefaults}
        propRows={propRows}
        propsSectionId="input-props"
        compactPreview
        onResetPreview={resetHero}
        previewHostClassName="flex w-full items-center justify-center"
        renderPreview={(state) => (
          <InputDocPreviewBody
            state={state}
            heroValue={heroValue}
            onHeroChange={setHeroValue}
            onHeroClear={() => setHeroValue("")}
          />
        )}
      />
    </ComponentsDocLayout>
  );
}