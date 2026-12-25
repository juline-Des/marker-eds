"use client";

import { useEffect } from "react";
import { Divider } from "@/components/eds/divider";
import { EarnCopyIcon } from "@/components/cregis-earn/earn-copy-icon";
import { EarnStrokeIcon } from "@/components/cregis-earn/earn-stroke-icon";
import { cn } from "@/lib/cn";
import "@/styles/eds-overlay.css";
import "@/styles/eds-popup-detail.css";
import "@/styles/earn-tx-detail-popup.css";

export type EarnTxDetailField = {
  label: string;
  value: string;
  /** Icon from /components/icons; omit to keep the default list bullet. */
  icon?: string;
  copy?: boolean;
  share?: boolean;
};

export type EarnTxDetailData = {
  title: string;
  amount: string;
  amountTone: "brand" | "danger" | "default";
  fields: EarnTxDetailField[];
};

/**
 * 字段 / 分享：描边图标，颜色和屏幕线宽对齐左侧菜单栏。
 * 关闭：填充图标，仍用 mask 上色，Material/Base Tertiary @ 40%。
 */
function CloseIcon({ name, size }: { name: string; size: number }) {
  const src = `/eds/icons/${encodeURIComponent(name)}.svg`;
  return (
    <span
      className="earn-tx-detail-popup__close-icon"
      style={{
        width: size,
        height: size,
        WebkitMaskImage: `url("${src}")`,
        maskImage: `url("${src}")`,
      }}
      aria-hidden
      data-name={name}
    />
  );
}

function FieldIcon({ name, size }: { name: string; size: number }) {
  return (
    <EarnStrokeIcon
      name={name}
      size={size}
      className="earn-tx-detail-popup__field-icon"
    />
  );
}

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
      <EarnCopyIcon className="earn-tx-detail-popup__copy-icon" />
    </button>
  );
}

function ShareButton({ value }: { value: string }) {
  return (
    <button
      type="button"
      className="earn-tx-detail-popup__copy"
      aria-label="分享"
      data-name="iCons Container Simple"
      onClick={() => {
        void navigator.clipboard?.writeText(value);
      }}
    >
      <FieldIcon name="eds-share" size={12} />
    </button>
  );
}

function DetailItem({ field }: { field: EarnTxDetailField }) {
  return (
    <div className="eds-popup-detail__item" data-name="Apply_Item@Cregis">
      <div className="eds-popup-detail__item-label" data-name="Popup Detail-Title">
        <FieldIcon name={field.icon ?? "eds-list-bullet"} size={16} />
        <span>{field.label}</span>
      </div>
      <div className="eds-popup-detail__item-value" data-name="Popup Detail-Value">
        <span>{field.value}</span>
        {field.copy ? <CopyButton value={field.value} /> : null}
        {field.share ? <ShareButton value={field.value} /> : null}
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
                <CloseIcon name="eds-close-circle-fill" size={20} />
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
                  data.amountTone === "brand" && "earn-tx-detail-popup__amount--brand",
                  data.amountTone === "danger" && "earn-tx-detail-popup__amount--danger",
                )}
              >
                {data.amount}
              </p>
            </div>
            <Divider type="page" direction="horizontal" className="w-full shrink-0" />
          </header>

          <div className="eds-popup-detail__section" data-name="Data Combo">
            {data.fields.map((field) => (
              <DetailItem key={field.label} field={field} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
