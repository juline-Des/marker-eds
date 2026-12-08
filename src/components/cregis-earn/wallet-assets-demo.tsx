/** Static Wallet › Assets body — mirrors work-cregis-desktop WalletAssetsPage structure. */

const ROWS = [
  {
    name: "Bitcoin",
    tag: "多链",
    amount: "0.278 BTC",
    fiat: "≈ $ 30,638.35",
    available: "0.277093 可用",
    processing: "0 处理中",
    collectible: "0 可归集",
  },
  {
    name: "Ethereum",
    tag: "多链",
    amount: "109.1 ETH",
    fiat: "≈ $ 328,508.84",
    available: "109.1 可用",
    processing: "0 处理中",
    collectible: "0 可归集",
  },
  {
    name: "Toncoin",
    amount: "0 TON",
    fiat: "≈ $ 0.00",
    available: "0 可用",
    processing: "0 处理中",
    collectible: "0 可归集",
  },
  {
    name: "Mantle",
    tag: "多链",
    amount: "150,000 MNT",
    fiat: "≈ $ 150,029.25",
    available: "150,000 可用",
    processing: "0 处理中",
    collectible: "0 可归集",
  },
] as const;

export function WalletAssetsDemo() {
  return (
    <div className="desktop-tokens flex h-full min-h-0 flex-col overflow-hidden bg-[var(--box-page)] text-[var(--text-base-primary)]">
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="flex flex-col gap-[var(--spacing-2-5)] px-[var(--spacing-6)] pb-[var(--spacing-4)] pt-[var(--spacing-1)]">
          <header className="flex flex-col gap-[var(--spacing-2)]">
            <div className="flex items-center gap-[var(--scale-05)]">
              <span className="text-[length:var(--body-size-medium)] leading-[var(--body-line-height-medium)] text-[var(--text-base-primary)]">
                总资产
              </span>
            </div>
            <div className="flex items-center justify-between gap-[var(--spacing-4)]">
              <p className="text-[length:var(--body-size-large)] font-medium leading-[var(--body-line-height-large)] tabular-nums text-[var(--text-base-primary)]">
                $ 528,073.32
              </p>
            </div>
          </header>

          <h2 className="pt-[var(--spacing-2)] text-[length:var(--body-size-medium)] font-medium leading-[var(--body-line-height-medium)] text-[var(--text-base-primary)]">
            币种
          </h2>

          <ul className="flex flex-col gap-[var(--spacing-1)]">
            {ROWS.map((row) => (
              <li
                key={row.name}
                className="rounded-[var(--radius-sm)] border border-transparent px-[var(--spacing-3)] py-[var(--spacing-3)] hover:bg-[var(--event-hover)]"
              >
                <div className="flex items-start justify-between gap-[var(--spacing-4)]">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-[var(--spacing-2)]">
                      <span className="text-[length:var(--body-size-medium)] font-medium leading-[var(--body-line-height-medium)]">
                        {row.name}
                      </span>
                      {"tag" in row && row.tag ? (
                        <span className="rounded-[var(--radius-xs)] bg-[var(--box-fill-subtle)] px-[var(--spacing-1)] py-px text-[length:var(--footnote-size)] leading-[var(--footnote-line-height)] text-[var(--text-base-secondary)]">
                          {row.tag}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-[var(--spacing-1)] text-[length:var(--body-size-medium)] leading-[var(--body-line-height-medium)] text-[var(--text-base-primary)]">
                      {row.amount}{" "}
                      <span className="text-[var(--text-base-secondary)]">{row.fiat}</span>
                    </p>
                    <p className="mt-[var(--spacing-2)] text-[length:var(--footnote-size)] leading-[var(--footnote-line-height)] text-[var(--text-base-secondary)]">
                      {row.available} · {row.processing} · {row.collectible}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}