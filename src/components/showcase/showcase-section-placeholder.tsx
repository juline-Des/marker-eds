import { ComponentsDocLayout } from "@/components/components-showcase/components-doc-layout";

export function ShowcaseSectionPlaceholder({
  title,
  lead,
}: {
  title: string;
  lead: string;
}) {
  return (
    <ComponentsDocLayout title={title} lead={lead}>
      <div className="components-docs__placeholder">
        <p>与 eds-desktop 同名栏目对齐；Marker 文档内容待接入。</p>
      </div>
    </ComponentsDocLayout>
  );
}