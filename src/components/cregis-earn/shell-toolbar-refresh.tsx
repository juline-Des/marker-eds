import { edsIconUrl } from "@/lib/crypto-icon-url";

export function ShellToolbarRefresh() {
  return (
    <button type="button" className="wallet-assets-toolbar-refresh" aria-label="刷新">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={edsIconUrl("eds-arrow-refresh")} />
    </button>
  );
}