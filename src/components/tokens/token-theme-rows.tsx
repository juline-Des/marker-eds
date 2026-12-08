"use client";

import { themeColumnLabels } from "@/data/tokens/sections";

export type ThemeTokenRow = {
  name: string;
  "cregis-light"?: string;
  "cregis-dark"?: string;
  "udun-light"?: string;
  "udun-dark"?: string;
};

function isHexColor(value: string | undefined) {
  return !!value && /^#([0-9a-f]{3,8})$/i.test(value);
}

function Swatch({ value }: { value?: string }) {
  if (!value) {
    return <span className="tokens-showcase__token-value">—</span>;
  }
  if (isHexColor(value)) {
    return (
      <span className="tokens-showcase__swatch">
        <span
          className="tokens-showcase__swatch-chip"
          style={{ background: value }}
        />
        <span className="tokens-showcase__token-value">{value}</span>
      </span>
    );
  }
  return <span className="tokens-showcase__token-value">{value}</span>;
}

export function TokenThemeRows({ rows }: { rows: ThemeTokenRow[] }) {
  return (
    <div className="tokens-showcase__token-list">
      <div className="tokens-showcase__theme-head max-[1100px]:hidden">
        <span>Token</span>
        {themeColumnLabels.map((col) => (
          <span key={col.key}>{col.label}</span>
        ))}
      </div>
      {rows.map((row) => (
        <div
          key={row.name}
          className="tokens-showcase__theme-row tokens-showcase__token-row-hover"
        >
          <span className="tokens-showcase__token-name tokens-showcase__token-name--mono">
            {row.name}
          </span>
          {themeColumnLabels.map((col) => (
            <ThemeCell key={col.key} label={col.label}>
              <Swatch value={row[col.key]} />
            </ThemeCell>
          ))}
        </div>
      ))}
    </div>
  );
}

function ThemeCell({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-[1100px]:contents">
      <span className="mb-1 block min-[1100px]:hidden tokens-showcase__token-name text-[var(--text-tertiary)]">
        {label}
      </span>
      <div>{children}</div>
    </div>
  );
}