"use client";

import { Button } from "@/components/eds/button";
import { Divider } from "@/components/eds/divider";
import { Input } from "@/components/eds/input";
import { Text } from "@/components/eds/typography";
import { edsIconUrl } from "@/lib/crypto-icon-url";
import "@/styles/cregis-earn-page.css";

/** Figma EA- Cregis Earn · 理财产品 `437:6026` Page Slot. */
const DETAIL = {
  title: "USDT Fixed Savings",
  coin: "USDT",
  apy: "13.06%",
  wallet: "MetaMask",
  address: "TRC20-TXHXzH5w7UhYEXSUg1sZoDUuknjwPi9Pic",
} as const;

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
    <div className="cregis-earn-product-detail__row" data-name="内容">
      <Text variant="body-sm" muted className="cregis-earn-product-detail__label">
        {label}
      </Text>
      <Text
        variant="body-sm"
        className={`cregis-earn-product-detail__value${
          valueTone === "brand" ? " cregis-earn-product-detail__value--brand" : ""
        }`}
      >
        {value}
      </Text>
    </div>
  );
}

function ComboInputItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div
      className="cregis-earn-product-detail__combo"
      data-name="Combo/Input Item"
      data-figma-variant="Feedback=No"
    >
      <span className="cregis-earn-product-detail__combo-label">{label}</span>
      <div className="cregis-earn-product-detail__combo-field">
        <Input
          size="md"
          state="done"
          readOnly
          value={value}
          widthMode="full"
          className="cregis-earn-product-detail__combo-input"
          aria-label={label}
          data-figma-variant="Type=Standard, Size=Md, Event=Done, Disable=No"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          className="cregis-earn-product-detail__combo-icon"
          src={edsIconUrl("eds-arrow-down-ios")}
          width={16}
          height={16}
          data-name="eds-arrow-down-ios"
        />
      </div>
    </div>
  );
}

export function EarnProductDetailPageSlot({
  onBack,
}: {
  onBack: () => void;
}) {
  return (
    <div
      className="cregis-earn-product-detail"
      data-name="Page Slot"
      data-figma-ref="437:6026"
    >
      <div className="cregis-earn-product-detail__header" data-name="标题栏">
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
            width={24}
            height={24}
            data-name="eds-arrow-left-mini-ios"
          />
        </button>
        <Text
          as="h1"
          variant="body-md-strong"
          className="cregis-earn-product-detail__title"
        >
          {DETAIL.title}
        </Text>
      </div>
      <Divider type="module" className="cregis-earn-product-detail__header-rule" />

      <div className="cregis-earn-product-detail__body">
        <section className="cregis-earn-product-detail__card" data-name="List">
          <div className="cregis-earn-product-detail__card-title" data-name="Title">
            <Text
              as="h2"
              variant="body-sm-strong"
              className="cregis-earn-product-detail__section-title"
            >
              产品详情
            </Text>
            <Divider type="module" />
          </div>
          <div className="cregis-earn-product-detail__facts">
            <DetailRow label="投资币种" value={DETAIL.coin} />
            <DetailRow label="年化收益率" value={DETAIL.apy} valueTone="brand" />
          </div>
        </section>

        <section className="cregis-earn-product-detail__card" data-name="List">
          <div className="cregis-earn-product-detail__card-title" data-name="Title">
            <Text
              as="h2"
              variant="body-sm-strong"
              className="cregis-earn-product-detail__section-title"
            >
              输入申购信息
            </Text>
            <Divider type="module" />
          </div>
          <div className="cregis-earn-product-detail__form">
            <ComboInputItem label="钱包" value={DETAIL.wallet} />
            <ComboInputItem label="地址" value={DETAIL.address} />
            <Button
              tone="decor"
              variant="solid"
              size="md"
              className="cregis-earn-product-detail__submit"
              data-name="Decor"
              data-figma-variant="Style=Solid, Event=Default, Size=Md, Disable=No, Loading=No"
            >
              申购
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
