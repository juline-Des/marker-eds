"use client";

import type { ReactNode } from "react";
import { EdsInlineIcon } from "@/components/eds/eds-inline-icon";
import { cn } from "@/lib/cn";
import { cryptoIconPublicUrl } from "@/lib/showcase-crypto";
import "@/styles/eds-data-list-cells.css";

/** Figma `List=L` — preserve file spellings `Lift` / `Rignt` / `Right`. */
export type ListLAlign = "Lift" | "Right" | "Rignt";

export type ListLPrimaryTone = "default" | "brand" | "danger";

export type ListLProps = {
  list?: ListLAlign;
  icon?: boolean;
  /**
   * Secondary-line eds-copy when `text` dual. Defaults to `icon`
   * (Figma Icon=Yes on TX/ORD). Pass `false` for hash+time cells.
   */
  secondaryIcon?: boolean;
  text?: boolean;
  coin?: boolean;
  /** Crypto icon file stem when `coin` — e.g. `eds-usdt-tether usd`. */
  coinName?: string;
  /** Primary line — Figma Body sample. */
  primary?: string;
  /** Replaces the primary text node. Used by Earn overflow copy. */
  primaryContent?: ReactNode;
  /** Secondary line — Figma Footnote sample when `text`. */
  secondary?: string;
  /** Replaces the secondary text node. Used by Earn overflow copy. */
  secondaryContent?: ReactNode;
  /** Amount / status coloring — Figma `text/brand-primary` or `stroke/color-danger`. */
  primaryTone?: ListLPrimaryTone;
  className?: string;
};

function isEndAlign(list: ListLAlign) {
  return list === "Right" || list === "Rignt";
}

function CryptoCoin({ name = "eds-usdc-usdcoin" }: { name?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={cryptoIconPublicUrl(name)}
      alt=""
      width={18}
      height={18}
      className="eds-list-l__coin"
    />
  );
}

/**
 * Combo `List=L` — large (Xl / 66px) data-list cell.
 * Figma props: List / Icon / Text / Coin.
 */
export function ListL({
  list = "Lift",
  icon = true,
  secondaryIcon,
  text = true,
  coin = false,
  coinName = "eds-usdc-usdcoin",
  primary,
  primaryContent,
  secondary,
  secondaryContent,
  primaryTone = "default",
  className,
}: ListLProps) {
  const end = isEndAlign(list);
  const showDual = text && !coin;
  const showSecondaryIcon = secondaryIcon ?? icon;
  const primaryText =
    primary ??
    (showDual
      ? icon
        ? "TX202407...0003"
        : "Sp202506220002"
      : coin && !text && !icon
        ? "USDT"
        : "TX202407...0003");
  const secondaryText =
    secondary ??
    (showDual
      ? icon
        ? "ORD20240...1003"
        : "2027-10-23  12:22:54"
      : undefined);

  return (
    <div
      className={cn(
        "eds-list-l",
        end ? "eds-list-l--end" : "eds-list-l--start",
        className,
      )}
      data-name="List=L"
      data-list={list}
      data-icon={icon ? "Yes" : "No"}
      data-text={text ? "Yes" : "No"}
      data-coin={coin ? "Yes" : "No"}
    >
      <div
        className={cn("eds-list-l__row", end && "eds-list-l__row--end")}
        data-name="List"
      >
        {coin ? <CryptoCoin name={coinName} /> : null}
        {primaryContent ?? (
          <span
            className={cn(
              "eds-list-l__primary",
              primaryTone === "brand" && "eds-list-l__primary--brand",
              primaryTone === "danger" && "eds-list-l__primary--danger",
            )}
          >
            {primaryText}
          </span>
        )}
        {icon ? (
          <EdsInlineIcon className="eds-list-l__copy" name="eds-copy" size={12} />
        ) : null}
      </div>
      {showDual && secondaryText ? (
        <div
          className={cn("eds-list-l__row", end && "eds-list-l__row--end")}
          data-name="List"
        >
          {secondaryContent ?? (
            <span className="eds-list-l__secondary">{secondaryText}</span>
          )}
          {showSecondaryIcon ? (
            <EdsInlineIcon className="eds-list-l__copy" name="eds-copy" size={12} />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
