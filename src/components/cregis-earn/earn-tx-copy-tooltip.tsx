"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";
import "@/styles/earn-tx-copy-tooltip.css";

const COPY_MAX_WIDTH = 640;
const TIP_GAP = 1;

/**
 * Earn 交易记录：交易订单号 / 申购订单ID / 交易哈希。
 * 展开层对齐 work-cregis-desktop TextOverflowTooltip（可复制，最大宽 640）。
 * 浮层底使用 Container 规则 `--box-container`（80%）。
 */
export function EarnTxCopyValue({
  display,
  full,
  tone = "primary",
  copyLabel,
}: {
  display: string;
  full: string;
  tone?: "primary" | "secondary";
  copyLabel: string;
}) {
  const tipId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });

  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return;
    const place = () => {
      const trigger = triggerRef.current;
      const rect = trigger?.getBoundingClientRect();
      const panel = panelRef.current;
      if (!trigger || !rect) return;
      const cell = trigger.closest(".eds-list-l")?.getBoundingClientRect();
      const anchorBottom = cell?.bottom ?? rect.bottom;
      const width = panel?.offsetWidth ?? 0;
      const height = panel?.offsetHeight ?? 0;
      const host = trigger.closest(".cregis-earn-page")?.getBoundingClientRect();
      const minLeft = Math.max(8, (host?.left ?? 0) + 8);
      const maxRight = Math.min(window.innerWidth - 8, (host?.right ?? window.innerWidth) - 8);
      const left = Math.min(Math.max(minLeft, rect.left), Math.max(minLeft, maxRight - width));
      const below = anchorBottom + TIP_GAP;
      const top =
        below + height > window.innerHeight - 8
          ? Math.max(8, rect.top - height - TIP_GAP)
          : below;
      setPos({ top, left });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, full]);

  useEffect(() => {
    if (!open) {
      setCopied(false);
      return;
    }
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (triggerRef.current?.contains(target) || panelRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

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
        onClick={(event) => {
          event.stopPropagation();
          setOpen((value) => !value);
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
                  onClick={(event) => {
                    event.stopPropagation();
                    void navigator.clipboard?.writeText(full);
                    setCopied(true);
                  }}
                >
                  <span
                    className="earn-tx-copy-tip__copy-icon"
                    style={{
                      WebkitMaskImage: 'url("/eds/icons/eds-copy.svg")',
                      maskImage: 'url("/eds/icons/eds-copy.svg")',
                    }}
                    aria-hidden
                  />
                </button>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
