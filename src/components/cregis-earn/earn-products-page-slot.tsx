"use client";

import { Divider } from "@/components/eds/divider";
import { Paginer } from "@/components/eds/paginer";
import { cryptoIconUrl } from "@/lib/crypto-icon-url";
import "@/styles/cregis-earn-page.css";

export type EarnProduct = {
  id: string;
  title: string;
  icon: string;
  apy: string;
  lockDays: string;
  minAmount: string;
  remaining: string;
  coin: string;
  soldOut?: boolean;
};

/** Figma EA- Cregis Earn · 理财产品 `375:1040` page 1 (6 cards, Total 8). */
export const EARN_PRODUCTS: EarnProduct[] = [
  {
    id: "usdt-fixed-1306",
    title: "USDT Fixed Savings",
    icon: "eds-usdt-tether usd",
    apy: "13.06%",
    lockDays: "30",
    minAmount: "10.00",
    remaining: "50,000.00",
    coin: "USDT",
  },
  {
    id: "usdt-fixed-1312",
    title: "USDT Fixed Savings",
    icon: "eds-usdt-tether usd",
    apy: "13.12%",
    lockDays: "30",
    minAmount: "10.00",
    remaining: "50,000.00",
    coin: "USDT",
  },
  {
    id: "usdc-fixed-1289",
    title: "USDC Fixed SavingsUSDC Fixed Savings…",
    icon: "eds-usdc-usdcoin",
    apy: "12.89%",
    lockDays: "30",
    minAmount: "10.00",
    remaining: "68,000.00",
    coin: "USDC",
  },
  {
    id: "eth-fixed-986",
    title: "ETH Fixed Savings",
    icon: "eds-eth-ethereum",
    apy: "9.86%",
    lockDays: "10",
    minAmount: "0.5",
    remaining: "10.00",
    coin: "ETH",
  },
  {
    id: "usdt-fixed-1312-sold",
    title: "USDT Fixed Savings",
    icon: "eds-usdt-tether usd",
    apy: "13.12%",
    lockDays: "30",
    minAmount: "10.00",
    remaining: "0.00",
    coin: "USDT",
    soldOut: true,
  },
  {
    id: "usdc-fixed-1289-sold",
    title: "USDC Fixed SavingsUSDC Fixed Savings…",
    icon: "eds-usdc-usdcoin",
    apy: "12.89%",
    lockDays: "30",
    minAmount: "10.00",
    remaining: "0.00",
    coin: "USDC",
    soldOut: true,
  },
  {
    id: "usdt-fixed-1306-b",
    title: "USDT Fixed Savings",
    icon: "eds-usdt-tether usd",
    apy: "13.06%",
    lockDays: "30",
    minAmount: "10.00",
    remaining: "50,000.00",
    coin: "USDT",
  },
  {
    id: "eth-fixed-986-b",
    title: "ETH Fixed Savings",
    icon: "eds-eth-ethereum",
    apy: "9.86%",
    lockDays: "10",
    minAmount: "0.5",
    remaining: "10.00",
    coin: "ETH",
  },
];

const PAGE_SIZE = 6;

function ProductRow({
  label,
  value,
  unit,
  unitGap,
}: {
  label: string;
  value: string;
  unit: string;
  unitGap: 0 | 4;
}) {
  return (
    <div className="cregis-earn-product__row" data-name="内容">
      <p className="cregis-earn-product__row-label">{label}</p>
      <div
        className="cregis-earn-product__row-value"
        style={{ gap: unitGap }}
      >
        <span>{value}</span>
        <span>{unit}</span>
      </div>
    </div>
  );
}

function ProductCard({
  product,
  onSubscribe,
}: {
  product: EarnProduct;
  onSubscribe?: (product: EarnProduct) => void;
}) {
  const soldOut = Boolean(product.soldOut);
  return (
    <article className="cregis-earn-product" data-name="List">
      <div className="cregis-earn-product__title" data-name="Title">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          className="cregis-earn-product__coin"
          src={cryptoIconUrl(product.icon)}
        />
        <p className="cregis-earn-product__name">{product.title}</p>
        <span className="cregis-earn-product__title-rule" data-name="Divider" />
      </div>

      <div className="cregis-earn-product__apy" data-name="Date">
        <p className="cregis-earn-product__apy-value">{product.apy}</p>
        <span className="cregis-earn-product__apy-meta">
          <span className="cregis-earn-product__apy-label">年化收益</span>
          {/* Figma eds-information 12px：描边 Material/Base Tertiary，居中，字重 1 */}
          <svg
            className="cregis-earn-product__apy-info"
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
        </span>
      </div>

      <div className="cregis-earn-product__facts">
        <ProductRow label="·  锁仓期限" value={product.lockDays} unit="天" unitGap={0} />
        <Divider type="page" dash className="cregis-earn-product__fact-rule" />
        <ProductRow
          label="·  最低起投"
          value={product.minAmount}
          unit={product.coin}
          unitGap={4}
        />
        <Divider
          type="page"
          dash
          className="cregis-earn-product__fact-rule cregis-earn-product__fact-rule--second"
        />
        <ProductRow
          label="·  剩余额度"
          value={product.remaining}
          unit={product.coin}
          unitGap={4}
        />
      </div>

      <button
        type="button"
        className={`cregis-earn-product__cta${soldOut ? " cregis-earn-product__cta--sold" : ""}`}
        disabled={soldOut}
        data-name="Decor"
        onClick={soldOut || !onSubscribe ? undefined : () => onSubscribe(product)}
      >
        {soldOut ? "已售罄" : "申购"}
      </button>
    </article>
  );
}

export function EarnProductsPageSlot({
  page,
  onPageChange,
  onSubscribe,
}: {
  page: number;
  onPageChange: (page: number) => void;
  onSubscribe?: (product: EarnProduct) => void;
}) {
  const pageCount = Math.max(1, Math.ceil(EARN_PRODUCTS.length / PAGE_SIZE));
  const safePage = Math.min(Math.max(page, 1), pageCount);
  const visible = EARN_PRODUCTS.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div
      className="cregis-earn-products"
      data-name="Page Slot"
      data-figma-ref="375:1040"
    >
      <div className="cregis-earn-products__grid">
        {visible.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSubscribe={onSubscribe}
          />
        ))}
      </div>
      <Paginer
        className="cregis-earn-page__paginer"
        totalResults={EARN_PRODUCTS.length}
        activePage={safePage}
        pageCount={pageCount}
        showStatistics={false}
        onPageChange={onPageChange}
      />
    </div>
  );
}
