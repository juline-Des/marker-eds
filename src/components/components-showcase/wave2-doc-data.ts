import type { DocCustomizeControl, DocPropRow } from "./component-doc-layout";

export const DETAIL_LEAD = "页面详情。";
export const DETAIL_IMPORT = `import { PopupDetail } from "@/components/eds/popup-detail";`;

export const detailCustomizeControls: DocCustomizeControl[] = [
  {
    kind: "select",
    key: "language",
    label: "Language",
    options: [
      { value: "CHS", label: "CHS" },
      { value: "ENG", label: "ENG" },
    ],
  },
];

export const detailPropRows: DocPropRow[] = [
  {
    name: "language",
    type: `"ENG" | "CHS"`,
    defaultValue: `"CHS"`,
    description: "Apply_Item 文案语言（CG · Apply_Popup Detail）。",
  },
];

const feedbackTextControl = (key: string, label: string, defaultValue: string): DocCustomizeControl => ({
  kind: "text",
  key,
  label,
  placeholder: defaultValue,
});

export const toastDoc = {
  import: `import { EdsToast } from "@/components/eds/feedback";`,
  lead: "Toast 轻提示。",
  controls: [
    feedbackTextControl("text", "文案", "Connect to EDS"),
    {
      kind: "select",
      key: "type",
      label: "Type",
      options: [
        { value: "result", label: "Result" },
        { value: "danger", label: "Danger" },
      ],
    },
  ] as DocCustomizeControl[],
  defaults: { text: "Connect to EDS", type: "result" },
  props: [
    {
      name: "text",
      type: "string",
      defaultValue: "Connect to EDS",
      description: "Figma Type=Result / Danger 占位文案。",
    },
    {
      name: "type",
      type: `"result" | "danger"`,
      defaultValue: "result",
      description: "BH · Toast 变体（`55:3067` / `55:3069`）。",
    },
  ] as DocPropRow[],
};

export const formSubmissionDoc = {
  import: `import { EdsFormSubmission } from "@/components/eds/feedback";`,
  lead: "表单提交反馈行。",
  controls: [
    feedbackTextControl("text", "文案", "Connect to EDS"),
    {
      kind: "select",
      key: "type",
      label: "Type",
      options: [
        { value: "notes", label: "Notes" },
        { value: "danger", label: "Danger" },
        { value: "success", label: "Success" },
      ],
    },
    { kind: "boolean", key: "showLink", label: "Link" },
  ] as DocCustomizeControl[],
  defaults: { text: "Connect to EDS", type: "notes", showLink: true },
  props: [
    {
      name: "type",
      type: `"notes" | "danger" | "success"`,
      defaultValue: "notes",
      description: "Figma Form Submission 变体。",
    },
    {
      name: "showLink",
      type: "boolean",
      defaultValue: "true",
      description: "是否展示 Brand Link「Button」。",
    },
  ] as DocPropRow[],
};

export const messageDoc = {
  import: `import { EdsMessage } from "@/components/eds/feedback";`,
  lead: "消息计数胶囊。",
  controls: [
    feedbackTextControl("text", "文案", "0"),
    {
      kind: "select",
      key: "type",
      label: "Type",
      options: [
        { value: "subtle", label: "Subtle" },
        { value: "brand", label: "Brand" },
        { value: "danger", label: "Danger" },
      ],
    },
  ] as DocCustomizeControl[],
  defaults: { text: "0", type: "subtle" },
  props: [
    {
      name: "text",
      type: "string",
      defaultValue: "0",
      description: "Figma 默认数字「0」。",
    },
    {
      name: "type",
      type: `"subtle" | "brand" | "danger"`,
      defaultValue: "subtle",
      description: "BH · Message 变体。",
    },
  ] as DocPropRow[],
};

export const reddotDoc = {
  import: `import { EdsReddot } from "@/components/eds/feedback";`,
  lead: "红点提示。",
  controls: [] as DocCustomizeControl[],
  defaults: {},
  props: [] as DocPropRow[],
};

export const endFeedbackCardDoc = {
  import: `import { EdsEndFeedbackCard } from "@/components/eds/feedback";`,
  lead: "结束反馈卡片。",
  controls: [feedbackTextControl("text", "文案", "I am Text")],
  defaults: { text: "I am Text" },
  props: [
    {
      name: "text",
      type: "string",
      defaultValue: "I am Text",
      description: "Done 状态文案（Figma `55:3091`）。",
    },
  ] as DocPropRow[],
};

export const streamerDoc = {
  import: `import { EdsStreamer } from "@/components/eds/feedback";`,
  lead: "Streamer 横幅提示。",
  controls: [
    feedbackTextControl("text", "文案", "Connect to EDS"),
    {
      kind: "select",
      key: "type",
      label: "Type",
      options: [
        { value: "danger", label: "Danger" },
        { value: "warning", label: "Warning" },
        { value: "info", label: "Info" },
      ],
    },
    { kind: "boolean", key: "showClose", label: "Close" },
  ] as DocCustomizeControl[],
  defaults: { text: "Connect to EDS", type: "danger", showClose: false },
  props: [
    {
      name: "type",
      type: `"danger" | "warning" | "info"`,
      defaultValue: "danger",
      description: "BH · Streamer 变体。",
    },
    {
      name: "showClose",
      type: "boolean",
      defaultValue: "false",
      description: "是否展示关闭图标容器。",
    },
  ] as DocPropRow[],
};

export const dialogDoc = {
  import: `import { PopupDialogDetailPreview } from "@/components/eds/overlay";`,
  lead: "弹窗（DC · Popup Uses=Detail）。",
  controls: [] as DocCustomizeControl[],
  defaults: {},
  props: [] as DocPropRow[],
};

export const popoverDoc = {
  import: `import { ModuleDropdown } from "@/components/eds/overlay";`,
  lead: "Popover（BD · Module Dropdown Apply）。",
  controls: [] as DocCustomizeControl[],
  defaults: {},
  props: [] as DocPropRow[],
};

export const tooltipDoc = {
  import: `import { TooltipSurface } from "@/components/eds/overlay";`,
  lead: "Tooltip 浮层容器。",
  controls: [] as DocCustomizeControl[],
  defaults: {},
  props: [] as DocPropRow[],
};