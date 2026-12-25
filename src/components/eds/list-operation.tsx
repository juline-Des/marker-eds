"use client";

import { Button } from "@/components/eds/button";
import { cn } from "@/lib/cn";
import "@/styles/eds-data-list-cells.css";

export type ListOperationSize = "Large" | "Small";
export type ListOperationNumber = "More" | "1";

export type ListOperationProps = {
  list?: ListOperationSize;
  number?: ListOperationNumber;
  /** Same White button label — Figma sample `Button`. */
  secondaryLabel?: string;
  /** Decor button label — Figma sample `Button`. */
  primaryLabel?: string;
  /** When set, primary (Decor) button is interactive. */
  onPrimaryClick?: () => void;
  /** When set, secondary (Same White) button is interactive. */
  onSecondaryClick?: () => void;
  className?: string;
};

/**
 * Combo `List=Operation` — row action cell.
 * Figma props: List=Large|Small, Number=More|1.
 */
export function ListOperation({
  list = "Large",
  number = "More",
  secondaryLabel = "Button",
  primaryLabel = "Button",
  onPrimaryClick,
  onSecondaryClick,
  className,
}: ListOperationProps) {
  return (
    <div
      className={cn(
        "eds-list-operation",
        list === "Small" ? "eds-list-operation--small" : "eds-list-operation--large",
        number === "1" ? "eds-list-operation--one" : "eds-list-operation--more",
        className,
      )}
      data-name="List=Operation"
      data-list={list}
      data-number={number}
    >
      {number === "More" ? (
        <Button
          variant="solid"
          tone="sameWhite"
          size="md"
          tabIndex={onSecondaryClick ? 0 : -1}
          onClick={onSecondaryClick}
        >
          {secondaryLabel}
        </Button>
      ) : null}
      <Button
        variant="solid"
        tone="decor"
        size="md"
        tabIndex={onPrimaryClick ? 0 : -1}
        onClick={onPrimaryClick}
      >
        {primaryLabel}
      </Button>
    </div>
  );
}
