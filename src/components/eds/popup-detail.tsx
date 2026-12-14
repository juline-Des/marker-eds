"use client";

import { Tag } from "@/components/eds/tag";
import { EdsInlineIcon } from "@/components/eds/eds-inline-icon";
import { cn } from "@/lib/cn";
import "@/styles/eds-popup-detail.css";

function DetailRow({ language }: { language: "ENG" | "CHS" }) {
  const tokenLabel = language === "CHS" ? "币种" : "Token";
  return (
    <div className="eds-popup-detail__item" data-name="Apply_Item@Cregis">
      <div className="eds-popup-detail__item-label">
        <EdsInlineIcon name="eds-coin-trading" size={16} />
        <span>{tokenLabel}</span>
      </div>
      <div className="eds-popup-detail__item-value">
        <EdsInlineIcon name="eds-coin-btc" size={20} />
        <span>BTC</span>
        <span className="eds-popup-detail__pill">Lightning</span>
      </div>
    </div>
  );
}

function DetailSection({ titled, language }: { titled: boolean; language: "ENG" | "CHS" }) {
  return (
    <div className="eds-popup-detail__section">
      {titled ? <p className="eds-popup-detail__section-title">Section</p> : null}
      <DetailRow language={language} />
      <DetailRow language={language} />
      <DetailRow language={language} />
      <p className="eds-popup-detail__link">Connect to EDS</p>
    </div>
  );
}

/** CG · Apply_Popup Detail@Cregis `66:22931` — CF canvas Apply 区为空，Preview 对照 CG Apply。 */
export function PopupDetail({
  language = "CHS",
  className,
}: {
  language?: "ENG" | "CHS";
  className?: string;
}) {
  return (
    <section
      className={cn("eds-popup-detail", className)}
      data-name="Apply_Popup Detail@Cregis"
      data-figma-ref="66:22931"
      aria-label="Popup Detail"
    >
      <div className="eds-popup-detail__sticky">
        <div className="eds-popup-detail__close-row">
          <button type="button" tabIndex={-1} className="eds-popup-detail__close-btn">
            <EdsInlineIcon name="eds-close-circle-fill" size={20} />
          </button>
        </div>
        <div className="eds-popup-detail__divider" />
      </div>

      <header className="eds-popup-detail__headline" data-name="Popup Detail-Headline">
        <p className="eds-popup-detail__title">Title</p>
        <div className="eds-popup-detail__raw">
          <p className="eds-popup-detail__headline-text">Headline</p>
          <Tag intent="danger" size="sm">
            Tag
          </Tag>
        </div>
        <div className="eds-popup-detail__divider" />
      </header>

      <DetailSection titled language={language} />
      <div className="eds-popup-detail__divider" />
      <DetailSection titled={false} language={language} />
    </section>
  );
}