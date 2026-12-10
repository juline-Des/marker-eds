"use client";

import { useMemo, useState } from "react";
import { Avatar, type AvatarSize } from "@/components/eds/avatar";
import { AtomsGallerySearch } from "@/components/components-showcase/atoms-gallery-search";
import { AvatarGallery } from "@/components/components-showcase/avatar-gallery";
import { ComponentsDocLayout } from "@/components/components-showcase/components-doc-layout";
import {
  ComponentDocLayout,
  type DocCustomizeControl,
  type DocPropRow,
} from "@/components/components-showcase/component-doc-layout";
import {
  ATOMS_GALLERY_SEARCH_PLACEHOLDER,
  getAvatarPageLead,
} from "@/lib/showcase-atoms-copy";
import {
  showcaseAvatarManifestCount,
  showcaseAvatarPageNodeId,
  showcaseAvatarSections,
} from "@/lib/showcase-avatar-manifest";

const AVATAR_IMPORT = `import { Avatar } from "@/components/eds/avatar";`;

const customizeDefaults = {
  size: "lg",
  name: "eds-avatar-0",
} as const;

const customizeControls: DocCustomizeControl[] = [
  {
    kind: "select",
    key: "size",
    label: "尺寸",
    options: [
      { value: "xs", label: "Xs" },
      { value: "lg", label: "Lg" },
      { value: "xl", label: "Xl" },
      { value: "2xl", label: "2xl" },
    ],
  },
  {
    kind: "select",
    key: "name",
    label: "资产名",
    options: [
      { value: "eds-avatar-0", label: "eds-avatar-0" },
      { value: "web3-avatar-1", label: "web3-avatar-1" },
      { value: "eds-application-Remittance", label: "eds-application-Remittance" },
      { value: "eds-business-8", label: "eds-business-8" },
    ],
  },
];

const propRows: DocPropRow[] = [
  {
    name: "name",
    type: "string",
    defaultValue: "—",
    description:
      "Figma AJ 页主组件 / 实例名（如 eds-avatar-0、web3-avatar-1、eds-application-Remittance）；与 public/eds 下 SVG 文件名一致（不含 .svg）。",
  },
  {
    name: "size",
    type: "'xs' | 'lg' | 'xl' | '2xl'",
    defaultValue: "'lg'",
    description:
      "头像边长，对应 eds.desktop Scale：`--avatar-xs`、`--avatar-lg`、`--avatar-xl`、`--avatar-2xl`（NavBar-Avatar 预览约 Lg）。",
  },
  {
    name: "alt",
    type: "string",
    defaultValue: "''",
    description: "可选无障碍替代文本；图形头像建议提供简短说明。",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "—",
    description: "附加 class，用于布局容器内对齐。",
  },
];

export function AvatarDocPage({ svgBackedCount }: { svgBackedCount: number }) {
  const [query, setQuery] = useState("");

  const lead = useMemo(
    () =>
      getAvatarPageLead(
        showcaseAvatarManifestCount(),
        svgBackedCount,
        showcaseAvatarPageNodeId,
      ),
    [svgBackedCount],
  );

  return (
    <ComponentsDocLayout
      title="EgAvatar"
      lead={lead}
      afterLead={
        <AtomsGallerySearch
          placeholder={ATOMS_GALLERY_SEARCH_PLACEHOLDER.avatar}
          value={query}
          onChange={setQuery}
          ariaLabel="搜索头像资产"
        />
      }
    >
      <ComponentDocLayout
        componentTag="Avatar"
        importCode={AVATAR_IMPORT}
        customizeControls={customizeControls}
        customizeDefaults={customizeDefaults}
        propRows={propRows}
        propsSectionId="avatar-props"
        previewHostClassName="flex items-center justify-center min-h-[120px]"
        renderPreview={(state) => (
          <Avatar
            name={String(state.name)}
            size={state.size as AvatarSize}
            alt="头像预览"
          />
        )}
      />
      <AvatarGallery sections={showcaseAvatarSections} query={query} />
    </ComponentsDocLayout>
  );
}