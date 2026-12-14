"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/eds/button";
import { EdsInlineIcon } from "@/components/eds/eds-inline-icon";
import { cn } from "@/lib/cn";
import "@/styles/eds-skid.css";

/**
 * DD · Apply_Skid@Cregis `66:29947` (Button=Yes) — 文档 Preview 只读示意。
 * Slot 名按稿面：`Skid Page Solt`。
 */
export function ApplySkidCregis({
  button = true,
  title = "Title",
  children,
  className,
}: {
  button?: boolean;
  title?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn("eds-skid", className)}
      data-name="Apply_Skid@Cregis"
      data-figma-ref="66:29947"
      data-button={button ? "Yes" : "No"}
    >
      <div className="eds-skid__page-bg" data-name="Container-Page BG." aria-hidden>
        <div className="eds-skid__edge" data-name="Divider" />
      </div>

      <header className="eds-skid__title" data-name="Skid-Title">
        <div className="eds-skid__heading" data-name="Heading">
          <p className="eds-skid__title-text">{title}</p>
          <button type="button" tabIndex={-1} className="eds-skid__close" aria-label="Close">
            <EdsInlineIcon name="eds-close" size={20} />
          </button>
        </div>
        <div className="eds-skid__rule" data-name="Divider" aria-hidden />
      </header>

      <div className="eds-skid__slot" data-name="Skid Page Solt">
        {children}
      </div>

      {button ? (
        <footer className="eds-skid__action" data-name="Combo/Action-Skid">
          <div className="eds-skid__rule" data-name="Divider" aria-hidden />
          <div className="eds-skid__action-inner" data-name="Button">
            <Button tone="decor" variant="solid" size="md" className="eds-skid__confirm" tabIndex={-1}>
              Confirm
            </Button>
          </div>
        </footer>
      ) : null}
    </div>
  );
}
