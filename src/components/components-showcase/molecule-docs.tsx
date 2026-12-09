import Link from "next/link";
import { ButtonShowcase } from "@/components/gallery/button-showcase";
import { DemoCard, Section } from "@/components/gallery/doc-shell";
import { InputShowcase } from "@/components/gallery/input-showcase";
import { ToggleShowcase } from "@/components/gallery/toggle-showcase";
import { Button } from "@/components/eds/button";
import { Tag } from "@/components/eds/tag";
import { Text } from "@/components/eds/typography";
import { ComponentsDocLayout } from "./components-doc-layout";

export function ButtonDocPage() {
  return (
    <ComponentsDocLayout
      title="Button"
      lead="Brand / Subtle / Danger × Solid / Outline / Text × Lg–Xs，含 Loading 与 Disable（BB）。"
    >
      <Section id="button" title="预览">
        <ButtonShowcase />
      </Section>
    </ComponentsDocLayout>
  );
}

export function InputDocPage() {
  return (
    <ComponentsDocLayout
      title="Input"
      lead="Default、Active（描边高亮）、Done、Disable；支持 Search 与 Textarea（BA）。"
    >
      <Section id="input" title="预览">
        <InputShowcase />
      </Section>
    </ComponentsDocLayout>
  );
}

export function TagDocPage() {
  return (
    <ComponentsDocLayout
      title="Tag"
      lead="System 状态标签：Subtle / Solid 样式（BE）。"
    >
      <Section id="tag" title="预览">
        <DemoCard>
          <div className="flex flex-wrap gap-2">
            <Tag intent="brand">Brand</Tag>
            <Tag intent="success">Success</Tag>
            <Tag intent="warning">Warning</Tag>
            <Tag intent="danger">Danger</Tag>
            <Tag intent="neutral">Neutral</Tag>
            <Tag style="solid" intent="success">
              Solid
            </Tag>
          </div>
        </DemoCard>
      </Section>
    </ComponentsDocLayout>
  );
}

export function SwitchDocPage() {
  return (
    <ComponentsDocLayout
      title="Switch"
      lead="Switch 基础态（BF）；组合态待 Figma 补全。"
    >
      <Section id="switch" title="预览">
        <DemoCard>
          <ToggleShowcase />
        </DemoCard>
      </Section>
    </ComponentsDocLayout>
  );
}

export function PlaceholderDocPage({
  title,
  lead,
  demoHref,
  demoLabel,
}: {
  title: string;
  lead?: string;
  demoHref?: string;
  demoLabel?: string;
}) {
  return (
    <ComponentsDocLayout title={title} lead={lead}>
      <div className="components-docs__placeholder">
        <Text variant="body-md" as="p">
          该组件文档结构与 eds-desktop 对齐；Marker React 实现待接入{" "}
          <code className="font-mono text-[12px]">src/components/eds</code>。
        </Text>
        {demoHref ? (
          <p className="mt-4">
            <Link
              href={demoHref}
              className="text-[var(--text-brand)] font-medium hover:underline"
            >
              {demoLabel ?? "查看示例页"}
            </Link>
          </p>
        ) : null}
      </div>
    </ComponentsDocLayout>
  );
}