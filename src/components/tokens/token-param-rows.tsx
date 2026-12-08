import type { TokenRow } from "@/data/tokens/motion";

export function TokenParamRows({ rows }: { rows: TokenRow[] }) {
  return (
    <div className="flex flex-col gap-2">
      {rows.map((row) => (
        <div
          key={row.name}
          className="grid grid-cols-1 gap-2 border-b border-[#ebebeb] py-2 last:border-0 sm:grid-cols-[minmax(200px,320px)_1fr] sm:gap-8"
        >
          <span className="font-mono text-[13px] text-[#1a1a1a]">{row.name}</span>
          <span className="break-all font-mono text-[12px] text-[#5c5c5c]">
            {row.value}
          </span>
        </div>
      ))}
    </div>
  );
}