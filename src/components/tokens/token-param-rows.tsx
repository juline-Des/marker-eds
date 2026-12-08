import type { TokenRow } from "@/data/tokens/motion";

export function TokenParamRows({ rows }: { rows: TokenRow[] }) {
  return (
    <div className="tokens-showcase__token-list">
      {rows.map((row) => (
        <div
          key={row.name}
          className="tokens-showcase__param-row tokens-showcase__token-row-hover"
        >
          <span className="tokens-showcase__token-name tokens-showcase__token-name--mono">
            {row.name}
          </span>
          <span className="tokens-showcase__token-value">{row.value}</span>
        </div>
      ))}
    </div>
  );
}