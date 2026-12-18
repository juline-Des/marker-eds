"use client";

import { cn } from "@/lib/cn";
import "@/styles/eds-data-list-cells.css";

export type ListStatusSize = "Large" | "Small";

export type ListStatusProps = {
  list?: ListStatusSize;
  /** Figma Status sample — default `交易成功`. */
  label?: string;
  className?: string;
};

/**
 * Combo `List=Status` — status tag cell (Large 66px / Small 46px).
 */
export function ListStatus({
  list = "Large",
  label = "交易成功",
  className,
}: ListStatusProps) {
  return (
    <div
      className={cn(
        "eds-list-status",
        list === "Small" ? "eds-list-status--small" : "eds-list-status--large",
        className,
      )}
      data-name="List=Status"
      data-list={list}
    >
      <span className="eds-list-status__tag" data-name="Status">
        {label}
      </span>
    </div>
  );
}
