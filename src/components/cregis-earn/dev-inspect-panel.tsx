"use client";

import { useState } from "react";
import {
  inspectCodeTokenClass,
  resolveInspectPropertyValueTone,
  splitInspectCodeLines,
  tokenizeCssLine,
  tokenizeInspectPropertyCodeValue,
  tokenizeInspectPropertyTokenValue,
} from "@/lib/dev-inspect/code-highlight";
import type { ElementInspectInfo, InspectCodeToken } from "@/lib/dev-inspect/types";

const COPY_FEEDBACK = "已复制";

function TokenLine({ tokens }: { tokens: InspectCodeToken[] }) {
  return (
    <>
      {tokens.map((token, index) => (
        <span key={`${token.kind}-${index}`} className={inspectCodeTokenClass(token.kind)}>
          {token.text}
        </span>
      ))}
    </>
  );
}

export function DevInspectPanel({ info }: { info: ElementInspectInfo }) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyLine = async (line: string, key: string) => {
    if (!line.trim()) return;
    try {
      await navigator.clipboard.writeText(line);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="dev-inspect-detail" data-dev-inspect-copy>
      {info.propertyItems.length > 0 ? (
        <div className="dev-inspect-detail__group">
          <p className="dev-inspect-detail__section-title">属性</p>
          <ul className="dev-inspect-detail__prop-rows">
            {info.propertyItems.map((item) => {
              const tone = resolveInspectPropertyValueTone(item.value, item);
              return (
                <li key={`property-${item.label}`} className="dev-inspect-detail__prop-row">
                  <button
                    type="button"
                    className="dev-inspect-detail__prop-button"
                    disabled={!item.copyLine}
                    onClick={() => copyLine(item.copyLine, `property-${item.label}`)}
                  >
                    <span className="dev-inspect-detail__prop-label">{item.label}</span>
                    <span className="dev-inspect-detail__prop-value-cell">
                      <span className="dev-inspect-detail__prop-value">
                        {tone === "code" ? (
                          <TokenLine tokens={tokenizeInspectPropertyCodeValue(item.value)} />
                        ) : tone === "token" ? (
                          <TokenLine tokens={tokenizeInspectPropertyTokenValue(item.value)} />
                        ) : (
                          item.value
                        )}
                      </span>
                      {copiedKey === `property-${item.label}` ? (
                        <span className="dev-inspect-detail__copy">{COPY_FEEDBACK}</span>
                      ) : null}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      {info.codeSections.map((section) => (
        <div key={section.title} className="dev-inspect-detail__group">
          <p className="dev-inspect-detail__section-title">{section.title}</p>
          <div className="dev-inspect-detail__code-frame">
            <ul className="dev-inspect-detail__code-rows">
              {splitInspectCodeLines(section.content).map((line, index) => {
                const number = index + 1;
                const key = `${section.title}-${number}`;
                return (
                  <li key={key} className="dev-inspect-detail__code-row">
                    <button
                      type="button"
                      className="dev-inspect-detail__code-button"
                      onClick={() => copyLine(line, key)}
                    >
                      <span className="dev-inspect-detail__line-number">{number}</span>
                      <span className="dev-inspect-detail__line-content">
                        <TokenLine tokens={tokenizeCssLine(line)} />
                      </span>
                      {copiedKey === key ? (
                        <span className="dev-inspect-detail__copy">{COPY_FEEDBACK}</span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
