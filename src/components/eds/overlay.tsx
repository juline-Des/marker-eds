"use client";

import { Tag } from "@/components/eds/tag";
import { EdsInlineIcon } from "@/components/eds/eds-inline-icon";
import { PopupDetail } from "@/components/eds/popup-detail";
import { cn } from "@/lib/cn";
import "@/styles/eds-overlay.css";
import "@/styles/eds-popup-detail.css";

const MODULE_LABELS = [
  "Label 1",
  "Label 2",
  "Label 3",
  "Label 4",
  "Label 5",
  "Label 6",
  "Label 7",
  "Label 8",
] as const;

/** BD · Module Dropdown `50:4876` */
export function ModuleDropdown({ className }: { className?: string }) {
  return (
    <div
      className={cn("eds-module-dropdown", className)}
      data-name="Module Dropdown"
      data-figma-ref="50:4876"
    >
      {MODULE_LABELS.map((label) => (
        <div key={label} className="eds-module-dropdown__row">
          <span className="eds-module-dropdown__label">{label}</span>
          <Tag intent="danger" size="sm">
            Tag
          </Tag>
        </div>
      ))}
      <div className="eds-module-dropdown__divider" />
      <div className="eds-module-dropdown__add">
        <EdsInlineIcon name="eds-add" size={16} />
        <span>Add</span>
      </div>
    </div>
  );
}

export function FlotationTrigger({ text = "Text", className }: { text?: string; className?: string }) {
  return (
    <span className={cn("eds-flotation-trigger", className)} data-name="Trigger">
      {text}
    </span>
  );
}

export function FlotationApplyPreview() {
  return (
    <div className="eds-flotation-demo">
      <FlotationTrigger />
      <ModuleDropdown />
    </div>
  );
}

/** BC · Tooltip Style=Flotation Box `50:3262` */
export function TooltipSurface({ className }: { className?: string }) {
  return (
    <div
      className={cn("eds-tooltip-surface", className)}
      data-name="Tooltip"
      data-figma-ref="50:3262"
    >
      <div className="eds-tooltip-surface__slot">Menu Slot</div>
    </div>
  );
}

/** DC · Popup Uses=Detail combo `66:30127` — 文档 Preview 缩略。 */
export function PopupDialogDetailPreview({ className }: { className?: string }) {
  return (
    <div className={cn("eds-popup-shell__scrim", className)} data-figma-ref="66:30127">
      <div className="eds-popup-shell" data-name="Popup">
        <div className="eds-popup-detail__close-row">
          <button type="button" tabIndex={-1} className="eds-popup-detail__close-btn">
            <EdsInlineIcon name="eds-close-circle-fill" size={20} />
          </button>
        </div>
        <div
          className="eds-popup-shell__body"
          style={{
            padding: "var(--spacing-6)",
            display: "flex",
            flexDirection: "column",
            gap: "var(--spacing-4)",
          }}
        >
          <div>
            <p className="eds-popup-detail__title" style={{ textAlign: "left" }}>
              Title
            </p>
            <p className="eds-popup-detail__headline-text">Headline</p>
          </div>
          {MODULE_LABELS.slice(0, 3).map((label) => (
            <div key={label} className="eds-module-dropdown__row" style={{ padding: 0 }}>
              <EdsInlineIcon name="eds-add" size={16} />
              <span className="eds-module-dropdown__label">{label}</span>
              <span className="eds-popup-detail__pill">Value</span>
              <Tag intent="neutral" size="sm">
                Tag
              </Tag>
            </div>
          ))}
          <p className="eds-popup-detail__link" style={{ padding: 0 }}>
            Connect to EDS
          </p>
        </div>
      </div>
    </div>
  );
}

/** DC · Apply_Popup@Cregis Uses=Detail `66:30161` — 模板文档 Preview（1280×800 框）。 */
export function ApplyPopupCregisDetail({ className }: { className?: string }) {
  return (
    <div
      className={cn("eds-popup-apply", className)}
      data-name="Apply_Popup@Cregis"
      data-figma-ref="66:30161"
      data-uses="Detail"
    >
      <div className="eds-popup-apply__bg" data-name="Popup-BG." aria-hidden />
      <div className="eds-popup-apply__box" data-name="Popup-Box">
        <PopupDetail language="CHS" />
      </div>
    </div>
  );
}