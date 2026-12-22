"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { EarnCopyIcon } from "@/components/cregis-earn/earn-copy-icon";
import { cn } from "@/lib/cn";
import "@/styles/earn-tx-copy-tooltip.css";

const COPY_MAX_WIDTH = 640;
const TIP_GAP = 1;
/** work-cregis-desktop 离开触发区和浮层后约 300ms 收起，便于移到复制按钮。 */
const CLOSE_DELAY_MS = 300;

/**
 * Earn 交易记录：交易订单号 / 申购订单ID / 交易哈希。
 * 鼠标经过展开完整值，对齐 work-cregis-desktop TextOverflowTooltip（可复制，最大宽 640）。
 * 浮层底使用 Figma Popup Box。
 */
export function EarnTxCopyValue({
  display,
  full,
  tone = "primary",
  copyLabel,
  align = "start",
}: {
  display: string;
  full: string;
  tone?: "primary" | "secondary";
  copyLabel: string;
  /** 左列字段左对齐，右列交易哈希右对齐。弹窗对应边与字段边对齐，不平移、不居中。 */
  align?: "start" | "end";
}) {
  const tipId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });

  const cancelClose = () => {
    if (closeTimer.current == null) return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  const openTip = () => {
    cancelClose();
    setOpen(true);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = null;
      setOpen(false);
      setCopied(false);
    }, CLOSE_DELAY_MS);
  };

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return;
    const place = () => {
      const trigger = triggerRef.current;
      const rect = trigger?.getBoundingClientRect();
      const panel = panelRef.current;
      if (!trigger || !rect) return;
      const cell = trigger.closest(".eds-list-l")?.getBoundingClientRect();
      const anchorBottom = cell?.bottom ?? rect.bottom;
      if (panel) panel.style.paddingLeft = "";
      let width = panel?.offsetWidth ?? 0;
      let height = panel?.offsetHeight ?? 0;
      const below = anchorBottom + TIP_GAP;
      let top =
        below + height > window.innerHeight - 8
          ? Math.max(8, rect.top - height - TIP_GAP)
          : below;
      let left = align === "end" ? rect.right - width : rect.left;
      if (align === "end" && panel && width > 0) {
        const radius = Number.parseFloat(getComputedStyle(panel).borderTopLeftRadius) || 0;
        const host = trigger.closest(".cregis-earn-page");
        const labels = host?.querySelectorAll(
          ".eds-list-l__primary, .eds-list-l__secondary, .earn-tx-copy-value__text",
        );
        let coverLeft = left;
        labels?.forEach((node) => {
          const label = (node as HTMLElement).getBoundingClientRect();
          const overlapsY = label.bottom > top && label.top < top + height;
          const sliced = label.left < left && label.right > left;
          if (overlapsY && sliced) coverLeft = Math.min(coverLeft, label.left - radius);
        });
        if (coverLeft < left) {
          const basePad = Number.parseFloat(getComputedStyle(panel).paddingLeft) || 0;
          panel.style.paddingLeft = `${basePad + (left - coverLeft)}px`;
          width = panel.offsetWidth;
          height = panel.offsetHeight;
          top =
            below + height > window.innerHeight - 8
              ? Math.max(8, rect.top - height - TIP_GAP)
              : below;
          left = rect.right - width;
        }
      }
      setPos({ top, left });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, full, align]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        cancelClose();
        setOpen(false);
        setCopied(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      cancelClose();
    };
  }, []);

  const focusInside = (target: EventTarget | null) => {
    const node = target as Node | null;
    return Boolean(
      node && (triggerRef.current?.contains(node) || panelRef.current?.contains(node)),
    );
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={cn(
          "earn-tx-copy-value",
          tone === "secondary" && "earn-tx-copy-value--secondary",
          open && "earn-tx-copy-value--open",
        )}
        aria-expanded={open}
        aria-controls={open ? tipId : undefined}
        data-name="EarnTxCopyValue"
        onPointerEnter={openTip}
        onPointerLeave={scheduleClose}
        onFocus={openTip}
        onBlur={(event) => {
          if (focusInside(event.relatedTarget)) return;
          scheduleClose();
        }}
        onClick={(event) => {
          event.stopPropagation();
        }}
      >
        <span className="earn-tx-copy-value__text">{display}</span>
      </button>
      {open
        ? createPortal(
            <div
              ref={panelRef}
              id={tipId}
              className="earn-tx-copy-tip"
              role="tooltip"
              style={{ top: pos.top, left: pos.left, maxWidth: COPY_MAX_WIDTH }}
              data-name="Tooltip"
              data-align={align}
              onPointerEnter={openTip}
              onPointerLeave={scheduleClose}
            >
              <div className="earn-tx-copy-tip__row">
                <span className="earn-tx-copy-tip__text">{full}</span>
                <button
                  type="button"
                  className={cn(
                    "earn-tx-copy-tip__copy",
                    copied && "earn-tx-copy-tip__copy--copied",
                  )}
                  aria-label={copyLabel}
                  onFocus={openTip}
                  onBlur={(event) => {
                    if (focusInside(event.relatedTarget)) return;
                    scheduleClose();
                  }}
                  onClick={(event) => {
                    event.stopPropagation();
                    void navigator.clipboard?.writeText(full);
                    setCopied(true);
                  }}
                >
                  <EarnCopyIcon className="earn-tx-copy-tip__copy-icon" />
                </button>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
