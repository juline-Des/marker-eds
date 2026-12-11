"use client";

import { EdsNavIcon } from "@/components/cregis-earn/eds-nav-icon";
import { NAV_ICON_MARKUP } from "@/lib/nav-icon-markup.generated";
import {
  CREGIS_NAV_BAR_BOTTOM_UTILITIES,
  CREGIS_NAV_BAR_MODULES,
  type CregisNavBarModulePreset,
} from "@/lib/cregis-nav-bar-preset";
import { cn } from "@/lib/cn";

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

function ApplicationNavGlyph({ name }: { name: string }) {
  if (name in NAV_ICON_MARKUP) {
    return <EdsNavIcon name={name} size="md" appEntry />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/eds/icons/${encodeURIComponent(name)}.svg`}
      alt=""
      className="size-6 max-h-6 max-w-6"
    />
  );
}

function DocNavModuleLabel({
  label,
  focused,
}: {
  label: string;
  focused?: boolean;
}) {
  const words = label.trim().split(/\s+/);
  const twoLine = words.length === 2;

  return (
    <p
      className={cn(
        "cregis-nav-module-label-text component-doc__navbar-apply-label",
        focused && "cregis-nav-module-label-text--active",
      )}
    >
      {twoLine ? (
        <>
          <span className="block">{words[0]}</span>
          <span className="block">{words[1]}</span>
        </>
      ) : (
        label
      )}
    </p>
  );
}

const CSPN_APP_ENTRY: CregisNavBarModulePreset = {
  label: "CSPN",
  icon: "eds-application-CSPN",
  focusIcon: "eds-application-CSPN",
};

function DocNavModule({
  item,
  showLabel,
  appEntry,
  focused,
  className,
}: {
  item: CregisNavBarModulePreset;
  showLabel: boolean;
  appEntry?: boolean;
  focused?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn("cregis-nav-module-item", className)}
      data-name="NavBar-Module"
    >
      <div className="cregis-nav-module-icon-host">
        <button
          type="button"
          tabIndex={-1}
          className={cn(
            "cregis-nav-module-icon-button motion-none",
            focused && "cregis-nav-module-icon-button--focused",
          )}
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
        <DocNavModuleLabel label={item.label} focused={focused} />
      ) : null}
    </div>
  );
}

function NavBarApplyDocColumn({
  modules,
  wide,
  showModuleLabels,
  cspnEntry,
  cspnShowLabel,
}: {
  modules: readonly CregisNavBarModulePreset[];
  wide: boolean;
  showModuleLabels: boolean;
  cspnEntry?: boolean;
  cspnShowLabel?: boolean;
}) {
  return (
    <nav
      className={cn(
        "cregis-nav-root eds-nav-bar component-doc__navbar-apply-col shrink-0",
        wide && "component-doc__navbar-apply-col--wide",
      )}
      aria-label="Apply_NavBar@Cregis"
      data-name="Apply_NavBar@Cregis"
      tabIndex={0}
    >
      <div className="cregis-nav-corporation">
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

      <div className="cregis-nav-module-region component-doc__navbar-apply-module-region">
        <div className="cregis-nav-module-content">
          {modules.map((item, index) => (
            <DocNavModule
              key={item.label}
              item={item}
              showLabel={showModuleLabels}
              focused={index === 0}
              className={cn(
                index > 0 && "component-doc__navbar-apply-module-extra",
              )}
            />
          ))}
          {cspnEntry ? (
            <div className="component-doc__navbar-apply-module-extra component-doc__navbar-apply-app-entry flex w-full flex-col items-center">
              <div className="cregis-nav-module-region-divider" role="separator" />
              <DocNavModule
                item={CSPN_APP_ENTRY}
                showLabel={Boolean(cspnShowLabel)}
                appEntry
              />
            </div>
          ) : null}
        </div>
      </div>

      <div className="cregis-nav-individuals">
        <div className="cregis-nav-individuals-divider" role="separator" />
        <div className="cregis-nav-bottom-icons">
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
          <span className="cregis-nav-avatar" aria-hidden>
            N
          </span>
        </div>
      </div>
    </nav>
  );
}

export function NavBarApplyDocPreview() {
  return (
    <div className="component-doc__navbar-apply-wrap flex w-full flex-col items-center gap-3">
      <p className="component-doc__navbar-apply-hint m-0 max-w-[640px] text-center">
        文档预览：默认仅显示首个主导航模块；悬停列展开全部模块（含 CSPN 应用入口）。
      </p>
      <div
        className="component-doc__navbar-apply-row"
        data-name="Apply_NavBar@Cregis"
      >
      <NavBarApplyDocColumn
        modules={NAV_MODULES_EN}
        wide
        showModuleLabels
      />
      <NavBarApplyDocColumn
        modules={NAV_MODULES_EN}
        wide
        showModuleLabels
        cspnEntry
      />
      <NavBarApplyDocColumn
        modules={CREGIS_NAV_BAR_MODULES}
        wide
        showModuleLabels
      />
      <NavBarApplyDocColumn
        modules={CREGIS_NAV_BAR_MODULES}
        wide={false}
        showModuleLabels={false}
        cspnEntry
        cspnShowLabel
      />
      </div>
    </div>
  );
}