"use client";

import { EdsNavIcon } from "@/components/cregis-earn/eds-nav-icon";
import { NAV_ICON_MARKUP } from "@/lib/nav-icon-markup.generated";
import {
  CREGIS_NAV_BAR_BOTTOM_UTILITIES,
  CREGIS_NAV_BAR_MODULES,
  type CregisNavBarModulePreset,
} from "@/lib/cregis-nav-bar-preset";
import { cn } from "@/lib/cn";

/** Figma `56:3559` Apply_NavBar@Cregis — Language × Split variants (72px). */
const FIGMA_APPLY_COLUMNS = [
  { language: "ENG" as const, split: false, nodeId: "56:3623" },
  { language: "ENG" as const, split: true, nodeId: "56:3601" },
  { language: "CHS" as const, split: false, nodeId: "56:3582" },
  { language: "CHS" as const, split: true, nodeId: "56:3560" },
];

const NAV_MODULES_EN: readonly CregisNavBarModulePreset[] = [
  { label: "Wallet", icon: "eds-wallet", focusIcon: "eds-wallet-fill" },
  { label: "Tasks", icon: "eds-circulation", focusIcon: "eds-circulation-fill" },
  { label: "WaaS", icon: "eds-floder-favorite", focusIcon: "eds-floder-favorite-fill" },
  {
    label: "Payment Engine",
    icon: "eds-global-payments",
    focusIcon: "eds-global-payments -fill",
  },
  { label: "Report", icon: "eds-bill", focusIcon: "eds-bill-fill" },
  {
    label: "Risk Control",
    icon: "eds-database-safety",
    focusIcon: "eds-database-safety-fill",
  },
  {
    label: "Manage",
    icon: "eds-categorization",
    focusIcon: "eds-categorization-fill",
  },
  {
    label: "Marketplace",
    icon: "eds-app-ecology",
    focusIcon: "eds-app-ecology-fill",
  },
];

const CSPN_APP_ENTRY: CregisNavBarModulePreset = {
  label: "CSPN",
  icon: "eds-application-21",
  focusIcon: "eds-application-21",
};

function ApplicationNavGlyph({ name }: { name: string }) {
  if (name in NAV_ICON_MARKUP) {
    return <EdsNavIcon name={name} size="md" appEntry />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/eds/icons/${encodeURIComponent(name)}.svg`}
      alt=""
      className="size-5 max-h-5 max-w-5"
    />
  );
}

function DocNavModule({
  item,
  showLabel,
  appEntry,
}: {
  item: CregisNavBarModulePreset;
  showLabel: boolean;
  appEntry?: boolean;
}) {
  return (
    <div
      className="component-doc__navbar-apply-module cregis-nav-module-item"
      data-name="NavBar-Module"
    >
      <div className="cregis-nav-module-icon-host">
        <button
          type="button"
          tabIndex={-1}
          className="cregis-nav-module-icon-button motion-none"
          aria-label={item.label}
        >
          <span
            className={cn(
              "cregis-nav-module-icon-glyph motion-none",
              appEntry && "cregis-nav-module-icon-glyph--app",
            )}
          >
            <span className="cregis-nav-module-icon-default">
              {appEntry ? (
                <ApplicationNavGlyph name={item.icon} />
              ) : (
                <EdsNavIcon name={item.icon} size="md" />
              )}
            </span>
          </span>
        </button>
      </div>
      {showLabel ? (
        <p className="cregis-nav-module-label-text component-doc__navbar-apply-label">
          {item.label}
        </p>
      ) : null}
    </div>
  );
}

function NavBarApplyDocColumn({
  language,
  split,
  nodeId,
}: {
  language: "ENG" | "CHS";
  split: boolean;
  nodeId: string;
}) {
  const modules =
    language === "ENG" ? NAV_MODULES_EN : CREGIS_NAV_BAR_MODULES;
  const variant = `Language=${language}, Split=${split ? "Yes" : "No"}`;

  return (
    <nav
      className="cregis-nav-root eds-nav-bar component-doc__navbar-apply-col"
      aria-label="Apply_NavBar@Cregis"
      data-name="Apply_NavBar@Cregis"
      data-figma-variant={variant}
      data-node-id={nodeId}
    >
      <div className="cregis-nav-corporation component-doc__navbar-apply-corporation">
        <div
          className="cregis-nav-system-buttons eds-nav-bar-system-buttons"
          aria-hidden
        >
          <span className="cregis-nav-traffic-dot cregis-nav-traffic-close" />
          <span className="cregis-nav-traffic-dot cregis-nav-traffic-minimize" />
          <span className="cregis-nav-traffic-dot cregis-nav-traffic-expand" />
        </div>
        <div className="cregis-nav-corporation-mark" data-name="NavBar-Corporation">
          G
        </div>
      </div>

      <div
        className="cregis-nav-module-region component-doc__navbar-apply-module-region"
        data-name="Module Combo"
      >
        <div className="cregis-nav-module-content component-doc__navbar-apply-module-combo">
          {modules.map((item) => (
            <DocNavModule key={item.label} item={item} showLabel />
          ))}
          {split ? (
            <>
              <div
                className="component-doc__navbar-apply-split-divider cregis-nav-module-region-divider"
                role="separator"
                data-name="Divider"
              />
              <DocNavModule item={CSPN_APP_ENTRY} showLabel appEntry />
            </>
          ) : null}
        </div>
      </div>

      <div
        className="cregis-nav-individuals component-doc__navbar-apply-individuals"
        data-name="Individuals"
      >
        {split ? (
          <div
            className="cregis-nav-individuals-divider"
            role="separator"
            data-name="Divider"
          />
        ) : null}
        <div className="cregis-nav-bottom-icons" data-name="Bottom iCon">
          {CREGIS_NAV_BAR_BOTTOM_UTILITIES.map((utility) => (
            <button
              key={utility.label}
              type="button"
              tabIndex={-1}
              className="cregis-nav-bottom-icon motion-none"
              data-name="NavBar-Bottom iCons"
              aria-label={utility.label}
            >
              <span className="cregis-nav-bottom-icon-glyph motion-none">
                <EdsNavIcon name={utility.icon} size="sm" />
              </span>
            </button>
          ))}
        </div>
        <div className="cregis-nav-avatar-host" data-name="NavBar-Avatar">
          <span
            className="cregis-nav-avatar component-doc__navbar-apply-avatar"
            data-name="web3-avatar-1"
            aria-hidden
          >
            N
          </span>
        </div>
      </div>
    </nav>
  );
}

export function NavBarApplyDocPreview() {
  return (
    <div
      className="component-doc__navbar-apply-row"
      data-name="Apply_NavBar@Cregis"
      data-figma-parent="56:3559"
    >
      {FIGMA_APPLY_COLUMNS.map((col) => (
        <NavBarApplyDocColumn
          key={col.nodeId}
          language={col.language}
          split={col.split}
          nodeId={col.nodeId}
        />
      ))}
    </div>
  );
}