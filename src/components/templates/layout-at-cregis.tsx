import type { ReactNode } from "react";
import { layoutAtCregisAssets as img } from "./layout-at-cregis-assets";

/**
 * Read-only `Layout@Cregis` shell — Figma `187:7795`
 * (`Type=Navigation, ToolBar=Yes, Paginer=Yes`) with `Apply_ModuleMenu@Cregis` chrome.
 * Only `Page Slot` accepts `children`.
 */
export function LayoutAtCregis({ children }: { children?: ReactNode }) {
  return (
    <div
      className="pointer-events-none relative mx-auto h-[800px] w-full max-w-[1280px] overflow-hidden rounded-[var(--radius-lg)]"
      data-name="Layout@Cregis"
      data-figma-variant="Type=Navigation, ToolBar=Yes, Paginer=Yes"
      data-node-id="187:7795"
    >
      <LayerBackdrop />

      <div
        className="absolute left-[72px] top-0 flex h-[800px] min-w-[20px] w-[1208px] items-center overflow-hidden rounded-br-[var(--radius-md)] rounded-tr-[var(--radius-md)] bg-[var(--box-page)]"
        data-name="Container-Page BG."
      >
        <PageEdgeDivider />
      </div>

      <NavBar />
      <ModuleMenuMarket />
      <ToolBarMarket />
      <PaginerBar />

      <div
        className="pointer-events-auto absolute left-[273px] top-[61px] h-[686px] w-[1007px] overflow-auto"
        data-name="Page Slot"
        data-node-id="187:7797"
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
      className="absolute inset-0 rounded-[var(--radius-lg)] bg-[var(--box-container)] backdrop-blur-[calc(var(--blur-shallow)/2)]"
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

function NavBar() {
  const modules = [
    { icon: img.edsWallet, label: "Wallet" },
    { icon: img.edsCirculation, label: "Tasks" },
    { icon: img.edsFloderFavorite, label: "WaaS" },
    { icon: img.edsGlobalPayments, label: "Payment Engine" },
    { icon: img.edsBill, label: "Report" },
    { icon: img.edsDatabaseSafety, label: "Risk Control" },
    { icon: img.edsCategorization, label: "Manage" },
    { icon: img.edsAppEcology, label: "Marketplace", tracking: "-0.11px" },
  ] as const;

  return (
    <div
      className="absolute left-0 top-0 flex h-[800px] w-[72px] max-w-[72px] min-w-[72px] flex-col items-center overflow-hidden"
      data-name="Apply_NavBar@Cregis"
    >
      <div className="flex w-[72px] shrink-0 flex-col items-center gap-[var(--spacing-4)] overflow-hidden px-0 py-[var(--spacing-3)]">
        <SystemButtonsStrip />
        <CorpLogo />
      </div>

      <div className="flex min-h-0 w-full max-w-[72px] flex-1 flex-col items-center gap-[var(--spacing-3)] overflow-hidden px-[var(--spacing-2)] pb-[var(--spacing-3)] pt-[var(--spacing-2)]">
        {modules.map((item) => (
          <NavModule key={item.label} {...item} />
        ))}
        <div className="relative h-px min-h-px max-h-px w-[24px] min-w-[24px] shrink-0">
          <div className="absolute inset-[-25%_0_0_0]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="block size-full max-w-none" src={img.dividerModuleSplit} />
          </div>
        </div>
        <NavModule icon={img.edsApplication21} label="CSPN" nowrap />
      </div>

      <NavIndividuals />
    </div>
  );
}

function SystemButtonsStrip() {
  return (
    <div className="relative h-[12px] w-[72px] shrink-0" data-name="System Buttons">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" className="absolute inset-0 block size-full max-w-none" src={img.systemButtons} />
    </div>
  );
}

function CorpLogo() {
  return (
    <div
      className="relative size-[40px] shrink-0 overflow-hidden rounded-[var(--radius-sm)] bg-[var(--material-same-white-tertiary)]"
      data-name="NavBar-Corporation"
    >
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[23px] font-bold leading-[40px] text-[var(--text-base-primary)]">
        G
      </span>
    </div>
  );
}

function NavModule({
  icon,
  label,
  tracking,
  nowrap,
}: {
  icon: string;
  label: string;
  tracking?: string;
  nowrap?: boolean;
}) {
  return (
    <div
      className="flex w-full max-w-[68px] shrink-0 flex-col items-center gap-0 overflow-hidden"
      data-name="NavBar-Module"
    >
      <div className="flex shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-sm)] bg-[var(--material-hide)] px-[9px] py-[5px]">
        <div className="relative size-[20px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="absolute inset-0 block size-full max-w-none" src={icon} />
        </div>
      </div>
      <p
        className={`min-w-px ${nowrap ? "shrink-0 whitespace-nowrap" : "flex-1"} max-w-[64px] text-center font-medium text-[length:var(--bar-size)] leading-[var(--bar-line-height)] text-[var(--text-base-secondary)]`}
        style={tracking ? { letterSpacing: tracking } : undefined}
      >
        {label}
      </p>
    </div>
  );
}

function NavIndividuals() {
  return (
    <div className="flex w-[72px] shrink-0 flex-col items-center justify-end gap-[var(--spacing-2)] overflow-hidden pb-[var(--spacing-4)] pt-0">
      <div className="relative h-px min-h-px max-h-px w-[72px] min-w-[72px] shrink-0">
        <div className="absolute inset-[-50%_0_0_0]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="block size-full max-w-none" src={img.dividerIndividuals} />
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-center justify-end gap-[var(--spacing-1)] overflow-hidden pb-[var(--spacing-1)]">
        {[img.edsNotice, img.edsEarphone, img.edsInterfaceLock].map((src) => (
          <div
            key={src}
            className="flex shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-full)] p-[var(--spacing-2)]"
            data-name="NavBar-Bottom iCons"
          >
            <div className="relative size-[16px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="absolute inset-0 block size-full max-w-none" src={src} />
            </div>
          </div>
        ))}
      </div>
      <div
        className="flex shrink-0 items-end justify-center overflow-hidden rounded-[var(--radius-full)] p-[var(--spacing-025)]"
        data-name="NavBar-Avatar"
      >
        <div className="relative size-[36px] shrink-0 rounded-[var(--radius-full)] bg-[#1c58b1]">
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center text-[length:var(--bar-size)] font-medium leading-[var(--bar-line-height)] text-[var(--text-same-white-primary)]">
            N
          </span>
        </div>
      </div>
    </div>
  );
}

function ModuleMenuMarket() {
  return (
    <div
      className="absolute left-[73px] top-[60px] h-[740px] w-[200px] bg-[var(--box-page)]"
      data-name=" Market Apply_ModuleMenu@Cregis"
    >
      <div className="absolute left-0 top-[8px] flex w-[200px] flex-col items-center justify-center gap-3">
        <ModuleMenuItem active icon={img.edsExchangeRates} label="Swap" />
        <div className="flex w-full shrink-0 flex-col items-center justify-center gap-3">
          <DividerLine src={img.dividerModuleMenuCrumb} className="h-px w-[184px]" />
          <div className="flex w-full flex-col items-start gap-px px-[var(--spacing-2)]">
            <ModuleMenuItem icon={img.edsTextOrder} label="Records" />
            <ModuleMenuItem icon={img.edsTextApproved} label="Approve" />
          </div>
        </div>
      </div>
      <div className="absolute left-[199px] top-0 h-[740px] w-px min-w-px max-w-px">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="absolute inset-0 block size-full max-w-none" src={img.dividerModuleMenuEdge} />
      </div>
    </div>
  );
}

function ModuleMenuItem({
  icon,
  label,
  active,
}: {
  icon: string;
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={`flex w-[184px] shrink-0 items-center gap-[var(--spacing-2)] overflow-hidden rounded-[var(--radius-sm)] p-[var(--spacing-2)] ${active ? "" : "h-[38px]"} ${
        active ? "bg-[var(--event-focus-brand)]" : "bg-[var(--material-hide)]"
      }`}
      data-name="Module Menu-Item"
    >
      <div className="relative size-[16px] shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="absolute inset-0 block size-full max-w-none" src={icon} />
      </div>
      <p
        className={`max-w-[144px] shrink-0 whitespace-nowrap text-[length:var(--body-size-medium)] leading-[var(--body-line-height-medium)] ${
          active ? "text-[var(--text-same-white-primary)]" : "text-[var(--text-base-primary)]"
        }`}
      >
        {label}
      </p>
    </div>
  );
}

function ToolBarMarket() {
  return (
    <div
      className="absolute left-[73px] top-0 h-[61px] w-[1207px] overflow-hidden bg-[var(--box-page)]"
      data-name="Apply_ToolBar@Market"
    >
      <DividerLine src={img.dividerToolBar} className="absolute bottom-0 left-0 h-px w-full" />
      <div className="absolute left-[16px] top-[16px] flex items-center gap-[var(--spacing-2)]">
        <div className="relative size-[28px] shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="absolute inset-0 block size-full max-w-none" src={img.edsApplication22} />
        </div>
        <p className="shrink-0 whitespace-nowrap text-center text-[length:var(--body-size-large)] font-medium leading-[var(--body-line-height-large)] text-[var(--text-base-primary)]">
          Market Title
        </p>
      </div>
      <div className="absolute right-[17px] top-[16px] flex h-[28px] w-[76px] items-center justify-end">
        <div className="absolute inset-0 rounded-[60px] border border-[var(--material-base-quaternary)] bg-[var(--material-hide)]" />
        <div className="relative mr-9 size-[16px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="absolute inset-0 block size-full max-w-none" src={img.edsMarketPin} />
        </div>
        <div className="absolute right-[18px] top-1/2 h-3 w-px -translate-y-1/2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="absolute inset-0 block size-full max-w-none" src={img.dividerToolBarPin} />
        </div>
        <div className="relative mr-1 size-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="absolute inset-0 block size-full max-w-none" src={img.edsClose} />
        </div>
      </div>
    </div>
  );
}

function PaginerBar() {
  return (
    <div
      className="absolute left-[273px] top-[747px] flex w-[1007px] min-w-[639px] flex-col items-start justify-center gap-0 overflow-hidden rounded-br-[var(--radius-md)] bg-[var(--box-page)] p-0"
      data-name="Apply_Paginer@Cregis"
    >
      <DividerLine src={img.dividerPaginer} className="h-px w-full shrink-0" />
      <div className="flex h-[52px] w-full shrink-0 items-center justify-between overflow-hidden pl-[var(--spacing-4)] pr-[var(--spacing-6)]">
        <PaginerControls />
      </div>
    </div>
  );
}

function PaginerControls() {
  const arrows = [
    img.edsArrowGoFirst,
    img.edsArrowLeftMiniIos,
    null,
    img.edsArrowRightMiniIos,
    img.edsArrowGoLast,
  ] as const;

  return (
    <div className="flex shrink-0 items-center gap-[var(--spacing-5)] overflow-hidden p-0">
      <div className="flex shrink-0 items-center gap-[var(--spacing-2)] overflow-hidden p-0">
        {arrows.map((src) =>
          src === null ? (
            <span
              key="page"
              className="flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-full)] bg-[var(--material-decor-primary)] p-0 text-center text-[length:var(--footnote-size)] font-medium leading-[var(--footnote-line-height)] text-[var(--text-face-primary)]"
            >
              1
            </span>
          ) : (
            <div
              key={src}
              className="flex size-6 min-h-6 min-w-6 shrink-0 items-center justify-center overflow-hidden rounded-[var(--radius-full)] bg-[var(--material-hide)] p-0"
              data-name="Pagination"
            >
              <div className="relative size-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" className="absolute inset-0 block size-full max-w-none" src={src} />
              </div>
            </div>
          ),
        )}
      </div>
      <PaginerDataVolume />
    </div>
  );
}

function PaginerDataVolume() {
  return (
    <div className="flex shrink-0 items-center justify-center gap-[var(--scale-05)] overflow-hidden p-0">
      {["Total", "8", "Results"].map((part) => (
        <p
          key={part}
          className="shrink-0 whitespace-nowrap text-center text-[length:var(--footnote-size)] font-medium leading-[var(--footnote-line-height)] text-[var(--text-base-secondary)]"
        >
          {part}
        </p>
      ))}
      <div className="flex shrink-0 items-center justify-center rounded-[var(--radius-xs)] bg-[var(--material-hide)] p-[var(--spacing-1)]">
        <div className="relative size-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="absolute inset-0 block size-full max-w-none" src={img.edsArrowDownMiniIos} />
        </div>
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