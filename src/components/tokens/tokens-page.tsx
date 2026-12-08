"use client";

import catalog from "@/data/tokens/catalog.json";
import {
  motionBaseRows,
  motionRecipeRows,
  motionSemanticRows,
} from "@/data/tokens/motion";
import { TokenParamRows } from "./token-param-rows";
import { TokenThemeRows } from "./token-theme-rows";
import { TokensSection, TokensShell, TokensSubsection } from "./tokens-shell";

const textStyleOrder = [
  "--text-display",
  "--text-headline",
  "--text-title",
  "--text-body-lg",
  "--text-body-lg-strong",
  "--text-body-md",
  "--text-body-md-strong",
  "--text-body-sm",
  "--text-body-sm-strong",
  "--text-footnote",
  "--text-bar",
];

export function TokensPage() {
  const textStyles = textStyleOrder
    .map((name) => catalog.textStyles.find((t) => t.name === name))
    .filter(Boolean) as Array<{ name: string; value: string }>;

  return (
    <TokensShell>
      <TokensSection id="color-base" title="Color Base" subtitle="基础色 · EDS 材质原色">
        <TokenThemeRows rows={catalog.colorBase} />
      </TokensSection>

      <TokensSection
        id="color-semantic"
        title="Color Semantic"
        subtitle="语义色 · 文本 / 填充 / 描边 / 状态"
      >
        <div className="flex flex-col gap-8">
          {catalog.colorSemanticGroups.map((group) => (
            <div key={group.key}>
              <h3 className="mb-3 text-[14px] font-semibold text-[#5c5c5c]">
                {group.label}
              </h3>
              <TokenThemeRows rows={group.rows} />
            </div>
          ))}
        </div>
      </TokensSection>

      <TokensSection id="scale-base" title="Scale Base" subtitle="4px 基准间距阶梯">
        <TokenParamRows rows={catalog.scaleBase} />
      </TokensSection>

      <TokensSection id="scale-semantic" title="Scale Semantic" subtitle="语义尺度 · 间距 / 圆角 / 线宽">
        <TokensSubsection id="scale-semantic-spacing" title="Spacing">
          <SpacingRows rows={catalog.scaleSemantic.spacing} />
        </TokensSubsection>
        <TokensSubsection id="scale-semantic-radius" title="Radius">
          <TokenParamRows rows={catalog.scaleSemantic.radius} />
        </TokensSubsection>
        <TokensSubsection id="scale-semantic-stroke" title="Stroke">
          <TokenParamRows rows={catalog.scaleSemantic.stroke} />
        </TokensSubsection>
      </TokensSection>

      <TokensSection id="typography-base" title="Typography Base" subtitle="字体栈">
        <TokenParamRows rows={catalog.typographyBase} />
      </TokensSection>

      <TokensSection id="text-style" title="Text Style" subtitle="Composite 文本样式（font 简写）">
        <div className="flex flex-col gap-4">
          {textStyles.map((style) => (
            <TextStyleRow key={style.name} style={style} />
          ))}
        </div>
      </TokensSection>

      <TokensSection
        id="motion-base"
        title="Motion Base"
        subtitle="参考 eds-desktop spec（Marker 待接入 eds-motion.css）"
      >
        <TokenParamRows rows={motionBaseRows} />
      </TokensSection>

      <TokensSection id="motion-recipe" title="Motion Recipe">
        <TokenParamRows rows={motionRecipeRows} />
      </TokensSection>

      <TokensSection id="motion-semantic" title="Motion Semantic">
        <TokenParamRows rows={motionSemanticRows} />
      </TokensSection>

      <TokensSection
        id="effect-semantic"
        title="Effect Semantic"
        subtitle="Marker 已实现投影 class；liquid-glass 等待补全"
      >
        <TokenParamRows
          rows={catalog.effectSemantic.map((e) => ({
            name: e.name,
            value: e.description,
          }))}
        />
        <p className="mt-4 text-[13px] text-[#888]">
          Effect Base（blur / depth 分层）· Marker 待补
        </p>
      </TokensSection>
    </TokensShell>
  );
}

function SpacingRows({
  rows,
}: {
  rows: Array<{ name: string; value: string }>;
}) {
  return (
    <div className="flex flex-col gap-3">
      {rows.map((row) => (
        <div
          key={row.name}
          className="grid grid-cols-[120px_1fr_auto] items-center gap-4"
        >
          <span className="font-mono text-[13px]">{row.name}</span>
          <div
            className="h-3 max-w-full rounded-sm bg-[var(--eds-brand)]"
            style={{ width: `var(${row.name})` }}
          />
          <span className="whitespace-nowrap font-mono text-[12px] text-[#5c5c5c]">
            {row.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function TextStyleRow({ style }: { style: { name: string; value: string } }) {
  const cssVar = style.name;
  return (
    <div className="grid grid-cols-1 gap-2 border-b border-[#ebebeb] py-3 last:border-0 sm:grid-cols-[minmax(200px,280px)_1fr] sm:gap-8">
      <p className="text-[var(--text-primary)]" style={{ font: `var(${cssVar})` }}>
        {style.name.replace("--text-", "").replace(/-/g, " ")}
      </p>
      <span className="break-all font-mono text-[12px] text-[#5c5c5c]">
        {style.name} → {style.value}
      </span>
    </div>
  );
}