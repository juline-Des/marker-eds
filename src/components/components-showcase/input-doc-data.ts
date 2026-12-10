import type { DocCustomizeControl, DocPropRow } from "./component-doc-layout";

export const INPUT_IMPORT = `import { EgInput } from '@eds/desktop-components';`;

export const INPUT_MARKER_IMPORT = `import { Input } from "@/components/eds/input";`;

export const INPUT_PAGE_LEAD =
  "受控输入值；prefix / suffix 可组合插槽或预置；支持清空、单位与 Max 操作。";

export const customizeDefaults = {
  type: "amount",
  interaction: "full",
  size: "md",
  widthMode: "full",
  fixedWidth: "319",
  placeholder: "请输入",
  disabled: false,
  readonly: false,
  unit: "ETH",
  clearable: true,
  overflowFeedback: false,
  showMax: true,
  maxLabel: "Max",
} as const;

/** 定制区字段顺序与 BA · Input 文档画板一致（首行 5 列）。 */
export const customizeControls: DocCustomizeControl[] = [
  {
    kind: "select",
    key: "type",
    label: "类型",
    options: [
      { value: "standard", label: "文本" },
      { value: "amount", label: "金额" },
    ],
  },
  {
    kind: "select",
    key: "interaction",
    label: "交互",
    options: [
      { value: "full", label: "完整" },
      { value: "default", label: "默认" },
      { value: "hover", label: "悬浮" },
      { value: "active", label: "点击" },
      { value: "focus", label: "聚焦" },
      { value: "disabled", label: "禁用" },
      { value: "readonly", label: "只读" },
    ],
  },
  {
    kind: "select",
    key: "size",
    label: "尺寸",
    options: [
      { value: "lg", label: "大" },
      { value: "md", label: "中" },
      { value: "sm", label: "小" },
      { value: "xs", label: "特小" },
    ],
  },
  {
    kind: "select",
    key: "widthMode",
    label: "宽度",
    options: [
      { value: "adaptive", label: "自适应" },
      { value: "fixed", label: "固定" },
      { value: "full", label: "全宽" },
    ],
  },
  { kind: "text", key: "placeholder", label: "占位符" },
  {
    kind: "text",
    key: "fixedWidth",
    label: "固定宽度",
    placeholder: "319 或 319px",
    visibleWhen: (s) => s.widthMode === "fixed",
  },
  { kind: "text", key: "unit", label: "单位" },
  {
    kind: "boolean",
    key: "disabled",
    label: "禁用",
    visibleWhen: (s) => s.interaction === "full",
  },
  {
    kind: "boolean",
    key: "readonly",
    label: "只读",
    visibleWhen: (s) => s.interaction === "full",
  },
  { kind: "boolean", key: "clearable", label: "清空" },
  {
    kind: "boolean",
    key: "overflowFeedback",
    label: "溢出反馈（自动）",
  },
  {
    kind: "boolean",
    key: "showMax",
    label: "显示 Max",
    visibleWhen: (s) => s.type === "amount",
  },
  {
    kind: "text",
    key: "maxLabel",
    label: "Max 文案",
    visibleWhen: (s) => s.type === "amount" && s.showMax === true,
  },
];

export const propRows: DocPropRow[] = [
  {
    name: "modelValue",
    type: "string",
    defaultValue: "''",
    description: "受控输入值。",
  },
  {
    name: "type",
    type: "'standard' | 'amount'",
    defaultValue: "'standard'",
    description:
      "共用外壳下的类型；amount 默认 decimal 与金额占位。与宽度无关。",
  },
  {
    name: "widthMode",
    type: "'fixed' | 'full'",
    defaultValue: "'fixed'",
    description:
      "宽度仅两种：fixed 固定宽度（由使用方指定具体宽度）；full 占据父容器宽度的 100%。",
  },
  {
    name: "size",
    type: "'lg' | 'md' | 'sm' | 'xs'",
    defaultValue: "'md'",
    description:
      "四档尺寸；xs 为特小（body-small 13px）。同时作用于左右插槽与交互外壳。",
  },
  {
    name: "placeholder",
    type: "string",
    defaultValue: "'请输入'",
    description: "prefix 默认 input 的占位文案。",
  },
  {
    name: "amountPlaceholder",
    type: "string",
    defaultValue: "'0'",
    description:
      "type=amount 时的数值占位；有 unit 时空态显示为「0 ETH」这类组合占位。",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "是否禁用。",
  },
  {
    name: "readonly",
    type: "boolean",
    defaultValue: "false",
    description: "是否只读。",
  },
  {
    name: "unit",
    type: "string",
    defaultValue: "-",
    description:
      "单位。amount 时贴在数值后并随光标移动；standard 时作为 suffix 右侧预置。",
  },
  {
    name: "clearable",
    type: "boolean",
    defaultValue: "true",
    description: "常用 suffix 预置：聚焦且有值时显示清空。",
  },
  {
    name: "overflowFeedback",
    type: "boolean",
    defaultValue: "true",
    description:
      "默认开启；输入内容溢出时 hover 在输入框上方 Popover 展示完整文案。",
  },
  {
    name: "showMax",
    type: "boolean",
    defaultValue: "false",
    description: "常用 suffix 预置：开启后显示 Max；默认关闭，与 type 无关。",
  },
  {
    name: "maxLabel",
    type: "string",
    defaultValue: "'Max'",
    description: "Max 预置按钮文案。",
  },
  {
    name: "inputmode",
    type: "'text' | 'decimal' | 'numeric'",
    defaultValue: "-",
    description: "覆盖原生 inputmode。",
  },
];

export const eventRows: DocPropRow[] = [
  {
    name: "update:modelValue",
    type: "(value: string) => void",
    defaultValue: "-",
    description: "值变化时触发。",
  },
  {
    name: "clear",
    type: "() => void",
    defaultValue: "-",
    description: "点击清空时触发。",
  },
  {
    name: "max",
    type: "() => void",
    defaultValue: "-",
    description: "点击 Max 时触发。",
  },
  {
    name: "focus",
    type: "(event: FocusEvent) => void",
    defaultValue: "-",
    description: "获得焦点时触发。",
  },
  {
    name: "blur",
    type: "(event: FocusEvent) => void",
    defaultValue: "-",
    description: "失去焦点时触发。",
  },
  {
    name: "overflow-change",
    type: "(overflowing: boolean) => void",
    defaultValue: "-",
    description:
      "overflowFeedback 开启时，溢出测量状态变化时触发。",
  },
];

export const slotRows: DocPropRow[] = [
  {
    name: "prefix",
    type: "slot",
    defaultValue: "原生 input（placeholder「请输入」）",
    description:
      "左侧输入区，可任意自定义。不传时用默认 input；传入则整块替换。",
  },
  {
    name: "suffix",
    type: "slot",
    defaultValue: "空（可按 props 组合预置）",
    description:
      "右侧变体区，可任意自定义。常用预置：清空、单位、Max（需对应 props）；传入 slot 则整块替换。",
  },
];