import { edsIconUrl } from "@/lib/crypto-icon-url";

type MenuLeaf = {
  label: string;
  icon: string;
  active?: boolean;
  branch?: boolean;
};

type MenuGroup = {
  title?: string;
  items: MenuLeaf[];
};

const GROUPS: MenuGroup[] = [
  {
    items: [
      { label: "资产", icon: "eds-coin-btc", active: true },
      { label: "发送", icon: "eds-arrow-up" },
      { label: "接收", icon: "eds-arrow-down" },
    ],
  },
  {
    title: "记录",
    items: [
      { label: "交易记录", icon: "eds-convert", branch: true },
      { label: "归集记录", icon: "eds-gather", branch: true },
    ],
  },
  {
    title: "管理",
    items: [
      { label: "地址", icon: "eds-address-books" },
      { label: "钱包设置", icon: "eds-gear" },
    ],
  },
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
        active ? "cregis-module-menu-item--active motion-none bg-[var(--event-focus-brand)]" : "bg-[var(--material-hide)]"
      } ${item.branch ? "justify-between" : ""} ${!active && !item.branch ? "h-[38px]" : ""}`}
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
      {item.branch ? (
        <span className="relative size-[16px] shrink-0 opacity-60">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            className="block size-full"
            src={edsIconUrl("eds-arrow-right-mini-ios")}
          />
        </span>
      ) : null}
    </div>
  );
}

export function ModuleMenuWallet({ dividerEdgeSrc }: { dividerEdgeSrc: string }) {
  return (
    <div
      className="z-10 absolute left-[73px] top-0 h-[800px] w-[200px] bg-[var(--box-page)]"
      data-name="Apply_Module Menu@Cregis"
    >
      <div
        className="flex min-h-[60px] max-h-[60px] shrink-0 items-center gap-[var(--spacing-2)] px-[var(--spacing-2)] py-[var(--spacing-4)]"
        data-name="Module Menu-Title"
      >
        <p className="ml-[var(--spacing-2)] min-w-0 flex-[0_1_auto] truncate text-[length:var(--body-size-large)] font-medium leading-[var(--body-line-height-large)] text-[var(--text-base-primary)]">
          Pixel Studio Pr.
        </p>
        <span className="wallet-assets-tag-stroke-subtle shrink-0">多签</span>
      </div>

      <div className="flex w-[200px] flex-col gap-[var(--spacing-3)] px-[var(--spacing-2)] pb-[var(--spacing-3)]">
        {GROUPS.map((group) => (
          <div key={group.title ?? "primary"} className="flex w-full flex-col gap-[var(--spacing-2)]">
            {group.title ? (
              <p className="px-[var(--spacing-2)] text-[length:var(--footnote-size)] font-medium leading-[var(--footnote-line-height)] text-[var(--text-base-secondary)]">
                {group.title}
              </p>
            ) : null}
            {group.items.map((item) => (
              <ModuleMenuItem key={item.label} item={item} />
            ))}
          </div>
        ))}
      </div>

      <div className="absolute left-[199px] top-0 h-[800px] w-px min-w-px max-w-px">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="absolute inset-0 block size-full max-w-none" src={dividerEdgeSrc} />
      </div>
    </div>
  );
}