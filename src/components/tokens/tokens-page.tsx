"use client";

import catalog from "@/data/tokens/catalog.json";
import {
  motionBaseRows,
  motionRecipeRows,
  motionSemanticRows,
} from "@/data/tokens/motion";
import { TokenParamRows } from "./token-param-rows";
import { TokenThemeRows } from "./token-theme-rows";
import {
  TokensPageHeader,
  TokensSection,
  TokensShell,
  TokensSubsection,
} from "./tokens-shell";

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
      <TokensPageHeader />

      <TokensSection id="color-base" title="Color Base">
        <TokenThemeRows rows={catalog.colorBase} />
      </TokensSection>

      <TokensSection id="color-semantic" title="Color Semantic">
        <div className="tokens-showcase__color-semantics">
          {catalog.colorSemanticGroups.map((group) => (
            <div key={group.key} className="tokens-showcase__color-group">
              <h3 className="tokens-showcase__color-group-title">
                {group.label}
              </h3>
              <TokenThemeRows rows={group.rows} />
            </div>
          ))}
        </div>
      </TokensSection>

      <TokensSection id="scale-base" title="Scale Base">
        <TokenParamRows rows={catalog.scaleBase} />
      </TokensSection>

      <TokensSection id="scale-semantic" title="Scale Semantic">
        <div className="flex flex-col gap-[var(--scale-8)]">
          <TokensSubsection id="scale-semantic-spacing" title="Spacing">
            <SpacingRows rows={catalog.scaleSemantic.spacing} />
          </TokensSubsection>
          <TokensSubsection id="scale-semantic-radius" title="Radius">
            <TokenParamRows rows={catalog.scaleSemantic.radius} />
          </TokensSubsection>
          <TokensSubsection id="scale-semantic-stroke" title="Stroke">
            <TokenParamRows rows={catalog.scaleSemantic.stroke} />
          </TokensSubsection>
        </div>
      </TokensSection>

      <TokensSection id="typography-base" title="Typography Base">
        <TokenParamRows rows={catalog.typographyBase} />
      </TokensSection>

      <TokensSection id="text-style" title="Text Style">
        <div className="tokens-showcase__type-stack">
          {textStyles.map((style) => (
            <TextStyleRow key={style.name} style={style} />
          ))}
        </div>
      </TokensSection>

      <TokensSection id="motion-base" title="Motion Base">
        <p className="tokens-showcase__note-muted">
          Spec from eds-desktop; Marker 待接入 eds-motion.css
        </p>
        <TokenParamRows rows={motionBaseRows} />
      </TokensSection>

      <TokensSection id="motion-recipe" title="Motion Recipe">
        <TokenParamRows rows={motionRecipeRows} />
      </TokensSection>

      <TokensSection id="motion-semantic" title="Motion Semantic">
        <TokenParamRows rows={motionSemanticRows} />
      </TokensSection>

      <TokensSection id="effect-semantic" title="Effect Semantic">
        <TokenParamRows
          rows={catalog.effectSemantic.map((e) => ({
            name: e.name,
            value: e.description,
          }))}
        />
        <p className="tokens-showcase__note-muted">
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
    <div className="tokens-showcase__spacing-list">
      {rows.map((row) => (
        <div key={row.name} className="tokens-showcase__spacing-row">
          <span className="tokens-showcase__token-name">{row.name}</span>
          <div
            className="tokens-showcase__spacing-bar"
            style={{ width: `var(${row.name})` }}
          />
          <span className="tokens-showcase__token-value">
            {row.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function TextStyleRow({ style }: { style: { name: string; value: string } }) {
  const label = style.name.replace("--text-", "").replace(/-/g, " ");
  return (
    <div className="tokens-showcase__type-row tokens-showcase__token-row-hover">
      <div
        className="tokens-showcase__type-sample"
        style={{ font: `var(${style.name})` }}
      >
        {label}
      </div>
      <span className="tokens-showcase__token-value">
        {style.name} → {style.value}
      </span>
    </div>
  );
}