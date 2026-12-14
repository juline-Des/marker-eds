"use client";

import { Button } from "@/components/eds/button";
import { cn } from "@/lib/cn";
import "@/styles/eds-data-list.css";

export type DataListSize = "Xl" | "Md";

export type DataListProps = {
  size?: DataListSize;
  showToolbar?: boolean;
  showPaginer?: boolean;
  toolbarTitle?: string;
  totalResults?: number;
  rowCount?: number;
  className?: string;
};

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

function ToolbarAction({ label, icon }: { label: string; icon: string }) {
  return (
    <button type="button" tabIndex={-1} className="eds-data-list__toolbar-action">
      <span className="eds-data-list__toolbar-action-icon">
        <EdsInlineIcon name={icon} />
      </span>
      <span>{label}</span>
    </button>
  );
}

function FieldPills({ stacked }: { stacked?: boolean }) {
  if (stacked) {
    return (
      <div className="eds-data-list__field-stack">
        <span className="eds-data-list__field-pill eds-data-list__field-pill--lg" />
        <span className="eds-data-list__field-pill eds-data-list__field-pill--sm" />
      </div>
    );
  }
  return <span className="eds-data-list__field-pill eds-data-list__field-pill--lg" />;
}

function RowActions() {
  return (
    <>
      <Button variant="text" tone="subtle" size="sm">
        More
      </Button>
      <Button variant="solid" tone="decor" size="sm">
        Action
      </Button>
    </>
  );
}

const DEFAULT_ROWS_XL = 8;
const DEFAULT_ROWS_MD = 12;

export function DataList({
  size = "Xl",
  showToolbar = true,
  showPaginer = true,
  toolbarTitle = "Item",
  totalResults = 8,
  rowCount,
  className,
}: DataListProps) {
  const resolvedRowCount =
    rowCount ?? (size === "Md" ? DEFAULT_ROWS_MD : DEFAULT_ROWS_XL);
  const bodyMin = size === "Md" ? "eds-data-list__body-cell--md" : "";
  const stripeRowClass =
    size === "Md" ? "eds-data-list__stripe-row--md" : "eds-data-list__stripe-row--xl";

  return (
    <section
      className={cn("eds-data-list", className)}
      data-name="DataList"
      data-figma-ref="56:9866"
      aria-label="DataList"
    >
      {showToolbar ? (
        <div className="eds-data-list__toolbar" data-name="Apply_ToolBar@Cregis">
          <p className="eds-data-list__toolbar-title">{toolbarTitle}</p>
          <div className="eds-data-list__toolbar-actions">
            <ToolbarAction label="Batch" icon="eds-batch" />
            <ToolbarAction label="Refresh" icon="eds-arrow-refresh" />
            <ToolbarAction label="Skid" icon="eds-square-dashed" />
          </div>
        </div>
      ) : null}

      <div className="eds-data-list__table-wrap" data-name="Page Slot">
        <div className="eds-data-list__stripe-layer" aria-hidden>
          <div className="eds-data-list__stripe-head" />
          {Array.from({ length: resolvedRowCount }, (_, i) => (
            <div
              key={i}
              className={cn(
                "eds-data-list__stripe-row",
                stripeRowClass,
                i % 2 === 1 && "eds-data-list__stripe-row--alt",
              )}
            />
          ))}
        </div>

        <div className="eds-data-list__columns" data-name="Apply_Data Table-Grids@Cregis">
          <div className="eds-data-list__col eds-data-list__col--leading">
            <div
              className="eds-data-list__header-cell"
              data-name="Apply_Table Header@Cregis"
            >
              <div className="eds-data-list__header-pair">
                <span>Header</span>
                <span className="eds-data-list__header-divider" />
                <span>Header</span>
              </div>
            </div>
            {Array.from({ length: resolvedRowCount }, (_, i) => (
              <div
                key={i}
                className={cn("eds-data-list__body-cell", bodyMin)}
                data-name="Data Table-Item"
              >
                <FieldPills stacked />
              </div>
            ))}
          </div>

          <div className="eds-data-list__col eds-data-list__col--middle">
            <div className="eds-data-list__header-cell eds-data-list__header-cell--center">
              <span>Header</span>
              <button
                type="button"
                tabIndex={-1}
                className="eds-data-list__header-trigger"
                aria-label="Header menu"
              >
                <EdsInlineIcon name="eds-arrow-down-mini-ios" size={12} />
              </button>
            </div>
            {Array.from({ length: resolvedRowCount }, (_, i) => (
              <div
                key={i}
                className={cn(
                  "eds-data-list__body-cell eds-data-list__body-cell--center",
                  bodyMin,
                )}
              >
                <FieldPills />
              </div>
            ))}
          </div>

          <div className="eds-data-list__col eds-data-list__col--middle">
            <div className="eds-data-list__header-cell eds-data-list__header-cell--center">
              Header
            </div>
            {Array.from({ length: resolvedRowCount }, (_, i) => (
              <div
                key={i}
                className={cn(
                  "eds-data-list__body-cell eds-data-list__body-cell--center",
                  bodyMin,
                )}
              >
                <FieldPills />
              </div>
            ))}
          </div>

          <div className="eds-data-list__col eds-data-list__col--actions">
            <div className="eds-data-list__header-cell eds-data-list__header-cell--end">
              Header
            </div>
            {Array.from({ length: resolvedRowCount }, (_, i) => (
              <div
                key={i}
                className={cn(
                  "eds-data-list__body-cell eds-data-list__body-cell--end",
                  bodyMin,
                )}
              >
                <RowActions />
              </div>
            ))}
          </div>
        </div>
      </div>

      {showPaginer ? (
        <div className="eds-data-list__paginer" data-name="Apply_Paginer@Cregis">
          <div className="eds-data-list__paginer-inner">
            <div className="eds-data-list__paginer-left">
              <div className="eds-data-list__paginer-nav">
                <button type="button" tabIndex={-1} className="eds-data-list__paginer-page-btn">
                  <EdsInlineIcon name="eds-arrow-go-first" />
                </button>
                <button type="button" tabIndex={-1} className="eds-data-list__paginer-page-btn">
                  <EdsInlineIcon name="eds-arrow-left-mini-ios" />
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  className="eds-data-list__paginer-page-btn eds-data-list__paginer-page-btn--active"
                >
                  1
                </button>
                <button type="button" tabIndex={-1} className="eds-data-list__paginer-page-btn">
                  <EdsInlineIcon name="eds-arrow-right-mini-ios" />
                </button>
                <button type="button" tabIndex={-1} className="eds-data-list__paginer-page-btn">
                  <EdsInlineIcon name="eds-arrow-go-last" />
                </button>
              </div>
              <div className="eds-data-list__paginer-total">
                <span>Total</span>
                <span>{totalResults}</span>
                <span>Results</span>
                <button type="button" tabIndex={-1} className="eds-data-list__header-trigger">
                  <EdsInlineIcon name="eds-arrow-down-mini-ios" size={12} />
                </button>
              </div>
            </div>
            <div className="eds-data-list__paginer-stats">
              <span>
                <span className="eds-data-list__paginer-stat-label">Item </span>
                <span className="eds-data-list__paginer-stat-value">0</span>
              </span>
              <span>
                <span className="eds-data-list__paginer-stat-label">Item </span>
                <span className="eds-data-list__paginer-stat-value">0</span>
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}