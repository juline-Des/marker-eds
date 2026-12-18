"use client";

import Link from "next/link";
import docPropRows from "@/data/figma/doc-prop-rows.json";
import { ComponentsDocLayout } from "@/components/components-showcase/components-doc-layout";
import {
  ComponentDocLayout,
  PropsTable,
  type DocCustomizeControl,
  type DocPropRow,
} from "@/components/components-showcase/component-doc-layout";
import {
  ContainerDocPreview,
  DataListDocPreview,
  LayoutDocPreview,
  NavBarDocPreview,
  PaginerDocPreview,
  PopupDocPreview,
  SkidDocPreview,
  TextareaDocPreview,
} from "@/components/components-showcase/figma-doc-previews";
import {
  PAGINATION_MARKER_IMPORT,
  PAGINATION_PAGE_LEAD,
  paginationCustomizeControls,
  paginationCustomizeDefaults,
  paginationPropRows,
} from "@/components/components-showcase/pagination-doc-data";
import { DataListComboGallery } from "@/components/components-showcase/data-list-combo-gallery";
import {
  DATA_LIST_COMBO_IMPORT,
  DATA_LIST_MARKER_IMPORT,
  DATA_LIST_PAGE_LEAD,
  dataListCustomizeControls,
  dataListCustomizeDefaults,
  dataListPropRows,
  dataListSlotRows,
  listLPropRows,
  listOperationPropRows,
  listSPropRows,
  listStatusPropRows,
} from "@/components/components-showcase/data-list-doc-data";
import { Section } from "@/components/gallery/doc-shell";
import {
  CONTAINER_DEMO_HREF,
  CONTAINER_DEMO_LABEL,
  CONTAINER_IMPORT,
  CONTAINER_PAGE_LEAD,
  LAYOUT_IMPORT,
  LAYOUT_PAGE_LEAD,
  LAYOUT_USAGE,
  layoutSlotRows,
  POPUP_IMPORT,
  POPUP_PAGE_LEAD,
  SKID_IMPORT,
  SKID_PAGE_LEAD,
  skidCustomizeControls,
  skidCustomizeDefaults,
  skidPropRows,
  skidSlotRows,
} from "@/components/components-showcase/structure-doc-data";

function ShowcaseDemoLink() {
  return (
    <p className="mt-2">
      <Link
        href={CONTAINER_DEMO_HREF}
        className="font-medium text-[var(--text-brand)] hover:underline"
      >
        {CONTAINER_DEMO_LABEL}
      </Link>
      <span className="ml-2 text-[length:var(--footnote-size)] text-[var(--text-base-secondary)]">
        （对齐 work-cregis-desktop 展示页链接形态）
      </span>
    </p>
  );
}

const NAVBAR_IMPORT = `import { EgNavBar } from '@eds/desktop-components';`;
const TEXTAREA_IMPORT = `import { Textarea } from "@/components/eds/input";`;

const containerCustomizeControls: DocCustomizeControl[] = [
  {
    kind: "select",
    key: "pageBg",
    label: "背景位置",
    options: [
      { value: "none", label: "无" },
      { value: "right", label: "右侧" },
      { value: "center", label: "居中" },
    ],
  },
];

const textareaCustomizeControls: DocCustomizeControl[] = [
  {
    kind: "select",
    key: "widthMode",
    label: "宽度",
    options: [
      { value: "fixed", label: "固定" },
      { value: "full", label: "全宽" },
    ],
  },
  { kind: "text", key: "placeholder", label: "占位符" },
  { kind: "boolean", key: "disabled", label: "禁用" },
  { kind: "boolean", key: "readonly", label: "只读" },
];

export function ContainerDocPage() {
  return (
    <ComponentsDocLayout
      title="Container"
      lead={CONTAINER_PAGE_LEAD}
      afterLead={<ShowcaseDemoLink />}
      compactHeader
    >
      <ComponentDocLayout
        componentTag="EgContainer"
        importCode={CONTAINER_IMPORT}
        customizeControls={containerCustomizeControls}
        customizeDefaults={{ pageBg: "none" }}
        propRows={docPropRows.containerPropRows as DocPropRow[]}
        propsSectionId="container-props"
        previewHostClassName="flex w-full items-center justify-center"
        compactPreview
        renderPreview={(state) => (
          <ContainerDocPreview pageBg={String(state.pageBg ?? "none")} />
        )}
      />
    </ComponentsDocLayout>
  );
}

export function LayoutDocPage() {
  return (
    <ComponentsDocLayout
      title="Layout"
      lead={LAYOUT_PAGE_LEAD}
      afterLead={<ShowcaseDemoLink />}
      compactHeader
    >
      <ComponentDocLayout
        componentTag="LayoutAtCregis"
        importCode={LAYOUT_IMPORT}
        customizeControls={[]}
        customizeDefaults={{}}
        propRows={[]}
        slotRows={layoutSlotRows}
        propsSectionId="layout-props"
        previewHostClassName="flex w-full items-start justify-center overflow-hidden"
        compactPreview
        docClassName="component-doc--layout-preview"
        usageSnippetOverride={LAYOUT_USAGE}
        renderPreview={() => <LayoutDocPreview />}
      />
    </ComponentsDocLayout>
  );
}

export function SkidDocPage() {
  return (
    <ComponentsDocLayout title="Skid" lead={SKID_PAGE_LEAD} compactHeader>
      <ComponentDocLayout
        componentTag="ApplySkidCregis"
        importCode={SKID_IMPORT}
        customizeControls={skidCustomizeControls}
        customizeDefaults={skidCustomizeDefaults}
        propRows={skidPropRows}
        slotRows={skidSlotRows}
        propsSectionId="skid-props"
        previewHostClassName="flex w-full items-start justify-center overflow-hidden"
        compactPreview
        docClassName="component-doc--skid-preview"
        renderPreview={(state) => <SkidDocPreview state={state} />}
      />
    </ComponentsDocLayout>
  );
}

export function PopupDocPage() {
  return (
    <ComponentsDocLayout title="Popup" lead={POPUP_PAGE_LEAD} compactHeader>
      <ComponentDocLayout
        componentTag="ApplyPopupCregis"
        importCode={POPUP_IMPORT}
        customizeControls={[]}
        customizeDefaults={{}}
        propRows={[]}
        propsSectionId="popup-props"
        previewHostClassName="flex w-full items-start justify-center overflow-hidden"
        compactPreview
        docClassName="component-doc--popup-apply-preview"
        usageSnippetOverride='<ApplyPopupCregis uses="Detail" />'
        renderPreview={() => <PopupDocPreview />}
      />
    </ComponentsDocLayout>
  );
}

export function NavBarDocPage() {
  return (
    <ComponentsDocLayout
      title="NavBar"
      lead="桌面端水平导航条。"
      compactHeader
    >
      <ComponentDocLayout
        componentTag="EgNavBar"
        importCode={NAVBAR_IMPORT}
        customizeControls={[]}
        customizeDefaults={{}}
        propRows={docPropRows.navBarPropRows as DocPropRow[]}
        propsSectionId="navbar-props"
        previewHostClassName="flex w-full items-center justify-center"
        compactPreview
        docClassName="component-doc--navbar-apply-preview"
        usageSnippetOverride="<EgNavBar />"
        renderPreview={() => <NavBarDocPreview />}
      />
    </ComponentsDocLayout>
  );
}

export function PaginationDocPage() {
  return (
    <ComponentsDocLayout
      title="Pagination"
      lead={PAGINATION_PAGE_LEAD}
      compactHeader
    >
      <ComponentDocLayout
        componentTag="EgPaginer"
        importCode={PAGINATION_MARKER_IMPORT}
        customizeControls={paginationCustomizeControls}
        customizeDefaults={paginationCustomizeDefaults}
        propRows={paginationPropRows}
        propsSectionId="pagination-props"
        previewHostClassName="flex w-full items-start justify-center overflow-hidden"
        compactPreview
        docClassName="component-doc--paginer-preview"
        renderPreview={(state) => <PaginerDocPreview state={state} />}
      />
    </ComponentsDocLayout>
  );
}

export function DataListDocPage() {
  return (
    <ComponentsDocLayout
      title="DataList"
      lead={DATA_LIST_PAGE_LEAD}
      compactHeader
    >
      <ComponentDocLayout
        componentTag="DataList"
        importCode={DATA_LIST_MARKER_IMPORT}
        customizeControls={dataListCustomizeControls}
        customizeDefaults={dataListCustomizeDefaults}
        propRows={dataListPropRows}
        slotRows={dataListSlotRows}
        propsSectionId="data-list-props"
        previewHostClassName="flex w-full items-start justify-center overflow-hidden"
        compactPreview
        docClassName="component-doc--data-list-preview"
        snippetOmitKeys={["rowCount"]}
        renderPreview={(state) => <DataListDocPreview state={state} />}
      />

      <Section
        id="data-list-combo"
        title="Combo"
        description="Figma CE Combo（367:12673）：List=L / List=S / List=Status / List=Operation。"
      >
        <p className="mb-4 font-mono text-[12px] leading-[18px] text-[var(--text-tertiary)]">
          {DATA_LIST_COMBO_IMPORT}
        </p>
        <DataListComboGallery />
      </Section>

      <PropsTable
        title="List=L Props"
        sectionId="list-l-props"
        rows={listLPropRows}
      />
      <PropsTable
        title="List=S Props"
        sectionId="list-s-props"
        rows={listSPropRows}
      />
      <PropsTable
        title="List=Status Props"
        sectionId="list-status-props"
        rows={listStatusPropRows}
      />
      <PropsTable
        title="List=Operation Props"
        sectionId="list-operation-props"
        rows={listOperationPropRows}
      />
    </ComponentsDocLayout>
  );
}

export function TextareaDocPage() {
  return (
    <ComponentsDocLayout
      title="Textarea"
      lead="多行文本输入，支持粘贴与清空。"
      compactHeader
    >
      <ComponentDocLayout
        componentTag="Textarea"
        importCode={TEXTAREA_IMPORT}
        customizeControls={textareaCustomizeControls}
        customizeDefaults={{
          placeholder: "请输入",
          widthMode: "full",
          disabled: false,
          readonly: false,
        }}
        propRows={docPropRows.textareaPropRows as DocPropRow[]}
        propsSectionId="textarea-props"
        previewHostClassName="flex w-full items-center justify-center"
        compactPreview
        renderPreview={(state) => <TextareaDocPreview state={state} />}
      />
    </ComponentsDocLayout>
  );
}