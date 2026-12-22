"use client";

import { EdsNavIcon } from "@/components/cregis-earn/eds-nav-icon";
import { Divider } from "@/components/eds/divider";
import "@/styles/cregis-earn-page.css";

export type EarnMenuLabel = "理财账户" | "理财产品" | "当前持仓" | "汇款地址";

type MenuLeaf = {
  label: EarnMenuLabel;
  icon: string;
};

/** Figma `Market Apply_ModuleMenu@Cregis` on EA- Cregis Earn. */
const ITEMS: MenuLeaf[] = [
  { label: "理财账户", icon: "eds-coin-plate" },
  { label: "理财产品", icon: "eds-financial" },
  /** Figma layer still named `eds-add`; rendered SVG is `eds-text-logs-policy`. */
  { label: "当前持仓", icon: "eds-text-logs-policy" },
  { label: "汇款地址", icon: "eds-address-books" },
];

function ModuleMenuItem({
  item,
  active,
  onSelect,
}: {
  item: MenuLeaf;
  active: boolean;
  onSelect?: (label: EarnMenuLabel) => void;
}) {
  return (
    <button
      type="button"
      className={`cregis-module-menu-item motion-ease is-paint flex w-[184px] shrink-0 items-center gap-[var(--spacing-2)] overflow-hidden rounded-[var(--radius-sm)] p-[var(--spacing-2)] ${
        active
          ? "cregis-module-menu-item--active motion-none bg-[var(--event-focus-brand)] text-[var(--text-same-white-primary)]"
          : "h-[38px] bg-[var(--material-hide)] text-[var(--text-base-primary)]"
      }`}
      data-name="Module Menu-Item"
      aria-current={active ? "page" : undefined}
      onClick={onSelect ? () => onSelect(item.label) : undefined}
    >
      <div className="flex min-w-0 flex-1 items-center gap-[var(--spacing-2)]">
        {/* Figma 16px 图标：屏幕线宽 1.4，颜色 stroke-base-secondary，见 cregis-earn-page.css */}
        <EdsNavIcon name={item.icon} size="sm" />
        <p
          className={`max-w-[144px] truncate text-[length:var(--body-size-medium)] leading-[var(--body-line-height-medium)] ${
            active ? "text-[var(--text-same-white-primary)]" : "text-[var(--text-base-primary)]"
          }`}
        >
          {item.label}
        </p>
      </div>
    </button>
  );
}

export function ModuleMenuEarn({
  activeLabel = "理财账户",
  onSelect,
  height = 740,
}: {
  dividerEdgeSrc?: string;
  activeLabel?: EarnMenuLabel;
  onSelect?: (label: EarnMenuLabel) => void;
  height?: number;
} = {}) {
  const [first, ...rest] = ITEMS;

  return (
    <div
      className="cregis-module-menu z-10 absolute left-[73px] top-[60px] w-[200px] bg-[var(--box-page)]"
      style={{ height }}
      data-name="Market Apply_ModuleMenu@Cregis"
    >
      <div
        className="absolute left-0 top-[8px] flex w-[200px] flex-col items-center justify-center gap-[12px]"
        data-name="Item Combo"
      >
        <ModuleMenuItem
          item={first}
          active={activeLabel === first.label}
          onSelect={onSelect}
        />
        <div
          className="flex w-full shrink-0 flex-col items-center justify-center gap-[12px]"
          data-name="Crumb"
        >
          <Divider type="page" direction="horizontal" className="w-[184px] shrink-0" />
          <div
            className="flex w-full shrink-0 flex-col items-start gap-px px-[8px]"
            data-name="UnTitle"
          >
            {rest.map((item) => (
              <ModuleMenuItem
                key={item.label}
                item={item}
                active={activeLabel === item.label}
                onSelect={onSelect}
              />
            ))}
          </div>
        </div>
      </div>

      <Divider
        type="page"
        direction="vertical"
        className="absolute left-[199px] top-0 shrink-0"
        style={{ height }}
      />
    </div>
  );
}
