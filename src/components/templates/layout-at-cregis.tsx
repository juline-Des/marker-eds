import type { ReactNode } from "react";
import { ApplyNavBarCregis } from "@/components/cregis-earn/apply-nav-bar-cregis";
import {
  ModuleMenuEarn,
  type EarnMenuLabel,
} from "@/components/cregis-earn/module-menu-earn";
import { EgContainer } from "@/components/eds/container";
import { Divider } from "@/components/eds/divider";
import { edsIconUrl } from "@/lib/crypto-icon-url";

/**
 * Read-only `Layout@Cregis` shell — Figma EA- Cregis Earn `295:11584`
 * (`Type=Navigation, ToolBar=Yes, Paginer=No`).
 * Only `Page Slot` accepts `children`.
 * Outer shell uses DA `EgContainer`（80% `--box-container`，禁止自创透明度）。
 *
 * HP：恢复 Nav `box-menu` 底色 + Page Divider 分割线（Nav|Module / ToolBar 底）。
 */
export function LayoutAtCregis({
  children,
  menuActive,
  onMenuSelect,
  frameHeight = 800,
}: {
  children?: ReactNode;
  menuActive?: EarnMenuLabel;
  onMenuSelect?: (label: EarnMenuLabel) => void;
  /** 理财账户 8 行需要高于默认 800，行距仍按 66。 */
  frameHeight?: number;
}) {
  const slotHeight = frameHeight - 61;
  return (
    <div
      className="eds-layout-host pointer-events-none relative isolate w-[1280px] shrink-0 overflow-hidden rounded-[var(--radius-lg)]"
      style={{ height: frameHeight }}
      data-name="Layout@Cregis"
      data-figma-variant="Type=Navigation, ToolBar=Yes, Paginer=No"
      data-node-id="295:11584"
    >
      <EgContainer
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        style={{ height: frameHeight }}
        pageBg="none"
      />

      <div
        className="absolute left-[72px] top-0 flex min-w-[20px] w-[1208px] items-center overflow-hidden rounded-br-[var(--radius-md)] rounded-tr-[var(--radius-md)] bg-[var(--box-page)]"
        style={{ height: frameHeight }}
        data-name="Container-Page BG."
      >
        <Divider
          type="page"
          direction="vertical"
          className="shrink-0"
          style={{ height: frameHeight }}
        />
      </div>

      <ApplyNavBarCregis height={frameHeight} />
      <ModuleMenuEarn
        activeLabel={menuActive}
        onSelect={onMenuSelect}
        height={frameHeight - 60}
      />
      <ToolBarMarket />

      <div
        className="pointer-events-auto absolute left-[273px] top-[61px] w-[1007px] overflow-hidden"
        style={{ height: slotHeight }}
        data-name="Page Slot"
        data-node-id="187:7790"
      >
        {children}
      </div>
    </div>
  );
}

/** Figma `Apply_ToolBar@Market` on EA- Cregis Earn. */
function ToolBarMarket() {
  return (
    <div
      className="z-10 absolute left-[73px] top-0 h-[61px] w-[1207px] overflow-hidden bg-[var(--box-page)]"
      data-name="Apply_ToolBar@Market"
    >
      <Divider
        type="page"
        direction="horizontal"
        className="absolute bottom-0 left-0 min-w-[24px] w-full"
      />
      <div
        className="absolute left-[var(--spacing-4)] top-[var(--spacing-4)] flex items-center gap-[var(--spacing-2)]"
        data-name="Raw"
      >
        <span className="relative size-[28px] shrink-0" data-name="eds-application-Remittance">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            className="absolute inset-0 block size-full max-w-none"
            src={edsIconUrl("eds-application-21")}
          />
        </span>
        <p
          className="shrink-0 whitespace-nowrap text-[length:var(--body-size-large)] font-medium leading-[var(--body-line-height-large)] text-[var(--text-base-primary)]"
          data-name="ToolBar-Title"
        >
          Cregis Earn
        </p>
      </div>
      <div
        className="absolute right-[var(--spacing-4)] top-[14px] flex h-[32px] items-center gap-[var(--spacing-1)]"
        data-name="Functional Combo"
      >
        <span
          className="flex h-[28px] items-center gap-[var(--spacing-2)] rounded-[var(--radius-full)] border border-solid border-[var(--material-base-quaternary)] px-[10px]"
          aria-hidden
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-[14px]" src={edsIconUrl("eds-market-pin")} />
          <span
            className="h-[12px] w-px shrink-0 origin-center scale-x-50 bg-[var(--stroke-divider-page)]"
            aria-hidden
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-[16px]" src={edsIconUrl("eds-close")} />
        </span>
      </div>
    </div>
  );
}
