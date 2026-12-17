import type { ReactNode } from "react";
import { ApplyNavBarCregis } from "@/components/cregis-earn/apply-nav-bar-cregis";
import { ModuleMenuEarn } from "@/components/cregis-earn/module-menu-earn";
import { edsIconUrl } from "@/lib/crypto-icon-url";
import { layoutAtCregisAssets as img } from "./layout-at-cregis-assets";

/**
 * Read-only `Layout@Cregis` shell — Figma EA- Cregis Earn `295:11584`
 * (`Type=Navigation, ToolBar=Yes, Paginer=No`).
 * Only `Page Slot` accepts `children`.
 */
export function LayoutAtCregis({ children }: { children?: ReactNode }) {
  return (
    <div
      className="eds-layout-host pointer-events-none relative isolate h-[800px] w-[1280px] shrink-0 overflow-hidden rounded-[var(--radius-lg)]"
      data-name="Layout@Cregis"
      data-figma-variant="Type=Navigation, ToolBar=Yes, Paginer=No"
      data-node-id="295:11584"
    >
      <LayerBackdrop />

      <div
        className="absolute left-[72px] top-0 flex h-[800px] min-w-[20px] w-[1208px] items-center overflow-hidden rounded-br-[var(--radius-md)] rounded-tr-[var(--radius-md)] bg-[var(--box-page)]"
        data-name="Container-Page BG."
      >
        <PageEdgeDivider />
      </div>

      <ApplyNavBarCregis />
      <ModuleMenuEarn dividerEdgeSrc={img.dividerModuleMenuEdge} />
      <ToolBarMarket />

      <div
        className="pointer-events-auto absolute left-[273px] top-[61px] h-[739px] w-[1007px] overflow-hidden"
        data-name="Page Slot"
        data-node-id="187:7790"
      >
        {children}
      </div>
    </div>
  );
}

function LayerBackdrop() {
  return (
    <div
      aria-hidden
      className="z-0 absolute inset-0 rounded-[var(--radius-lg)] bg-[var(--box-container)] backdrop-blur-[calc(var(--blur-shallow)/2)]"
      data-name="Container"
    />
  );
}

function PageEdgeDivider() {
  return (
    <div className="relative h-[800px] w-px min-w-px max-w-px shrink-0" data-name="Divider">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" className="absolute inset-0 block size-full max-w-none" src={img.divider} />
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
      <DividerLine src={img.dividerToolBar} className="absolute bottom-0 left-0 h-px w-full" />
      <div className="absolute left-[16px] top-[16px] flex items-center gap-[8px]" data-name="Raw">
        <span className="relative size-[28px] shrink-0" data-name="eds-application-Remittance">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            className="absolute inset-0 block size-full max-w-none"
            src={edsIconUrl("eds-application-Remittance")}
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
        className="absolute right-[16px] top-[14px] flex h-[32px] items-center gap-[var(--spacing-1)]"
        data-name="Functional Combo"
      >
        <span
          className="flex h-[28px] items-center gap-[8px] rounded-[60px] border border-solid border-[var(--material-base-quaternary)] px-[10px]"
          aria-hidden
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-[14px]" src={edsIconUrl("eds-market-pin")} />
          <span className="h-[12px] w-px bg-[var(--stroke-divider-page)]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-[16px]" src={edsIconUrl("eds-close")} />
        </span>
      </div>
    </div>
  );
}

function DividerLine({ src, className }: { src: string; className?: string }) {
  return (
    <div className={`relative min-h-px max-h-px min-w-[24px] ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" className="absolute inset-0 block size-full max-w-none" src={src} />
    </div>
  );
}
