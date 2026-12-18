"use client";

import { Divider } from "@/components/eds/divider";
import { cn } from "@/lib/cn";
import "@/styles/eds-paginer.css";

function EdsInlineIcon({ name, size = 16 }: { name: string; size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/eds/icons/${encodeURIComponent(name)}.svg`}
      alt=""
      width={size}
      height={size}
      className="block shrink-0"
    />
  );
}

export type PaginerProps = {
  totalResults?: number;
  activePage?: number;
  showStatistics?: boolean;
  className?: string;
};

/** Figma `CD` · `Apply_Paginer@Cregis` default ENG variant. */
export function Paginer({
  totalResults = 8,
  activePage = 1,
  showStatistics = true,
  className,
}: PaginerProps) {
  return (
    <div
      className={cn("eds-paginer", className)}
      data-name="Apply_Paginer@Cregis"
      data-figma-ref="66:21017"
    >
      <Divider type="page" direction="horizontal" className="min-w-[24px] w-full shrink-0" />
      <div className="eds-paginer__inner">
        <div className="eds-paginer__left">
          <div className="eds-paginer__nav">
            <button type="button" tabIndex={-1} className="eds-paginer__page-btn">
              <EdsInlineIcon name="eds-arrow-go-first" />
            </button>
            <button type="button" tabIndex={-1} className="eds-paginer__page-btn">
              <EdsInlineIcon name="eds-arrow-left-mini-ios" />
            </button>
            <button
              type="button"
              tabIndex={-1}
              className="eds-paginer__page-btn eds-paginer__page-btn--active"
            >
              {activePage}
            </button>
            <button type="button" tabIndex={-1} className="eds-paginer__page-btn">
              <EdsInlineIcon name="eds-arrow-right-mini-ios" />
            </button>
            <button type="button" tabIndex={-1} className="eds-paginer__page-btn">
              <EdsInlineIcon name="eds-arrow-go-last" />
            </button>
          </div>
          <div className="eds-paginer__total">
            <span>Total</span>
            <span>{totalResults}</span>
            <span>Results</span>
            <button type="button" tabIndex={-1} className="eds-paginer__chevron-btn">
              <EdsInlineIcon name="eds-arrow-down-mini-ios" size={12} />
            </button>
          </div>
        </div>
        {showStatistics ? (
          <div className="eds-paginer__stats">
            <span>
              <span className="eds-paginer__stat-label">Item </span>
              <span className="eds-paginer__stat-value">0</span>
            </span>
            <span>
              <span className="eds-paginer__stat-label">Item </span>
              <span className="eds-paginer__stat-value">0</span>
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}