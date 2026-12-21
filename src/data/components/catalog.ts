import {
  catalogBody,
  catalogFamilyBodyAndScenes,
} from "./catalog-helpers";

export type CatalogChildItem = {
  id: string;
  label: string;
  navSection?: boolean;
  navParent?: string;
  pageSlug?: string;
  standalonePage?: boolean;
};

export type ComponentCatalogItem = {
  slug: string;
  label: string;
  labelEn?: string;
  description?: string;
  status: "implemented" | "planned";
  children?: CatalogChildItem[];
};

export type ComponentCatalogGroup = {
  id: string;
  label: string;
  labelEn?: string;
  items: ComponentCatalogItem[];
};

export type ComponentCatalogSection = {
  id: "atoms" | "molecules" | "organisms" | "templates";
  label: string;
  labelEn: string;
  items?: ComponentCatalogItem[];
  groups?: ComponentCatalogGroup[];
};

const planned = (slug: string, label: string, labelEn?: string): ComponentCatalogItem => ({
  slug,
  label,
  labelEn,
  status: "planned",
});

export const componentCatalog: ComponentCatalogSection[] = [
  {
    id: "atoms",
    label: "原子",
    labelEn: "Atoms",
    items: [
      {
        slug: "icons",
        label: "Icons",
        description: "Desktop 应用 SVG 图标集。",
        status: "implemented",
      },
      {
        slug: "crypto",
        label: "Crypto",
        description: "币种与网络图标。",
        status: "implemented",
      },
      {
        slug: "avatar",
        label: "Avatar",
        description: "用户 / 应用 / 业务头像资产 · AJ。",
        status: "implemented",
      },
      {
        slug: "divider",
        label: "Divider",
        description: "水平与垂直内容分割线；Page 水平线可切换虚线。",
        status: "implemented",
      },
    ],
  },
  {
    id: "molecules",
    label: "分子",
    labelEn: "Molecules",
    groups: [
      {
        id: "molecule-input",
        label: "输入",
        labelEn: "Input",
        items: [
          {
            slug: "input",
            label: "Input",
            description: "文本与金额输入框，支持清空、单位与 Max 操作。",
            status: "implemented",
            children: catalogFamilyBodyAndScenes(
              catalogBody("input-input", "Input", "input-input"),
              "input-scenes",
              [
                { id: "input-combo-input", label: "标准组合" },
                { id: "input-verify-input", label: "验证码" },
                { id: "input-search", label: "搜索框" },
                { id: "input-amount-input", label: "金额输入" },
              ],
            ),
          },
          {
            ...planned("textarea", "Textarea"),
            description: "多行文本输入，支持粘贴与清空。",
            status: "implemented",
          },
          planned("upload", "Upload"),
        ],
      },
      {
        id: "molecule-output",
        label: "输出",
        labelEn: "Output",
        items: [
          {
            slug: "button",
            label: "Button",
            description: "Brand / Subtle / Danger 按钮族。",
            status: "implemented",
          },
        ],
      },
      {
        id: "molecule-toggle",
        label: "切换",
        labelEn: "Toggle",
        items: [
          planned("tab", "Tab"),
          planned("segmented", "Segmented"),
          planned("checkbox", "Checkbox"),
          planned("radio", "Radio"),
          {
            slug: "switch",
            label: "Switch",
            description: "开关 · BF。",
            status: "implemented",
          },
          planned("decide", "Decide"),
        ],
      },
      {
        id: "molecule-tag",
        label: "标记",
        labelEn: "Tag",
        items: [
          {
            slug: "tag",
            label: "Tag",
            description: "System 状态标签 · BE。",
            status: "implemented",
          },
          { ...planned("streamer", "Streamer"), status: "implemented" },
        ],
      },
      {
        id: "molecule-overlay",
        label: "浮层",
        labelEn: "Overlay",
        items: [
          { ...planned("tooltip", "Tooltip"), status: "implemented" },
          { ...planned("popover", "Popover"), status: "implemented" },
          {
            ...planned("flotation", "Flotation"),
            status: "implemented",
            children: catalogFamilyBodyAndScenes(
              catalogBody("flotation", "本体", "flotation"),
              "flotation-scenes",
              [
                { id: "flotation-trigger", label: "触发器" },
                { id: "flotation-container", label: "容器" },
                { id: "flotation-slot", label: "插槽" },
              ],
            ),
          },
          { ...planned("dialog", "Dialog"), status: "implemented" },
        ],
      },
      {
        id: "molecule-feedback",
        label: "反馈",
        labelEn: "Feedback",
        items: [
          { ...planned("toast", "Toast"), status: "implemented" },
          { ...planned("message", "Message"), status: "implemented" },
          { ...planned("reddot", "Reddot"), status: "implemented" },
          {
            ...planned("end-feedback-card", "EndFeedbackCard"),
            status: "implemented",
          },
          {
            ...planned("form-submission", "FormSubmission"),
            status: "implemented",
          },
        ],
      },
      {
        id: "molecule-progress",
        label: "进度",
        labelEn: "Progress",
        items: [
          planned("progress", "Progress"),
          planned("loading", "Loading"),
          planned("countdown", "Countdown"),
        ],
      },
    ],
  },
  {
    id: "organisms",
    label: "有机体",
    labelEn: "Organisms",
    groups: [
      {
        id: "organism-nav",
        label: "导航",
        labelEn: "Navigation",
        items: [
          {
            ...planned("nav-bar", "NavBar"),
            description: "桌面端水平导航条。",
            status: "implemented",
          },
          planned("module-menu", "ModuleMenu"),
        ],
      },
      {
        id: "organism-data",
        label: "数据表",
        labelEn: "Data",
        items: [
          planned("tool-bar", "ToolBar"),
          planned("batch-bar", "BatchBar"),
          {
            ...planned("data-list", "DataList"),
            description: "数据列表。",
            status: "implemented",
          },
          {
            ...planned("pagination", "Pagination"),
            description: "分页器。",
            status: "implemented",
          },
          planned("filter", "Filter"),
        ],
      },
      {
        id: "organism-verify",
        label: "安全",
        labelEn: "Verify",
        items: [
          {
            ...planned("verify", "Verify"),
            description: "安全校验。",
            children: catalogFamilyBodyAndScenes(
              catalogBody("verify", "本体", "verify"),
              "verify-scenes",
              [
                {
                  id: "verify-scene-pending",
                  label: "场景（待 Figma）",
                },
              ],
            ),
          },
        ],
      },
      {
        id: "organism-detail",
        label: "详情",
        labelEn: "Detail",
        items: [
          {
            ...planned("detail", "Detail"),
            description: "页面详情。",
            status: "implemented",
          },
        ],
      },
    ],
  },
  {
    id: "templates",
    label: "模板",
    labelEn: "Templates",
    items: [
      {
        ...planned("container", "Container"),
        description: "标准内容宽度页面容器。",
        status: "implemented",
      },
      {
        slug: "layout",
        label: "Layout",
        description: "Layout@Cregis 应用外壳（只读 Page Slot）。",
        status: "implemented",
      },
      {
        ...planned("popup", "Popup"),
        description: "弹窗模板（DC · Apply_Popup@Cregis）。",
        status: "implemented",
      },
      {
        ...planned("skid", "Skid"),
        description: "侧滑面板（DD · Apply_Skid@Cregis）。",
        status: "implemented",
      },
    ],
  },
];

export const defaultComponentSlug = "icons";