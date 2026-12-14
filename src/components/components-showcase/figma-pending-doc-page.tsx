"use client";

import { Text } from "@/components/eds/typography";
import { ComponentsDocLayout } from "./components-doc-layout";
import { ComponentDocLayout } from "./component-doc-layout";

/** eds-desktop 文档壳（Preview / Code）+ 无定制、无 Props；Preview 区说明 Figma 未提供。 */
export function FigmaPendingDocPage({
  title,
  lead,
  componentTag,
  figmaPageLabel,
  importCode = `// ${componentTag} — Apply 待 Figma MCP 对照后补齐`,
}: {
  title: string;
  lead?: string;
  componentTag: string;
  figmaPageLabel: string;
  importCode?: string;
}) {
  return (
    <ComponentsDocLayout title={title} lead={lead} compactHeader>
      <ComponentDocLayout
        componentTag={componentTag}
        importCode={importCode}
        customizeControls={[]}
        customizeDefaults={{}}
        propRows={[]}
        propsSectionId={`${componentTag}-props`}
        previewHostClassName="flex w-full items-start justify-center"
        compactPreview
        renderPreview={() => (
          <div
            className="components-docs__placeholder w-full max-w-[720px] rounded-[var(--radius-md)] border border-dashed border-[var(--stroke-divider-module)] bg-[var(--box-container)] px-6 py-10 text-center"
            data-name="FigmaPendingPreview"
          >
            <Text variant="body-md" as="p">
              Figma 未提供文档画板（{figmaPageLabel}）。对照 Apply 或场景帧后将补齐 Preview
              与 Props；当前不编造 Props。
            </Text>
          </div>
        )}
      />
    </ComponentsDocLayout>
  );
}