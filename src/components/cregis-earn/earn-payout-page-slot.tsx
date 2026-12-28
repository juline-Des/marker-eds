"use client";

import { EarnTxCopyValue } from "@/components/cregis-earn/earn-tx-copy-tooltip";
import { ListL } from "@/components/eds/list-l";
import { ListOperation } from "@/components/eds/list-operation";
import { Paginer } from "@/components/eds/paginer";
import { edsIconUrl } from "@/lib/crypto-icon-url";
import "@/styles/cregis-earn-page.css";

export type EarnPayoutRow = {
  id: string;
  coin: string;
  coinName: string;
  chain: string;
  wallet: string;
  address: string;
  remark: string;
};

/** 默认展示 10 个字符，超出省略。完整地址在弹窗里看。 */
export function earnPayoutAddressDisplay(address: string) {
  return address.length > 10 ? `${address.slice(0, 10)}...` : address;
}

/**
 * HP 参考图「回款地址」三行。完整地址参考图未给出，弹窗用可还原的完整值。
 * 列表样式复用理财账户交易记录。
 */
export const EARN_PAYOUT_ROWS: EarnPayoutRow[] = [
  {
    id: "usdt-trust",
    coin: "USDT",
    coinName: "eds-usdt-tether usd",
    chain: "TRC20",
    wallet: "Trust Wallet",
    address: "0xf3dc8a21b9418e4c70bf295ba39a1b2c3d4e5f67",
    remark: "主钱包",
  },
  {
    id: "usdc-metamask",
    coin: "USDC",
    coinName: "eds-usdc-usdcoin",
    chain: "ERC20",
    wallet: "MetaMask",
    address: "0xf3dc19c04e9418e4a70bf295ba39a1b2c3d4e5f68",
    remark: "冷钱包",
  },
  {
    id: "eth-imtoken",
    coin: "ETH",
    coinName: "eds-eth-ethereum",
    chain: "ERC20",
    wallet: "imToken",
    address: "0xf3dc77aa119418e4b70bf295ba39a1b2c3d4e5f69",
    remark: "大额归集地址",
  },
];

const PAGE_SIZE = 8;
const ROW_TOPS = [0, 66, 132, 198, 264, 330, 396, 462] as const;

function TableHeaderCell({
  labels,
  className,
  end,
}: {
  labels: string[];
  className: string;
  end?: boolean;
}) {
  return (
    <div
      className={`cregis-earn-page__th ${className}${end ? " cregis-earn-page__th--end" : ""}`}
      data-name="Table Header"
    >
      <div
        className={`cregis-earn-page__th-raw${end ? " cregis-earn-page__th-raw--end" : ""}`}
        data-name="Raw"
      >
        {labels.map((label) => (
          <span key={label} className="cregis-earn-page__th-label" data-name="Item">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function EarnPayoutPageSlot({
  page,
  onPageChange,
}: {
  page: number;
  onPageChange: (page: number) => void;
}) {
  const pageCount = Math.max(1, Math.ceil(EARN_PAYOUT_ROWS.length / PAGE_SIZE));
  const safePage = Math.min(Math.max(page, 1), pageCount);
  const visible = EARN_PAYOUT_ROWS.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div
      className="cregis-earn-page cregis-earn-payout"
      data-name="Page Slot"
    >
      <div className="cregis-earn-payout__toolbar">
        <p className="cregis-earn-payout__title">回款地址</p>
        <button type="button" className="cregis-earn-payout__add" data-name="Decor">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src={edsIconUrl("eds-add")} />
          新增
        </button>
      </div>

      <div className="cregis-earn-page__table-rule cregis-earn-payout__table-rule" data-name="Divider" />
      <div className="cregis-earn-page__table-head-bg cregis-earn-payout__table-head-bg" data-name="Data Table-BG." />
      <div className="cregis-earn-page__table-header cregis-earn-payout__table-header" data-name="Frame 2">
        <TableHeaderCell className="cregis-earn-payout__th--coin" labels={["币种"]} />
        <TableHeaderCell className="cregis-earn-payout__th--chain" labels={["链类型"]} />
        <TableHeaderCell className="cregis-earn-payout__th--wallet" labels={["钱包"]} />
        <TableHeaderCell className="cregis-earn-payout__th--address" labels={["地址"]} />
        <TableHeaderCell className="cregis-earn-payout__th--remark" labels={["备注"]} />
        <TableHeaderCell className="cregis-earn-payout__th--op" labels={["操作"]} end />
      </div>

      <div className="cregis-earn-page__rows cregis-earn-payout__rows" data-name="List Scroll">
        {visible.map((row, index) => (
          <div
            key={row.id}
            className="cregis-earn-page__row cregis-earn-payout__row motion-ease is-paint"
            style={{ top: ROW_TOPS[index] }}
            data-name="List"
          >
            <ListL
              className="cregis-earn-page__cell cregis-earn-payout__cell--coin"
              icon={false}
              text={false}
              coin
              coinName={row.coinName}
              primary={row.coin}
            />
            <ListL
              className="cregis-earn-page__cell cregis-earn-payout__cell--chain"
              icon={false}
              text={false}
              coin={false}
              primary={row.chain}
            />
            <ListL
              className="cregis-earn-page__cell cregis-earn-payout__cell--wallet"
              icon={false}
              text={false}
              coin={false}
              primary={row.wallet}
            />
            <ListL
              className="cregis-earn-page__cell cregis-earn-payout__cell--address"
              icon={false}
              text={false}
              coin={false}
              primary={earnPayoutAddressDisplay(row.address)}
              primaryContent={
                <EarnTxCopyValue
                  display={earnPayoutAddressDisplay(row.address)}
                  full={row.address}
                  copyLabel={`复制地址 ${row.address}`}
                  align="start"
                />
              }
            />
            <ListL
              className="cregis-earn-page__cell cregis-earn-payout__cell--remark"
              icon={false}
              text={false}
              coin={false}
              primary={row.remark}
            />
            <ListOperation
              className="cregis-earn-page__cell cregis-earn-payout__cell--op"
              list="Large"
              number="More"
              secondaryLabel="编辑"
              primaryLabel="删除"
            />
          </div>
        ))}
      </div>

      <Paginer
        className="cregis-earn-page__paginer"
        totalResults={EARN_PAYOUT_ROWS.length}
        activePage={safePage}
        pageCount={pageCount}
        showStatistics={false}
        onPageChange={onPageChange}
      />
    </div>
  );
}
