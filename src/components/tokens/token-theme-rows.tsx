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
  if (!value) return <span className="text-[#999]">—</span>;
  if (isHexColor(value)) {
    return (
      <span className="inline-flex items-center gap-2">
        <span
          className="inline-block size-4 shrink-0 rounded border border-black/10"
          style={{ background: value }}
        />
        <span className="break-all font-mono text-[12px] text-[#5c5c5c]">{value}</span>
      </span>
    );
  }
  return (
    <span className="break-all font-mono text-[12px] text-[#5c5c5c]">{value}</span>
  );
}

export function TokenThemeRows({ rows }: { rows: ThemeTokenRow[] }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="hidden grid-cols-[minmax(160px,240px)_repeat(4,minmax(0,1fr))] gap-4 border-b border-[#ebebeb] pb-2 text-[11px] font-medium uppercase tracking-wide text-[#888] lg:grid">
        <span>Token</span>
        {themeColumnLabels.map((col) => (
          <span key={col.key}>{col.label}</span>
        ))}
      </div>
      {rows.map((row) => (
        <div
          key={row.name}
          className="grid grid-cols-1 gap-3 border-b border-[#ebebeb] py-3 last:border-0 lg:grid-cols-[minmax(160px,240px)_repeat(4,minmax(0,1fr))] lg:gap-4"
        >
          <span className="font-mono text-[13px] text-[#1a1a1a]">{row.name}</span>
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
    <div className="lg:contents">
      <span className="mb-1 block text-[11px] font-medium text-[#888] lg:hidden">
        {label}
      </span>
      <div>{children}</div>
    </div>
  );
}