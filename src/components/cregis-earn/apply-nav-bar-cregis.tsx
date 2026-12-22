import { EdsNavIcon } from "@/components/cregis-earn/eds-nav-icon";
import {
  CREGIS_NAV_ACTIVE_APP,
  CREGIS_NAV_ACTIVE_MODULE,
  CREGIS_NAV_BAR_APP_ENTRIES,
  CREGIS_NAV_BAR_BOTTOM_UTILITIES,
  CREGIS_NAV_BAR_MODULES,
  type CregisNavBarModulePreset,
} from "@/lib/cregis-nav-bar-preset";

function navItemMotionClass(focused: boolean, paintOnGlyph = true) {
  const motion = focused ? "motion-none" : "motion-ease is-paint";
  return { button: motion, glyph: paintOnGlyph ? motion : "" };
}

function NavModuleItem({
  item,
  focused,
  activePage,
  appEntry,
}: {
  item: CregisNavBarModulePreset;
  focused: boolean;
  activePage?: boolean;
  appEntry?: boolean;
}) {
  const swap = !appEntry && item.icon !== item.focusIcon;
  const motion = navItemMotionClass(focused, !appEntry);

  return (
    <div className="cregis-nav-module-item" data-name="NavBar-Module">
      <div className="cregis-nav-module-icon-host">
        <button
          type="button"
          className={`cregis-nav-module-icon-button ${motion.button}${focused ? " cregis-nav-module-icon-button--focused" : ""}`}
          aria-label={item.label}
          aria-current={activePage ? "page" : undefined}
        >
          <span
            className={`cregis-nav-module-icon-glyph ${motion.glyph}${swap ? " cregis-nav-module-icon-glyph--swap" : ""}${appEntry ? " cregis-nav-module-icon-glyph--app" : ""}`}
          >
            <span className="cregis-nav-module-icon-default">
              <EdsNavIcon name={item.icon} size="md" appEntry={appEntry} />
            </span>
            {swap ? (
              <span className="cregis-nav-module-icon-focus">
                <EdsNavIcon name={item.focusIcon} size="md" />
              </span>
            ) : null}
          </span>
        </button>
      </div>
      {/* Figma Text 包裹层：flex + justify-center，文案相对图标水平居中 */}
      <div className="cregis-nav-module-label" data-name="Text">
        <p
          className={`cregis-nav-module-label-text${activePage ? " cregis-nav-module-label-text--active" : ""}${appEntry ? " cregis-nav-module-label-text--app" : ""}`}
        >
          {item.label}
        </p>
      </div>
    </div>
  );
}

/**
 * Static `EgCregisNavBar` — Figma `Apply_NavBar@Cregis`, aligned with work-cregis-desktop shell.
 */
export function ApplyNavBarCregis({ height = 800 }: { height?: number }) {
  return (
    <div
      className="cregis-nav-shell pointer-events-auto absolute left-0 top-0 z-10 w-[72px]"
      style={{ height }}
      data-name="Apply_NavBar@Cregis"
    >
      <nav className="cregis-nav-root eds-nav-bar" aria-label="Application navigation">
        <div className="cregis-nav-corporation">
          <div className="cregis-nav-system-buttons eds-nav-bar-system-buttons" aria-hidden>
            <button type="button" tabIndex={-1} className="cregis-nav-traffic-dot cregis-nav-traffic-close">
              <span className="cregis-nav-traffic-glyph motion-ease is-paint">
                <EdsNavIcon name="eds-close-mini" size="sm" />
              </span>
            </button>
            <button type="button" tabIndex={-1} className="cregis-nav-traffic-dot cregis-nav-traffic-minimize">
              <span className="cregis-nav-traffic-glyph motion-ease is-paint">
                <EdsNavIcon name="eds-reduction-mini" size="sm" />
              </span>
            </button>
            <button type="button" tabIndex={-1} className="cregis-nav-traffic-dot cregis-nav-traffic-expand">
              <span className="cregis-nav-traffic-glyph motion-ease is-paint">
                <EdsNavIcon name="eds-add-mini" size="sm" />
              </span>
            </button>
          </div>
          <div className="cregis-nav-corporation-mark" data-name="NavBar-Corporation">
            G
          </div>
        </div>

        <div className="cregis-nav-module-region">
          <div className="cregis-nav-module-content">
            {CREGIS_NAV_BAR_MODULES.map((item) => (
              <NavModuleItem
                key={item.label}
                item={item}
                focused={item.label === CREGIS_NAV_ACTIVE_MODULE}
                activePage={item.label === CREGIS_NAV_ACTIVE_MODULE}
              />
            ))}
            <div className="cregis-nav-module-region-divider" role="separator" />
            {CREGIS_NAV_BAR_APP_ENTRIES.map((item) => (
              <NavModuleItem
                key={item.label}
                item={item}
                focused={item.label === CREGIS_NAV_ACTIVE_APP}
                activePage={item.label === CREGIS_NAV_ACTIVE_APP}
                appEntry
              />
            ))}
          </div>
        </div>

        <div className="cregis-nav-individuals">
          <div className="cregis-nav-individuals-divider" role="separator" />
          <div className="cregis-nav-bottom-icons">
            {CREGIS_NAV_BAR_BOTTOM_UTILITIES.map((utility) => (
              <button
                key={utility.label}
                type="button"
                className="cregis-nav-bottom-icon motion-ease is-paint"
                data-name="NavBar-Bottom iCons"
                aria-label={utility.label}
              >
                <span className="cregis-nav-bottom-icon-glyph motion-ease is-paint">
                  <span className="cregis-nav-bottom-icon-default">
                    <EdsNavIcon name={utility.icon} size="sm" />
                  </span>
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
    </div>
  );
}