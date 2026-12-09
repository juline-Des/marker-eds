export type ComponentCatalogItem = {
  slug: string;
  label: string;
  labelEn?: string;
  description?: string;
  status: "implemented" | "planned";
};

export type ComponentCatalogGroup = {
  id: string;
  label: string;
  items: ComponentCatalogItem[];
};

export type ComponentCatalogSection = {
  id: "atoms" | "molecules" | "organisms" | "templates";
  label: string;
  labelEn: string;
  items?: ComponentCatalogItem[];
  groups?: ComponentCatalogGroup[];
};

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
        slug: "divider",
        label: "Divider",
        description: "水平与垂直内容分割线。",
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
        items: [
          {
            slug: "input",
            label: "Input",
            description: "文本输入与 Search、Textarea。",
            status: "implemented",
          },
        ],
      },
      {
        id: "molecule-output",
        label: "输出",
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
        items: [
          {
            slug: "switch",
            label: "Switch",
            description: "开关 · BF。",
            status: "implemented",
          },
        ],
      },
      {
        id: "molecule-tag",
        label: "标记",
        items: [
          {
            slug: "tag",
            label: "Tag",
            description: "System 状态标签 · BE。",
            status: "implemented",
          },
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
        items: [
          {
            slug: "nav-bar",
            label: "NavBar",
            status: "planned",
          },
          {
            slug: "module-menu",
            label: "Module Menu",
            status: "planned",
          },
        ],
      },
      {
        id: "organism-data",
        label: "数据",
        items: [
          {
            slug: "data-table",
            label: "Data Table",
            status: "planned",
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
        slug: "layout",
        label: "Layout",
        description: "Layout@Cregis 应用外壳。",
        status: "planned",
      },
      {
        slug: "container",
        label: "Container",
        status: "planned",
      },
    ],
  },
];

export const defaultComponentSlug = "icons";