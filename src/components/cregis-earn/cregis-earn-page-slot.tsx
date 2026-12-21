import { ListL } from "@/components/eds/list-l";
import { ListOperation } from "@/components/eds/list-operation";
import { Paginer } from "@/components/eds/paginer";
import { edsIconUrl } from "@/lib/crypto-icon-url";
import "@/styles/cregis-earn-page.css";

export type EarnTxRow = {
  txId: string;
  orderId: string;
  /** Full ids for detail popup (Figma `375:5916`). */
  txIdFull: string;
  orderIdFull: string;
  tripartiteId: string;
  type: string;
  coin: string;
  coinName: string;
  amount: string;
  amountTone: "brand" | "danger";
  hash: string;
  time: string;
};

/** Figma EA- Cregis Earn · 理财账户 sample rows (368:21307 / 369:23243 / 369:23284). */
export const EARN_TX_ROWS: EarnTxRow[] = [
  {
    txId: "TX202407...0001",
    orderId: "ORD20240...1001",
    txIdFull: "TX2024071500002",
    orderIdFull: "ORD20240701002",
    tripartiteId: "Coinbase_order_800389028",
    type: "持仓收益",
    coin: "USDT",
    coinName: "eds-usdt-tether usd",
    amount: "+ 11.12",
    amountTone: "brand",
    hash: "——",
    time: "2027-10-23  12:22:54",
  },
  {
    txId: "TX202407...0002",
    orderId: "ORD20240...1002",
    txIdFull: "TX2024071500003",
    orderIdFull: "ORD20240701003",
    tripartiteId: "Coinbase_order_800389029",
    type: "申购锁仓",
    coin: "USDC",
    coinName: "eds-usdc-usdcoin",
    amount: "+ 50,000.00",
    amountTone: "brand",
    hash: "0xf3dc…9418e4",
    time: "2027-10-23  12:22:54",
  },
  {
    txId: "TX202407...0003",
    orderId: "ORD20240...1003",
    txIdFull: "TX2024071500004",
    orderIdFull: "ORD20240701004",
    tripartiteId: "Coinbase_order_800389030",
    type: "到期兑付",
    coin: "USDC",
    coinName: "eds-usdc-usdcoin",
    amount: "- 30,000.00",
    amountTone: "danger",
    hash: "0xf3dc…9418e4",
    time: "2027-10-23  12:22:54",
  },
  {
    txId: "TX202407...0004",
    orderId: "ORD20240...1004",
    txIdFull: "TX2024071500005",
    orderIdFull: "ORD20240701005",
    tripartiteId: "Coinbase_order_800389031",
    type: "到期兑付",
    coin: "USDC",
    coinName: "eds-usdc-usdcoin",
    amount: "- 30,000.00",
    amountTone: "danger",
    hash: "0xf3dc…9418e4",
    time: "2027-10-23  12:22:54",
  },
];

/** Page Slot 相对坐标：Figma List tops 320/386/452/518 − Page Slot top 61 */
const ROW_TOPS = [259, 325, 391, 457] as const;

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
        {labels.map((label, i) => (
          <span key={label} className="contents">
            {i > 0 ? <span className="cregis-earn-page__th-pipe" data-name="Divider" /> : null}
            <span className="cregis-earn-page__th-label" data-name="Item">
              {label}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Page Slot content — Figma `EA- Cregis Earn 理财账户` business frame.
 * Shell (`Layout@Cregis`) stays read-only; cells use Marker/eds `List=L` / `List=Operation` / `Paginer`.
 */
export function CregisEarnPageSlot({
  onOpenDetail,
}: {
  onOpenDetail?: (row: EarnTxRow) => void;
}) {
  return (
    <div className="cregis-earn-page" data-name="Page Slot" data-figma-ref="368:21310">
      <section className="cregis-earn-page__summary" data-name="Date">
        <div className="cregis-earn-page__summary-label">
          <span className="cregis-earn-page__summary-dot" aria-hidden />
          <p className="cregis-earn-page__summary-title">总资产</p>
        </div>
        {/* Figma 2-Headline：整段「100,000.00 USDT」同一 Bold，勿拆 span 以免字重级联不一致 */}
        <p className="cregis-earn-page__summary-value">100,000.00 USDT</p>
        <div className="cregis-earn-page__summary-meta" data-name="Date">
          <div className="cregis-earn-page__summary-stat" data-name="List">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              className="cregis-earn-page__summary-stat-icon"
              src={edsIconUrl("eds-coin-plate")}
            />
            <p className="cregis-earn-page__summary-stat-label">持仓本金</p>
            <p className="cregis-earn-page__summary-stat-value">10,000.00 USDT</p>
          </div>
          <span className="cregis-earn-page__summary-divider" data-name="Divider" />
          <div className="cregis-earn-page__summary-stat" data-name="List">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              className="cregis-earn-page__summary-stat-icon"
              src={edsIconUrl("eds-hand-payment")}
            />
            <p className="cregis-earn-page__summary-stat-label">持仓收益</p>
            <p className="cregis-earn-page__summary-stat-value cregis-earn-page__summary-stat-value--brand">
              700.00 USDT
            </p>
          </div>
        </div>
      </section>

      <p className="cregis-earn-page__section-title">交易记录</p>
      <div className="cregis-earn-page__table-rule" data-name="Divider" />
      <div className="cregis-earn-page__table-head-bg" data-name="Data Table-BG." />
      <div className="cregis-earn-page__table-header" data-name="Frame 2">
        <TableHeaderCell
          className="cregis-earn-page__th--orders"
          labels={["交易订单号", "申购订单ID"]}
        />
        <TableHeaderCell className="cregis-earn-page__th--type" labels={["类型"]} />
        <TableHeaderCell className="cregis-earn-page__th--coin" labels={["币种"]} />
        <TableHeaderCell className="cregis-earn-page__th--amount" labels={["金额"]} />
        <TableHeaderCell
          className="cregis-earn-page__th--hash"
          labels={["交易哈希", "时间"]}
        />
        <TableHeaderCell className="cregis-earn-page__th--op" labels={["操作"]} end />
      </div>

      {EARN_TX_ROWS.map((row, index) => (
        <div
          key={row.txId}
          className="cregis-earn-page__row motion-ease is-paint"
          style={{ top: ROW_TOPS[index] }}
          data-name="List"
        >
          <ListL
            className="cregis-earn-page__cell cregis-earn-page__cell--orders"
            icon
            text
            coin={false}
            primary={row.txId}
            secondary={row.orderId}
          />
          <ListL
            className="cregis-earn-page__cell cregis-earn-page__cell--type"
            icon={false}
            text={false}
            coin={false}
            primary={row.type}
          />
          <ListL
            className="cregis-earn-page__cell cregis-earn-page__cell--coin"
            icon={false}
            text={false}
            coin
            coinName={row.coinName}
            primary={row.coin}
          />
          <ListL
            className="cregis-earn-page__cell cregis-earn-page__cell--amount"
            icon={false}
            text={false}
            coin={false}
            primary={row.amount}
            primaryTone={row.amountTone}
          />
          <ListL
            className="cregis-earn-page__cell cregis-earn-page__cell--hash"
            icon={row.hash !== "——"}
            secondaryIcon={false}
            text
            coin={false}
            primary={row.hash}
            secondary={row.time}
          />
          <ListOperation
            className="cregis-earn-page__cell cregis-earn-page__cell--op"
            list="Large"
            number="1"
            primaryLabel="详情"
            onPrimaryClick={onOpenDetail ? () => onOpenDetail(row) : undefined}
          />
        </div>
      ))}

      <Paginer
        className="cregis-earn-page__paginer"
        totalResults={8}
        activePage={1}
        showStatistics={false}
      />
    </div>
  );
}
