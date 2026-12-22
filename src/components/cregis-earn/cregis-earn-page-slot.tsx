import { EarnCopyIcon } from "@/components/cregis-earn/earn-copy-icon";
import { EarnTxCopyValue } from "@/components/cregis-earn/earn-tx-copy-tooltip";
import { ListL } from "@/components/eds/list-l";
import { ListOperation } from "@/components/eds/list-operation";
import { Paginer } from "@/components/eds/paginer";
import { edsIconUrl } from "@/lib/crypto-icon-url";
import "@/styles/cregis-earn-page.css";

export type EarnTxAmountTone = "brand" | "danger" | "default";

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
  amountTone: EarnTxAmountTone;
  hash: string;
  hashFull: string;
  time: string;
  product: string;
  principal?: string;
  yieldAmount?: string;
  reinvestType?: string;
  originalPrincipal?: string;
  originalYield?: string;
  remark?: string;
};

const DETAIL_TX = "TX2024071500002";
const DETAIL_ORDER = "ORD20240701002";
const DETAIL_HASH =
  "60bfe69ce24d82dd7795722130666a4cfa34f1308120cfffdcb2a70bf295ba39";
const DETAIL_TIME = "2027-12-23 10:23:00";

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
    hashFull: "",
    time: "2027-10-23  12:22:54",
    product: "USDT定期理财第28期",
  },
  {
    txId: "TX202407...0002",
    orderId: "ORD20240...1002",
    txIdFull: "TX2024071500003",
    orderIdFull: "ORD20240701003",
    tripartiteId: "Coinbase_order_800389029",
    type: "申购锁仓",
    coin: "USDT",
    coinName: "eds-usdt-tether usd",
    amount: "+ 50,000.00",
    amountTone: "brand",
    hash: "0xf3dc…9418e4",
    hashFull: DETAIL_HASH,
    time: "2027-10-23  12:22:54",
    product: "USDT定期理财第28期",
  },
  {
    txId: "TX202407...0003",
    orderId: "ORD20240...1003",
    txIdFull: "TX2024071500004",
    orderIdFull: "ORD20240701004",
    tripartiteId: "Coinbase_order_800389030",
    type: "到期兑付",
    coin: "USDT",
    coinName: "eds-usdt-tether usd",
    amount: "- 30,128.02",
    amountTone: "danger",
    hash: "0xf3dc…9418e4",
    hashFull: DETAIL_HASH,
    time: "2027-10-23  12:22:54",
    product: "USDT定期理财第28期",
    principal: "28,000.00 USDT",
    yieldAmount: "2,197.26 USDT",
  },
  {
    txId: "TX202407...0004",
    orderId: "ORD20240...1004",
    txIdFull: "TX2024071500005",
    orderIdFull: "ORD20240701005",
    tripartiteId: "Coinbase_order_800389031",
    type: "申购退款",
    coin: "USDC",
    coinName: "eds-usdc-usdcoin",
    amount: "- 2,000.00",
    amountTone: "danger",
    hash: "0xf3dc…9418e4",
    hashFull: DETAIL_HASH,
    time: "2027-10-23  12:22:54",
    product: "USDC定期理财第28期",
  },
  {
    txId: "TX202407...0005",
    orderId: "ORD20240...1005",
    txIdFull: "TX2024071500006",
    orderIdFull: "ORD20240701006",
    tripartiteId: "Coinbase_order_800389032",
    type: "提前赎回",
    coin: "ETH",
    coinName: "eds-eth-ethereum",
    amount: "- 0.5",
    amountTone: "danger",
    hash: "0xf3dc…9418e4",
    hashFull: DETAIL_HASH,
    time: "2027-10-23  12:22:54",
    product: "ETH定期理财第28期",
    principal: "0.5 ETH",
    yieldAmount: "0.01 ETH",
  },
  {
    txId: "TX202407...0006",
    orderId: "ORD20240...1006",
    txIdFull: "TX2024071500007",
    orderIdFull: "ORD20240701007",
    tripartiteId: "Coinbase_order_800389033",
    type: "收益扣除",
    coin: "USDT",
    coinName: "eds-usdt-tether usd",
    amount: "- 156.78",
    amountTone: "danger",
    hash: "——",
    hashFull: "",
    time: "2027-10-23  12:22:54",
    product: "USDT定期理财第28期",
  },
  {
    txId: "TX202407...0007",
    orderId: "ORD20240...1007",
    txIdFull: "TX2024071500008",
    orderIdFull: "ORD20240701008",
    tripartiteId: "Coinbase_order_800389034",
    type: "复投本金",
    coin: "USDT",
    coinName: "eds-usdt-tether usd",
    amount: "8,413.00",
    amountTone: "default",
    hash: "——",
    hashFull: "",
    time: "2027-10-23  12:22:54",
    product: "USDT定期理财第28期",
    reinvestType: "本息复投",
    originalPrincipal: "8,393.00 USDT",
    originalYield: "20.00 USDT",
    remark: "复投本金=原持仓本金+原持仓收益",
  },
  {
    txId: "TX202407...0008",
    orderId: "ORD20240...1008",
    txIdFull: "TX2024071500009",
    orderIdFull: "ORD20240701009",
    tripartiteId: "Coinbase_order_800389035",
    type: "到期兑付",
    coin: "USDC",
    coinName: "eds-usdc-usdcoin",
    amount: "- 30,000.00",
    amountTone: "danger",
    hash: "0xf3dc…9418e4",
    hashFull: DETAIL_HASH,
    time: "2027-10-23  12:22:54",
    product: "USDC定期理财第28期",
    principal: "28,000.00 USDC",
    yieldAmount: "2,000.00 USDC",
  },
];

export const EARN_TX_PAGE_SIZE = 4;

function orderField(label: string, value: string) {
  return { label, value, copy: true };
}

/** Detail popup fields by transaction type. Icons from /components/icons when matched. */
export function earnTxDetailFields(row: EarnTxRow) {
  const tx = orderField("交易订单号", DETAIL_TX);
  const order = orderField("申购订单ID", DETAIL_ORDER);
  const hash = {
    label: "交易哈希",
    value: row.hashFull || DETAIL_HASH,
    icon: "eds-sign-hashtag",
    copy: true,
    share: true,
  };
  const time = { label: "交易时间", value: DETAIL_TIME, icon: "eds-calendar-end" };
  const product = { label: "理财产品", value: row.product, icon: "eds-text-note" };

  switch (row.type) {
    case "申购锁仓":
    case "申购退款":
      return [tx, hash, order, time, product];
    case "到期兑付":
    case "提前赎回":
      return [
        tx,
        { label: "本金", value: row.principal ?? "" },
        { label: "收益", value: row.yieldAmount ?? "", icon: "eds-coin-trading" },
        hash,
        order,
        time,
        product,
      ];
    case "收益扣除":
      return [tx, order, time, product];
    case "复投本金":
      return [
        tx,
        { label: "类型", value: row.reinvestType ?? "" },
        { label: "原持仓本金", value: row.originalPrincipal ?? "" },
        {
          label: "原持仓收益",
          value: row.originalYield ?? "",
          icon: "eds-coin-trading",
        },
        { label: "备注", value: row.remark ?? "", icon: "eds-text-note" },
        order,
        time,
        product,
      ];
    default:
      return [
        orderField("交易订单号", row.txIdFull),
        orderField("申购订单ID", row.orderIdFull),
        orderField("三方业务编号", row.tripartiteId),
      ];
  }
}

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
  page = 1,
  onPageChange,
}: {
  onOpenDetail?: (row: EarnTxRow) => void;
  page?: number;
  onPageChange?: (page: number) => void;
}) {
  const pageCount = Math.ceil(EARN_TX_ROWS.length / EARN_TX_PAGE_SIZE);
  const visibleRows = EARN_TX_ROWS.slice(
    (page - 1) * EARN_TX_PAGE_SIZE,
    page * EARN_TX_PAGE_SIZE,
  );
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

      {visibleRows.map((row, index) => (
        <div
          key={row.txId}
          className="cregis-earn-page__row motion-ease is-paint"
          style={{ top: ROW_TOPS[index] }}
          data-name="List"
        >
          <ListL
            className="cregis-earn-page__cell cregis-earn-page__cell--orders"
            icon={false}
            secondaryIcon={false}
            text
            coin={false}
            primary={row.txId}
            secondary={row.orderId}
            primaryContent={
              <>
                <EarnTxCopyValue
                  display={row.txId}
                  full={row.txIdFull}
                  copyLabel={`复制交易订单号 ${row.txIdFull}`}
                />
                <EarnCopyIcon className="eds-list-l__copy" />
              </>
            }
            secondaryContent={
              <>
                <EarnTxCopyValue
                  display={row.orderId}
                  full={row.orderIdFull}
                  tone="secondary"
                  copyLabel={`复制申购订单ID ${row.orderIdFull}`}
                />
                <EarnCopyIcon className="eds-list-l__copy" />
              </>
            }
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
            icon={false}
            secondaryIcon={false}
            text
            coin={false}
            primary={row.hash}
            secondary={row.time}
            primaryContent={
              row.hashFull ? (
                <>
                  <EarnTxCopyValue
                    display={row.hash}
                    full={row.hashFull}
                    copyLabel={`复制交易哈希 ${row.hashFull}`}
                  />
                  <EarnCopyIcon className="eds-list-l__copy" />
                </>
              ) : undefined
            }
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
        totalResults={EARN_TX_ROWS.length}
        activePage={page}
        pageCount={pageCount}
        showStatistics={false}
        onPageChange={onPageChange}
      />
    </div>
  );
}
