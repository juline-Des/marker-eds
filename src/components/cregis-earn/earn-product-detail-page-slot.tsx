"use client";

import { useState } from "react";
import { Input } from "@/components/eds/input";
import { Switch } from "@/components/eds/toggle";
import { Text } from "@/components/eds/typography";
import { edsIconUrl } from "@/lib/crypto-icon-url";
import "@/styles/cregis-earn-page.css";

/** Screenshot 理财产品详情 — Marker System EA page has no matching frame. */
const DETAIL = {
  title: "USDT Fixed Savings",
  coin: "USDT",
  apy: "13.06%",
  baseApy: "11.00%",
  bonusApy: "2.06%",
  lockDays: "60天",
  repay: "到期还本付息",
  minAmount: "10.00 USDT",
  maxAmount: "50,000.00 USDT",
  remaining: "100,912.00 USDT",
  wallet: "MetaMask",
  chain: "TRC20",
  address: "TXHXzH5w7UhYEXSUg1sZoDUuknjwPi9Pic",
  available: "10,230.33 USDT",
  amountPlaceholder: "10.00 - 50000.00",
} as const;

const TIMELINE = [
  { date: "2027-03-12", label: "申购日" },
  { date: "2027-03-14", label: "起息日" },
  { date: "2027-03-21", label: "到期日" },
  { date: "2027-03-22", label: "回款日" },
] as const;

const NOTES = [
  "每日持仓收益 = 申购金额 × APY ÷ 365，数据截取至小数点后 2 位。",
  "持仓总收益 = 每日持仓收益累加之和。",
  "申购后不可撤销，到期后本息会发放到回款地址中。",
  "请使用未被污染的地址接收回款，妥善保管私钥，防止回款资金被冻结/丢失。",
] as const;

const FOOTER =
  "本服务由我们在科摩罗联盟昂儒昂岛（\"昂儒昂岛\"）的许可实体Cregis Financial Services Limited提供，服务的提供受昂儒昂岛法律的管辖。";

function InfoIcon() {
  return (
    <svg
      className="cregis-earn-product-detail__info"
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

function DetailRow({
  label,
  value,
  valueTone,
}: {
  label: string;
  value: string;
  valueTone?: "brand";
}) {
  return (
    <div className="cregis-earn-product-detail__row">
      <p className="cregis-earn-product-detail__label">{label}</p>
      <p
        className={`cregis-earn-product-detail__value${
          valueTone === "brand" ? " cregis-earn-product-detail__value--brand" : ""
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function TriggerField({
  text,
  className,
  compact,
}: {
  text: string;
  className?: string;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      className={`cregis-earn-product-detail__trigger${
        compact ? " cregis-earn-product-detail__trigger--compact" : ""
      }${className ? ` ${className}` : ""}`}
      data-name="Trigger"
      data-figma-variant="Style=Subtle, Size=Lg, Event=Default, Disable=No"
    >
      <span className="cregis-earn-product-detail__trigger-text">{text}</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        className="cregis-earn-product-detail__trigger-icon"
        src={edsIconUrl("eds-arrow-down-mini-ios")}
        width={20}
        height={20}
        data-name="eds-arrow-down-mini-ios"
      />
    </button>
  );
}

export function EarnProductDetailPageSlot({
  onBack,
}: {
  onBack: () => void;
}) {
  const [amount, setAmount] = useState("");
  const [autoReinvest, setAutoReinvest] = useState(true);

  return (
    <div className="cregis-earn-product-detail" data-name="Page Slot">
      <div className="cregis-earn-product-detail__header">
        <button
          type="button"
          className="cregis-earn-product-detail__back"
          aria-label="返回理财产品"
          onClick={onBack}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            src={edsIconUrl("eds-arrow-left-mini-ios")}
            width={20}
            height={20}
            data-name="eds-arrow-left-mini-ios"
          />
        </button>
        <Text
          as="h1"
          variant="body-lg-strong"
          className="cregis-earn-product-detail__title"
        >
          {DETAIL.title}
        </Text>
      </div>
      <div className="cregis-earn-product-detail__header-rule" />

      <div className="cregis-earn-product-detail__body">
        <section className="cregis-earn-product-detail__card" data-name="产品详情">
          <Text
            as="h2"
            variant="body-lg-strong"
            className="cregis-earn-product-detail__section-title"
          >
            产品详情
          </Text>
          <div className="cregis-earn-product-detail__facts">
            <DetailRow label="投资币种" value={DETAIL.coin} />
            <DetailRow label="年化收益率" value={DETAIL.apy} valueTone="brand" />
            <DetailRow label="基础收益率" value={DETAIL.baseApy} />
            <DetailRow label="加成收益率" value={DETAIL.bonusApy} />
            <DetailRow label="锁仓期限" value={DETAIL.lockDays} />
            <DetailRow label="回款方式" value={DETAIL.repay} />
            <DetailRow label="单笔起购额度" value={DETAIL.minAmount} />
            <DetailRow label="单笔申购上限" value={DETAIL.maxAmount} />
            <DetailRow label="产品剩余总额度" value={DETAIL.remaining} />
          </div>
          <div className="cregis-earn-product-detail__example">
            <span className="cregis-earn-product-detail__example-label">
              示例
              <InfoIcon />
            </span>
          </div>
          <div className="cregis-earn-product-detail__timeline" data-name="示例">
            {TIMELINE.map((step, index) => (
              <div key={step.label} className="cregis-earn-product-detail__step">
                {index > 0 ? (
                  <span className="cregis-earn-product-detail__step-arrow" aria-hidden>
                    →
                  </span>
                ) : null}
                <div className="cregis-earn-product-detail__step-copy">
                  <p className="cregis-earn-product-detail__step-date">{step.date}</p>
                  <p className="cregis-earn-product-detail__step-label">{step.label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="cregis-earn-product-detail__card" data-name="输入申购信息">
          <Text
            as="h2"
            variant="body-lg-strong"
            className="cregis-earn-product-detail__section-title"
          >
            输入申购信息
          </Text>

          <label className="cregis-earn-product-detail__field">
            <span className="cregis-earn-product-detail__field-label">钱包</span>
            <TriggerField text={DETAIL.wallet} />
          </label>

          <div className="cregis-earn-product-detail__field">
            <span className="cregis-earn-product-detail__field-label">地址</span>
            <div className="cregis-earn-product-detail__address">
              <TriggerField text={DETAIL.chain} compact />
              <TriggerField text={DETAIL.address} />
            </div>
          </div>

          <div className="cregis-earn-product-detail__field">
            <div className="cregis-earn-product-detail__amount-head">
              <span className="cregis-earn-product-detail__field-label">申购金额</span>
              <span className="cregis-earn-product-detail__available">
                账户可用:
                <span className="cregis-earn-product-detail__available-value">
                  {DETAIL.available}
                </span>
              </span>
            </div>
            <Input
              size="sm"
              unit={DETAIL.coin}
              placeholder={DETAIL.amountPlaceholder}
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              inputMode="decimal"
              widthMode="full"
              className="cregis-earn-product-detail__amount"
              aria-label="申购金额"
            />
          </div>

          <div className="cregis-earn-product-detail__yield">
            <span className="cregis-earn-product-detail__field-label">预估收益</span>
            <span className="cregis-earn-product-detail__yield-value">--</span>
          </div>

          <div className="cregis-earn-product-detail__reinvest">
            <span className="cregis-earn-product-detail__reinvest-label">
              自动复投
              <InfoIcon />
            </span>
            <Switch
              checked={autoReinvest}
              onCheckedChange={setAutoReinvest}
              aria-label="自动复投"
              data-name="Switch"
            />
          </div>

          <button
            type="button"
            className="cregis-earn-product-detail__submit"
            data-name="Decor"
          >
            确认申购
          </button>

          <ul className="cregis-earn-product-detail__notes">
            {NOTES.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      </div>

      <p className="cregis-earn-product-detail__footer">{FOOTER}</p>
    </div>
  );
}
