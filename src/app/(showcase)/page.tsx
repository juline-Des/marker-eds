import Link from "next/link";
import { ButtonShowcase } from "@/components/gallery/button-showcase";
import { DemoCard, Section } from "@/components/gallery/doc-shell";
import { GalleryChrome } from "@/components/gallery/gallery-chrome";
import { InputShowcase } from "@/components/gallery/input-showcase";
import { ToggleShowcase } from "@/components/gallery/toggle-showcase";
import { Button } from "@/components/eds/button";
import { Tag } from "@/components/eds/tag";
import { Text } from "@/components/eds/typography";

const palette = [
  { name: "Brand", token: "--eds-brand" },
  { name: "Danger", token: "--eds-danger" },
  { name: "Warning", token: "--eds-warning" },
  { name: "Base", token: "--eds-base" },
  { name: "Page", token: "--eds-page" },
  { name: "Menu", token: "--eds-menu" },
  { name: "Container", token: "--eds-container" },
  { name: "Subtle fill", token: "--box-fill-subtle" },
] as const;

const spacing = [
  ["0", "var(--scale-0)"],
  ["1", "var(--scale-1)"],
  ["2", "var(--scale-2)"],
  ["3", "var(--scale-3)"],
  ["4", "var(--scale-4)"],
  ["6", "var(--scale-6)"],
  ["8", "var(--scale-8)"],
  ["12", "var(--scale-12)"],
] as const;

export default function Home() {
  return (
    <GalleryChrome>
      <Section
        id="overview"
        title="概览"
        description="基于 Figma「Marker System（Desktop）」实现的 React 代码组件库。包含 eds.desktop 设计令牌（Cregis / UDun 双主题、浅深色）以及 Molecules 层级的首批组件：Button、Input、Tag、Switch。"
      >
        <DemoCard>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <Text variant="title" as="h3">
                从设计到代码
              </Text>
              <Text variant="body-md" muted className="mt-2 max-w-xl">
                在左侧栏底部切换 Cregis（绿）/ UDun（蓝）品牌、浅/深色与界面语言。组件
                API 对齐 Figma 中的 Tone、Variant、Size 命名。
              </Text>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/tokens"
                className="rounded-[var(--radius-sm)] border border-[var(--stroke-outline)] px-4 py-2 text-[13px] font-medium text-[var(--text-brand)] hover:bg-[var(--event-hover)]"
              >
                设计令牌 /tokens
              </Link>
              <Button tone="brand" variant="solid" size="lg">
                主要操作
              </Button>
              <Button tone="subtle" variant="outline" size="lg">
                次要操作
              </Button>
            </div>
          </div>
        </DemoCard>
      </Section>

      <Section
        id="tokens-color"
        title="颜色 · AA"
        description="Primitive 色板与语义变量（节选）。完整分级色阶见 Figma Color Grading 页。"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {palette.map((swatch) => (
            <div
              key={swatch.token}
              className="overflow-hidden rounded-[var(--radius-sm)] border border-[var(--stroke-outline)]"
            >
              <div
                className="h-16"
                style={{ background: `var(${swatch.token})` }}
              />
              <div className="bg-[var(--eds-popup)] px-3 py-2">
                <p className="text-[13px] font-medium">{swatch.name}</p>
                <p className="font-mono text-[11px] text-[var(--text-tertiary)]">
                  {swatch.token}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="tokens-type"
        title="文字 · AB"
        description="EDS Text 字体栈与 Type Scale（与 Figma AB Text 一致）。本地回退 PingFang SC / Source Han Sans SC。"
      >
        <DemoCard>
          <div className="space-y-4">
            <Text variant="display">Display 40/48</Text>
            <Text variant="headline">Headline 25/32</Text>
            <Text variant="title">Title 21/28</Text>
            <Text variant="body-lg">Body Large 17/24</Text>
            <Text variant="body-lg-strong">Body Large Strong</Text>
            <Text variant="body-md">Body Medium 15/22</Text>
            <Text variant="body-md-strong">Body Medium Strong</Text>
            <Text variant="body-sm">Body Small 13/18</Text>
            <Text variant="footnote">Footnote 12/16</Text>
            <Text variant="bar">Bar 11/14</Text>
          </div>
        </DemoCard>
      </Section>

      <Section
        id="tokens-space"
        title="间距 · AC"
        description="4px 基准的 scale 令牌，与圆角阶梯共用命名（--scale-*）。"
      >
        <DemoCard>
          <div className="flex flex-wrap items-end gap-4">
            {spacing.map(([label, width]) => (
              <SpacingScale key={label} label={label} width={width} />
            ))}
          </div>
        </DemoCard>
      </Section>

      <Section
        id="button"
        title="按钮 · BB"
        description="节点 35-2540：Brand / Subtle / Danger × Solid / Outline / Text × Lg–Xs，含 Loading 与 Disable。"
      >
        <ButtonShowcase />
      </Section>

      <Section
        id="input"
        title="输入框 · BA"
        description="Default、Active（描边高亮）、Done、Disable；支持 Search 与 Textarea。"
      >
        <InputShowcase />
      </Section>

      <Section id="tag" title="标签 · BE" description="System 状态标签：Subtle / Solid 样式。">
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

      <Section id="toggle" title="切换 · BF" description="Switch 基础态（组合态待 Figma 补全）。">
        <DemoCard>
          <ToggleShowcase />
        </DemoCard>
      </Section>
    </GalleryChrome>
  );
}

function SpacingScale({ label, width }: { label: string; width: string }) {
  return (
    <div className="text-center">
      <span className="mb-1 block text-[11px] text-[var(--text-tertiary)]">
        {label}
      </span>
      <div
        className="rounded-sm bg-[var(--eds-brand)]"
        style={{ width, height: "var(--scale-6)" }}
      />
    </div>
  );
}