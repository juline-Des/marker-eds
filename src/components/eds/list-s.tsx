"use client";

import { EdsInlineIcon } from "@/components/eds/eds-inline-icon";
import { cn } from "@/lib/cn";
import { cryptoIconPublicUrl } from "@/lib/showcase-crypto";
import "@/styles/eds-data-list-cells.css";

/** Figma `List=S` — preserve file spelling `Rignt`. */
export type ListSAlign = "Left" | "Center" | "Rignt";

export type ListSProps = {
  list?: ListSAlign;
  coin?: boolean;
  icon?: boolean;
  /** Figma Body sample — default `USDC`. */
  label?: string;
  className?: string;
};

/**
 * Combo `List=S` — small (Md / 46px) data-list cell.
 * Figma props: List / Coin / Icon.
 */
export function ListS({
  list = "Left",
  coin = true,
  icon = false,
  label = "USDC",
  className,
}: ListSProps) {
  const alignClass =
    list === "Center"
      ? "eds-list-s--center"
      : list === "Rignt"
        ? "eds-list-s--end"
        : "eds-list-s--start";
  const rowAlign =
    list === "Center"
      ? "eds-list-s__row--center"
      : list === "Rignt"
        ? "eds-list-s__row--end"
        : undefined;

  return (
    <div
      className={cn("eds-list-s", alignClass, className)}
      data-name="List=S"
      data-list={list}
      data-coin={coin ? "Yes" : "No"}
      data-icon={icon ? "Yes" : "No"}
    >
      <div className={cn("eds-list-s__row", rowAlign)} data-name="List">
        {coin ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cryptoIconPublicUrl("eds-usdc-usdcoin")}
            alt=""
            width={18}
            height={18}
            className="eds-list-s__coin"
          />
        ) : null}
        <span className="eds-list-s__text">{label}</span>
        {icon ? <EdsInlineIcon name="eds-copy" size={12} /> : null}
      </div>
    </div>
  );
}
