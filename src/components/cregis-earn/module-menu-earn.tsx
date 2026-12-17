import { edsIconUrl } from "@/lib/crypto-icon-url";

type MenuLeaf = {
  label: string;
  icon: string;
  active?: boolean;
};

/** Figma `Market Apply_ModuleMenu@Cregis` on EA- Cregis Earn. */
const ITEMS: MenuLeaf[] = [
  { label: "理财账户", icon: "eds-coin-plate", active: true },
  { label: "理财产品", icon: "eds-financial" },
  /** Figma layer still named `eds-add`; rendered SVG is `eds-text-logs-policy`. */
  { label: "当前持仓", icon: "eds-text-logs-policy" },
  { label: "汇款地址", icon: "eds-address-books" },
];

function MenuIcon({ name }: { name: string }) {
  return (
    <span className="relative size-[16px] shrink-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" className="absolute inset-0 block size-full max-w-none" src={edsIconUrl(name)} />
    </span>
  );
}

function ModuleMenuItem({ item }: { item: MenuLeaf }) {
  const active = item.active;
  return (
    <div
      className={`cregis-module-menu-item motion-ease is-paint flex w-[184px] shrink-0 items-center gap-[var(--spacing-2)] overflow-hidden rounded-[var(--radius-sm)] p-[var(--spacing-2)] ${
        active
          ? "cregis-module-menu-item--active motion-none bg-[var(--event-focus-brand)]"
          : "h-[38px] bg-[var(--material-hide)]"
      }`}
      data-name="Module Menu-Item"
    >
      <div className="flex min-w-0 flex-1 items-center gap-[var(--spacing-2)]">
        <MenuIcon name={item.icon} />
        <p
          className={`max-w-[144px] truncate text-[length:var(--body-size-medium)] leading-[var(--body-line-height-medium)] ${
            active ? "text-[var(--text-same-white-primary)]" : "text-[var(--text-base-primary)]"
          }`}
        >
          {item.label}
        </p>
      </div>
    </div>
  );
}

export function ModuleMenuEarn({ dividerEdgeSrc }: { dividerEdgeSrc: string }) {
  const [active, ...rest] = ITEMS;

  return (
    <div
      className="z-10 absolute left-[73px] top-[60px] h-[740px] w-[200px] bg-[var(--box-page)]"
      data-name="Market Apply_ModuleMenu@Cregis"
    >
      <div
        className="absolute left-0 top-[8px] flex w-[200px] flex-col items-center justify-center gap-[12px]"
        data-name="Item Combo"
      >
        <ModuleMenuItem item={active} />
        <div
          className="flex w-full shrink-0 flex-col items-center justify-center gap-[12px]"
          data-name="Crumb"
        >
          <div
            className="relative h-px max-h-px min-h-px w-[184px] shrink-0 bg-[var(--stroke-divider-page)]"
            data-name="Divider"
            role="separator"
          />
          <div
            className="flex w-full shrink-0 flex-col items-start gap-px px-[8px]"
            data-name="UnTitle"
          >
            {rest.map((item) => (
              <ModuleMenuItem key={item.label} item={item} />
            ))}
          </div>
        </div>
      </div>

      <div className="absolute left-[199px] top-0 h-[740px] w-px min-w-px max-w-px">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="absolute inset-0 block size-full max-w-none" src={dividerEdgeSrc} />
      </div>
    </div>
  );
}
