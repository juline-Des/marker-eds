"use client";

import { Button } from "@/components/eds/button";
import { Paginer } from "@/components/eds/paginer";
import { Tag } from "@/components/eds/tag";
import { EarnCopyIcon } from "@/components/cregis-earn/earn-copy-icon";
import { cryptoIconUrl, edsIconUrl } from "@/lib/crypto-icon-url";
import "@/styles/cregis-earn-page.css";

type HoldingStatus = "锁仓中" | "待兑付" | "已兑付";

type HoldingMetric = {
  label: string;
  value: string;
  brand?: boolean;
};

type HoldingAction = {
  label: string;
  tone: "subtle" | "decor";
};

export type EarnHolding = {
  id: string;
  title: string;
  icon: string;
  tags: { label: string; tone: "brand" | "success" | "warning" }[];
  status: HoldingStatus;
  metrics: HoldingMetric[];
  orderId: string;
  actions: HoldingAction[];
};

/** HP 参考图「当前持仓」。Figma EA- Cregis Earn 目前没有对应画板。 */
export const EARN_HOLDINGS: EarnHolding[] = [
  {
    id: "usdt-structured",
    title: "USDT 结构化资产规划，平衡流动性，探索长期…",
    icon: "eds-usdt-tether usd",
    tags: [
      { label: "8天", tone: "brand" },
      { label: "10%", tone: "success" },
      { label: "自动复投中", tone: "warning" },
    ],
    status: "锁仓中",
    metrics: [
      { label: "总额(USDT)", value: "9,000,000,000.00" },
      { label: "持仓本金(USDT)", value: "1,000,000,000.00" },
      { label: "持仓收益(USDT)", value: "290.00", brand: true },
      { label: "创建时间", value: "2027/12/06 15:22:23" },
      { label: "到期时间", value: "- -" },
    ],
    orderId: "D28831003201",
    actions: [
      { label: "详情", tone: "subtle" },
      { label: "取消自动复投", tone: "decor" },
    ],
  },
  {
    id: "eth-fixed",
    title: "ETH Fixed Savings",
    icon: "eds-eth-ethereum",
    tags: [
      { label: "5天", tone: "brand" },
      { label: "10%", tone: "success" },
    ],
    status: "待兑付",
    metrics: [
      { label: "总额(ETH)", value: "5.425" },
      { label: "持仓本金(ETH)", value: "5.000" },
      { label: "持仓收益(ETH)", value: "0.425", brand: true },
      { label: "创建时间", value: "2027/11/22 15:22:23" },
      { label: "到期时间", value: "2027/12/06 15:22:23" },
    ],
    orderId: "D28831003201",
    actions: [
      { label: "详情", tone: "subtle" },
      { label: "复投", tone: "subtle" },
      { label: "兑付", tone: "decor" },
    ],
  },
  {
    id: "usdc-fixed",
    title: "USDC Fixed Savings",
    icon: "eds-usdc-usdcoin",
    tags: [
      { label: "25天", tone: "brand" },
      { label: "9.8%", tone: "success" },
    ],
    status: "已兑付",
    metrics: [
      { label: "总额(USDC)", value: "- -" },
      { label: "持仓本金(USDC)", value: "- -" },
      { label: "持仓收益(USDC)", value: "- -" },
      { label: "年化收益", value: "- -" },
      { label: "到期时间", value: "- -" },
    ],
    orderId: "",
    actions: [],
  },
];

const SUMMARY = [
  { label: "累计理财收益", value: "1,000,000,000.00", coin: "USDT", icon: "eds-usdt-tether usd" },
  { label: "累计投资本金", value: "9,999,000,000.00", coin: "USDT", icon: "eds-usdt-tether usd" },
  { label: "已兑付", value: "236,129.95", coin: "USDT", icon: "eds-usdt-tether usd" },
  { label: "待兑付", value: "12,365.53", coin: "USDT", icon: "eds-usdt-tether usd" },
] as const;

const PAGE_SIZE = 3;

function InfoIcon() {
  return (
    <svg
      className="cregis-earn-holdings__info"
      viewBox="0 0 12 12"
      width="12"
      height="12"
      fill="none"
      aria-hidden
      data-name="eds-information"
    >
      <path
        d="M6 8.33654V5.61058M6 3.5625V4.125M11.0625 6C11.0625 8.79594 8.79594 11.0625 6 11.0625C3.20406 11.0625 0.9375 8.79594 0.9375 6C0.9375 3.20406 3.20406 0.9375 6 0.9375C8.79594 0.9375 11.0625 3.20406 11.0625 6Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function statusIntent(status: HoldingStatus) {
  if (status === "锁仓中") return "warning" as const;
  if (status === "已兑付") return "success" as const;
  return "brand" as const;
}

function HoldingCard({ holding }: { holding: EarnHolding }) {
  return (
    <article className="cregis-earn-holdings__card" data-name="List">
      <div className="cregis-earn-holdings__card-head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          className="cregis-earn-holdings__coin"
          src={cryptoIconUrl(holding.icon)}
        />
        <p className="cregis-earn-holdings__card-title">{holding.title}</p>
        <div className="cregis-earn-holdings__tags">
          {holding.tags.map((tag) => (
            <Tag
              key={tag.label}
              style="subtle"
              intent={tag.tone}
              size="sm"
              className="cregis-earn-holdings__tag"
            >
              {tag.label}
            </Tag>
          ))}
        </div>
        <Tag
          style="subtle"
          intent={statusIntent(holding.status)}
          size="sm"
          className={`cregis-earn-holdings__status cregis-earn-holdings__status--${
            holding.status === "待兑付" ? "pending" : holding.status === "已兑付" ? "done" : "lock"
          }`}
        >
          {holding.status}
        </Tag>
      </div>

      <div className="cregis-earn-holdings__metrics">
        {holding.metrics.map((metric) => (
          <div key={metric.label} className="cregis-earn-holdings__metric">
            <p className="cregis-earn-holdings__metric-label">{metric.label}</p>
            <p
              className={`cregis-earn-holdings__metric-value${
                metric.brand ? " cregis-earn-holdings__metric-value--brand" : ""
              }`}
            >
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {holding.orderId ? (
        <div className="cregis-earn-holdings__card-foot">
          <p className="cregis-earn-holdings__order">
            申购订单ID: {holding.orderId}
            <button
              type="button"
              className="cregis-earn-holdings__copy"
              aria-label={`复制申购订单ID ${holding.orderId}`}
              onClick={() => {
                void navigator.clipboard?.writeText(holding.orderId);
              }}
            >
              <EarnCopyIcon className="cregis-earn-holdings__copy-icon" />
            </button>
          </p>
          <div className="cregis-earn-holdings__actions">
            {holding.actions.map((action) => (
              <Button
                key={action.label}
                variant={action.tone === "decor" ? "solid" : "outline"}
                tone={action.tone === "decor" ? "decor" : "subtle"}
                size="md"
              >
                {action.label}
              </Button>
            ))}
          </div>
        </div>
      ) : null}
    </article>
  );
}

export function EarnHoldingsPageSlot({
  page,
  onPageChange,
}: {
  page: number;
  onPageChange: (page: number) => void;
}) {
  const pageCount = Math.max(1, Math.ceil(EARN_HOLDINGS.length / PAGE_SIZE));
  const safePage = Math.min(Math.max(page, 1), pageCount);
  const visible = EARN_HOLDINGS.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="cregis-earn-holdings" data-name="Page Slot">
      <div className="cregis-earn-holdings__summary">
        {SUMMARY.map((item) => (
          <section key={item.label} className="cregis-earn-holdings__stat" data-name="Date">
            <p className="cregis-earn-holdings__stat-label">
              {item.label}
              <InfoIcon />
            </p>
            <p className="cregis-earn-holdings__stat-value">{item.value}</p>
            <p className="cregis-earn-holdings__stat-coin">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" src={cryptoIconUrl(item.icon)} />
              {item.coin}
            </p>
          </section>
        ))}
      </div>

      <div className="cregis-earn-holdings__section">
        <p className="cregis-earn-holdings__section-title">申购记录</p>
        <button type="button" className="cregis-earn-holdings__filter" aria-label="筛选">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src={edsIconUrl("eds-filter")} />
        </button>
      </div>

      <div className="cregis-earn-holdings__list">
        {visible.map((holding) => (
          <HoldingCard key={holding.id} holding={holding} />
        ))}
      </div>

      <Paginer
        className="cregis-earn-page__paginer"
        totalResults={EARN_HOLDINGS.length}
        activePage={safePage}
        pageCount={pageCount}
        showStatistics={false}
        onPageChange={onPageChange}
      />
    </div>
  );
}
