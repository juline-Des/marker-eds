"use client";

import { useEffect } from "react";
import { EdsInlineIcon } from "@/components/eds/eds-inline-icon";
import { Divider } from "@/components/eds/divider";
import { cn } from "@/lib/cn";
import "@/styles/eds-overlay.css";
import "@/styles/eds-popup-detail.css";
import "@/styles/earn-tx-detail-popup.css";

export type EarnTxDetailData = {
  title: string;
  amount: string;
  amountTone: "brand" | "danger";
  txId: string;
  orderId: string;
  tripartiteId: string;
};

function CopyButton({ value }: { value: string }) {
  return (
    <button
      type="button"
      className="earn-tx-detail-popup__copy"
      aria-label="复制"
      data-name="iCons Container Simple"
      onClick={() => {
        void navigator.clipboard?.writeText(value);
      }}
    >
      <EdsInlineIcon name="eds-copy" size={12} />
    </button>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="eds-popup-detail__item" data-name="Apply_Item@Cregis">
      <div className="eds-popup-detail__item-label" data-name="Popup Detail-Title">
        <EdsInlineIcon name="eds-list-bullet" size={16} />
        <span>{label}</span>
      </div>
      <div className="eds-popup-detail__item-value" data-name="Popup Detail-Value">
        <span>{value}</span>
        <CopyButton value={value} />
      </div>
    </div>
  );
}

/**
 * EA- Cregis Earn · 理财账户/详情 — Figma `375:5916` / Apply_Popup@Cregis + Apply_Popup Detail.
 */
export function EarnTxDetailPopup({
  data,
  onClose,
  className,
}: {
  data: EarnTxDetailData;
  onClose: () => void;
  className?: string;
}) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className={cn("earn-tx-detail-popup", className)}
      data-name="理财账户/详情"
      data-figma-ref="375:5916"
      data-popup="Apply_Popup@Cregis"
      role="presentation"
    >
      <button
        type="button"
        className="earn-tx-detail-popup__bg"
        data-name="Popup-BG."
        aria-label="关闭弹窗"
        onClick={onClose}
      />
      <div
        className="earn-tx-detail-popup__box"
        data-name="Tooltip"
        role="dialog"
        aria-modal="true"
        aria-labelledby="earn-tx-detail-title"
        onClick={(event) => event.stopPropagation()}
      >
        <section
          className="eds-popup-detail earn-tx-detail-popup__detail"
          data-name="Apply_Popup Detail@Cregis"
          data-figma-ref="375:6842"
        >
          <div className="eds-popup-detail__sticky" data-name="Popup Detail-Sticky Bar">
            <div className="eds-popup-detail__close-row">
              <button
                type="button"
                className="eds-popup-detail__close-btn earn-tx-detail-popup__close"
                aria-label="关闭"
                onClick={onClose}
              >
                <EdsInlineIcon name="eds-close-circle-fill" size={20} />
              </button>
            </div>
          </div>

          <header className="eds-popup-detail__headline" data-name="Popup Detail-Headline">
            <p id="earn-tx-detail-title" className="eds-popup-detail__title">
              {data.title}
            </p>
            <div className="eds-popup-detail__raw">
              <p
                className={cn(
                  "eds-popup-detail__headline-text",
                  data.amountTone === "brand"
                    ? "earn-tx-detail-popup__amount--brand"
                    : "earn-tx-detail-popup__amount--danger",
                )}
              >
                {data.amount}
              </p>
            </div>
            <Divider type="page" direction="horizontal" className="w-full shrink-0" />
          </header>

          <div className="eds-popup-detail__section" data-name="Data Combo">
            <DetailItem label="交易订单号" value={data.txId} />
            <DetailItem label="申购订单ID" value={data.orderId} />
            <DetailItem label="三方业务编号" value={data.tripartiteId} />
            <a className="eds-popup-detail__link" href="#eds" onClick={(e) => e.preventDefault()}>
              Connect to EDS
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
