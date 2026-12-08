import { cryptoIconUrl, edsIconUrl } from "@/lib/crypto-icon-url";
import {
  formatFiatUsdDisplayFromApprox,
  formatWalletAssetsTotalFiatDisplay,
  resolveWalletAssetAvailabilityDisplay,
  WALLET_ASSETS_LIST_ROWS,
} from "@/lib/wallet-assets-data";

function CryptoIcon({ name, size }: { name: string; size: "md" | "xs" }) {
  const dim = size === "md" ? "var(--avatar-xl)" : "var(--avatar-xs)";
  return (
    <span className="wallet-assets-crypto" style={{ width: dim, height: dim }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={cryptoIconUrl(name)} />
    </span>
  );
}

function AssetRowTrailing({
  multichain,
  showSendCollect,
  collectEnabled,
}: {
  multichain: boolean;
  showSendCollect?: boolean;
  collectEnabled?: boolean;
}) {
  if (showSendCollect) {
    return (
      <div className="wallet-assets-actions">
        <button type="button" className="wallet-assets-btn-text">
          发送
        </button>
        <button
          type="button"
          className="wallet-assets-btn-collection"
          disabled={collectEnabled === false}
        >
          归集
        </button>
      </div>
    );
  }
  if (multichain) {
    return (
      <span className="wallet-assets-expand-icon" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={edsIconUrl("eds-arrow-down-mini-ios")} />
      </span>
    );
  }
  return null;
}

export function WalletAssetsDemo() {
  const totalBalance = formatWalletAssetsTotalFiatDisplay(WALLET_ASSETS_LIST_ROWS);

  return (
    <div className="desktop-tokens flex h-full min-h-0 flex-col overflow-hidden bg-[var(--box-page)] text-[var(--text-base-primary)]">
      <div className="wallet-assets-scroll">
        <main className="wallet-assets-content">
          <section className="wallet-assets-header">
            <div className="wallet-assets-label-row">
              <span className="typography-body-medium text-[var(--text-base-primary)]">
                总资产
              </span>
              <div className="wallet-assets-label-actions">
                <button
                  type="button"
                  className="wallet-assets-icon-btn"
                  aria-label="账户总览说明"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" src={edsIconUrl("eds-information")} />
                </button>
                <button
                  type="button"
                  className="wallet-assets-icon-btn"
                  aria-label="隐藏余额估值"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" src={edsIconUrl("eds-eye")} />
                </button>
              </div>
            </div>
            <div className="flex min-w-0 items-center justify-between gap-[var(--spacing-4)]">
              <p className="typography-display tabular-nums">{totalBalance}</p>
            </div>
          </section>

          <div className="wallet-assets-section-divider">
            <div className="wallet-assets-divider-page" role="separator" />
          </div>

          <section className="wallet-assets-currency-section">
            <div className="wallet-assets-section-heading">
              <h2 className="typography-body-small-strong wallet-assets-section-title">币种</h2>
              <button type="button" className="wallet-assets-section-action typography-footnote-strong">
                <span>币种管理</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" src={edsIconUrl("eds-list-editor")} />
              </button>
            </div>

            <div className="wallet-assets-rows">
              {WALLET_ASSETS_LIST_ROWS.map((row) => {
                const labels = resolveWalletAssetAvailabilityDisplay(row);
                return (
                  <article key={row.id} className="wallet-assets-row">
                    <div className="wallet-assets-row-leading">
                      <CryptoIcon name={row.cryptoName} size="md" />
                      <div className="wallet-assets-copy">
                        <div className="wallet-assets-text-stack">
                          <div className="wallet-assets-title-row">
                            <span className="typography-body-medium text-[var(--text-base-primary)]">
                              {row.displayName}
                            </span>
                            {row.multichain ? (
                              <span className="wallet-assets-tag-stroke-subtle">多链</span>
                            ) : null}
                          </div>
                          <div className="wallet-assets-balance-meta">
                            <p className="typography-footnote wallet-assets-balance-line">
                              {row.amountText} ≈ {formatFiatUsdDisplayFromApprox(row.fiatApprox)}
                            </p>
                            <span className="typography-footnote wallet-assets-status">
                              {labels.available} 可用
                            </span>
                            <span className="wallet-assets-divider-nav" aria-hidden />
                            <span className="typography-footnote wallet-assets-status">
                              {labels.processing} 处理中
                            </span>
                            <span className="wallet-assets-divider-nav" aria-hidden />
                            <span className="typography-footnote wallet-assets-status">
                              {labels.collectible} 可归集
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="wallet-assets-trailing">
                      <AssetRowTrailing
                        multichain={row.multichain}
                        showSendCollect={row.showSendCollect}
                        collectEnabled={row.collectEnabled}
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

/** Toolbar refresh affordance — used in `LayoutAtCregis` Apply_ToolBar@Cregis. */
export function WalletAssetsToolbarRefresh() {
  return (
    <button type="button" className="wallet-assets-toolbar-refresh" aria-label="刷新">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={edsIconUrl("eds-arrow-refresh")} />
    </button>
  );
}