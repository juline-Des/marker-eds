"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type Ref,
} from "react";
import { DevInspectOverlay } from "@/components/cregis-earn/dev-inspect-overlay";
import { DevInspectPanel } from "@/components/cregis-earn/dev-inspect-panel";
import { edsIconUrl } from "@/lib/crypto-icon-url";
import type { ElementInspectInfo } from "@/lib/dev-inspect/types";
import "@/styles/shell-debug-rail.css";

type PopoverId = "model" | "wnd" | "qa";
type LocaleCode = "zh-CN" | "zh-TW" | "en";
type ThemeMode = "light" | "dark";
type WindowPreset = "default" | "minimum" | "windows";
type QaTab = "business" | "common";

const LOCALE_CYCLE: LocaleCode[] = ["zh-CN", "zh-TW", "en"];
const LOCALE_LABELS: Record<LocaleCode, string> = {
  "zh-CN": "汉语简体",
  "zh-TW": "汉语繁体",
  en: "English",
};

const WINDOW_PRESETS = {
  default: { width: 1280, height: 800 },
  minimum: { width: 960, height: 720 },
} as const;

const WINDOW_OPTIONS: { value: WindowPreset; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "minimum", label: "Minimum" },
  { value: "windows", label: "Windows" },
];

const COMMON_QA = [
  {
    id: "qa-empty-page",
    label: "空页面",
    description:
      "列表切至无数据空态（ToolBar + Paginer 保留）；WaaS 模块切至「暂无项目」空态。",
  },
  {
    id: "qa-initing",
    label: "初始化",
    description: "列表首次加载、尚无数据（DataList initing）。超时时间 60s。",
  },
  {
    id: "qa-loading",
    label: "加载中",
    description: "已有数据时重新拉取（DataList loading）。超时时间 60s。",
  },
] as const;

function LauncherIcon({ name }: { name: string }) {
  return (
    <span className="shell-debug-rail__icon" aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" className="block size-full" src={edsIconUrl(name)} />
    </span>
  );
}

function LauncherButton({
  label,
  icon,
  open,
  devActive,
  ariaLabel,
  ariaExpanded,
  ariaPressed,
  onClick,
  buttonRef,
}: {
  label: string;
  icon: string;
  open?: boolean;
  devActive?: boolean;
  ariaLabel: string;
  ariaExpanded?: boolean;
  ariaPressed?: boolean;
  onClick?: () => void;
  buttonRef?: Ref<HTMLButtonElement>;
}) {
  return (
    <button
      ref={buttonRef}
      type="button"
      className={`shell-debug-rail__btn motion-ease is-paint${open ? " is-open" : ""}${devActive ? " is-dev-active" : ""}`}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-pressed={ariaPressed}
      onClick={onClick}
    >
      <LauncherIcon name={icon} />
      <span className="shell-debug-rail__label typography-bar">{label}</span>
    </button>
  );
}

function HintTooltip({
  open,
  children,
}: {
  open: boolean;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="shell-debug-rail__hint" role="tooltip">
      <div className="shell-debug-rail__hint-panel">
        <ul className="shell-debug-rail__hint-list">{children}</ul>
      </div>
      <span className="shell-debug-rail__hint-arrow" aria-hidden />
    </div>
  );
}

function AnchoredPopover({
  open,
  title,
  onClose,
  children,
  qa,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  qa?: boolean;
}) {
  if (!open) return null;
  return (
    <div
      className={`shell-debug-rail__popover${qa ? " shell-debug-rail__popover--qa" : ""}`}
      role="dialog"
      aria-label={title}
    >
      <div className="shell-debug-rail__popover-panel">
        <div className="shell-debug-rail__popover-head">
          <p className="shell-debug-rail__popover-title">{title}</p>
          <button
            type="button"
            className="shell-debug-rail__popover-close"
            aria-label="Close"
            onClick={onClose}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" src={edsIconUrl("eds-close-mini")} width={12} height={12} />
          </button>
        </div>
        <div className="shell-debug-rail__popover-body">{children}</div>
      </div>
      <span className="shell-debug-rail__popover-arrow" aria-hidden />
    </div>
  );
}

function applyPreviewSize(width: number, height: number) {
  const preview = document.querySelector<HTMLElement>(".cregis-app-preview");
  if (!preview) return;
  const w = `${width}px`;
  const h = `${height}px`;
  document.documentElement.style.setProperty("--app-preview-width", w);
  document.documentElement.style.setProperty("--app-preview-height", h);
  preview.style.width = w;
  preview.style.height = h;
  preview.style.maxWidth = w;
  preview.style.maxHeight = h;
}

function setDocumentTheme(mode: ThemeMode) {
  document.documentElement.setAttribute("data-mode", mode);
  document.querySelectorAll("[data-theme='cregis']").forEach((node) => {
    node.setAttribute("data-mode", mode);
  });
}

/**
 * work-cregis-desktop GH Pages chrome：
 * Clean 悬停提示；Model / Wnd. / QA 点击浮层；Dev 悬停提示 + 切换态。
 */
export function ShellDebugRail() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [openPopover, setOpenPopover] = useState<PopoverId | null>(null);
  const [cleanHint, setCleanHint] = useState(false);
  const [devHint, setDevHint] = useState(false);
  const [devActive, setDevActive] = useState(false);
  const [locale, setLocale] = useState<LocaleCode>("zh-CN");
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [windowMode, setWindowMode] = useState<WindowPreset>("default");
  const [windowsChrome, setWindowsChrome] = useState(false);
  const [qaTab, setQaTab] = useState<QaTab>("business");
  const [lastQaId, setLastQaId] = useState<string | null>(null);
  const [inspectInfo, setInspectInfo] = useState<ElementInspectInfo | null>(null);
  const [inspectPanelOpen, setInspectPanelOpen] = useState(false);

  const onInspectPinnedChange = useCallback((info: ElementInspectInfo | null) => {
    setInspectInfo(info);
    setInspectPanelOpen(Boolean(info));
  }, []);

  const closePopover = useCallback(() => setOpenPopover(null), []);

  const togglePopover = useCallback((id: PopoverId) => {
    setOpenPopover((prev) => (prev === id ? null : id));
    setCleanHint(false);
    setDevHint(false);
  }, []);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      const root = rootRef.current;
      if (!root || !(event.target instanceof Node)) return;
      if (!root.contains(event.target)) {
        setOpenPopover(null);
        setCleanHint(false);
        setDevHint(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpenPopover(null);
      setCleanHint(false);
      setDevHint(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const cycleLocale = () => {
    const i = LOCALE_CYCLE.indexOf(locale);
    setLocale(LOCALE_CYCLE[(i + 1) % LOCALE_CYCLE.length] ?? "zh-CN");
  };

  const toggleTheme = () => {
    const next: ThemeMode = theme === "light" ? "dark" : "light";
    setTheme(next);
    setDocumentTheme(next);
  };

  const selectWindow = (mode: WindowPreset) => {
    if (mode === "windows") {
      setWindowsChrome(true);
      setWindowMode("windows");
      document
        .querySelector(".cregis-app-preview")
        ?.setAttribute("data-shell-debug-windows-chrome", "true");
      return;
    }
    setWindowsChrome(false);
    document
      .querySelector(".cregis-app-preview")
      ?.removeAttribute("data-shell-debug-windows-chrome");
    setWindowMode(mode);
    const preset = WINDOW_PRESETS[mode];
    applyPreviewSize(preset.width, preset.height);
  };

  const isWindowActive = (mode: WindowPreset) => {
    if (mode === "windows") return windowsChrome;
    return windowMode === mode && !windowsChrome;
  };

  const onCleanClick = () => {
    window.location.reload();
  };

  return (
    <div
      ref={rootRef}
      className="shell-debug-rail"
      aria-label="Shell debug launchers"
      data-shell-debug-ui
    >
      {/* Clean */}
      <div
        className="shell-debug-rail__item"
        onPointerEnter={() => {
          if (!openPopover) setCleanHint(true);
        }}
        onPointerLeave={() => setCleanHint(false)}
      >
        <HintTooltip open={cleanHint && !openPopover}>
          <li>你生产的数据将持续 6 小时</li>
          <li>清理后将删除你生产的全部数据</li>
        </HintTooltip>
        <LauncherButton
          label="Clean"
          icon="eds-clear"
          ariaLabel="Clear user-created data"
          onClick={onCleanClick}
        />
      </div>

      {/* Model */}
      <div className="shell-debug-rail__item">
        <AnchoredPopover
          open={openPopover === "model"}
          title="Model"
          onClose={closePopover}
        >
          <button type="button" className="shell-debug-rail__row" onClick={cycleLocale}>
            <span>Language</span>
            <span className="shell-debug-rail__row-value">{LOCALE_LABELS[locale]}</span>
          </button>
          <button type="button" className="shell-debug-rail__row" onClick={toggleTheme}>
            <span>Theme</span>
            <span className="shell-debug-rail__row-value">
              {theme === "dark" ? "Dark" : "Light"}
            </span>
          </button>
        </AnchoredPopover>
        <LauncherButton
          label="Model"
          icon="eds-star"
          open={openPopover === "model"}
          ariaLabel="Open model preferences"
          ariaExpanded={openPopover === "model"}
          onClick={() => togglePopover("model")}
        />
      </div>

      {/* Wnd. */}
      <div className="shell-debug-rail__item">
        <AnchoredPopover
          open={openPopover === "wnd"}
          title="Window"
          onClose={closePopover}
        >
          {WINDOW_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              className="shell-debug-rail__row"
              onClick={() => selectWindow(option.value)}
            >
              <span>{option.label}</span>
              {isWindowActive(option.value) ? (
                <span className="shell-debug-rail__row-value">Active</span>
              ) : null}
            </button>
          ))}
        </AnchoredPopover>
        <LauncherButton
          label="Wnd."
          icon="eds-window-flex"
          open={openPopover === "wnd"}
          ariaLabel="Open window preferences"
          ariaExpanded={openPopover === "wnd"}
          onClick={() => togglePopover("wnd")}
        />
      </div>

      {/* Dev */}
      <div
        className="shell-debug-rail__item"
        onPointerEnter={() => {
          if (!openPopover && !devActive) setDevHint(true);
        }}
        onPointerLeave={() => setDevHint(false)}
      >
        {devActive && inspectPanelOpen && inspectInfo ? (
          <div
            className="shell-debug-rail__popover shell-debug-rail__popover--dev"
            role="dialog"
            aria-label={inspectInfo.label}
            data-dev-inspect-panel
            data-shell-debug-ui
          >
            <div className="shell-debug-rail__popover-panel">
              <div className="shell-debug-rail__popover-head">
                <p className="shell-debug-rail__popover-title">{inspectInfo.label}</p>
                <button
                  type="button"
                  className="shell-debug-rail__popover-close"
                  aria-label="Close"
                  onClick={() => setInspectPanelOpen(false)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" src={edsIconUrl("eds-close-mini")} width={12} height={12} />
                </button>
              </div>
              <div className="shell-debug-rail__popover-body">
                <DevInspectPanel info={inspectInfo} />
              </div>
            </div>
            <span className="shell-debug-rail__popover-arrow" aria-hidden />
          </div>
        ) : null}
        <HintTooltip open={devHint && !openPopover && !devActive}>
          <li>点击元素查看 Dev 信息</li>
          <li>再次点击退出 Dev 模式</li>
        </HintTooltip>
        <LauncherButton
          label="Dev"
          icon="eds-sign-hashtag"
          devActive={devActive}
          ariaLabel="Toggle developer inspect tools"
          ariaPressed={devActive}
          onClick={() => {
            setDevActive((v) => {
              if (v) {
                setInspectInfo(null);
                setInspectPanelOpen(false);
              }
              return !v;
            });
            setDevHint(false);
            setOpenPopover(null);
          }}
        />
      </div>

      {/* QA */}
      <div className="shell-debug-rail__item">
        <AnchoredPopover
          open={openPopover === "qa"}
          title="理财账户 QA"
          onClose={closePopover}
          qa
        >
          <div className="shell-debug-rail__qa-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={qaTab === "business"}
              className={`shell-debug-rail__qa-tab${qaTab === "business" ? " is-active" : ""}`}
              onClick={() => setQaTab("business")}
            >
              业务态
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={qaTab === "common"}
              className={`shell-debug-rail__qa-tab${qaTab === "common" ? " is-active" : ""}`}
              onClick={() => setQaTab("common")}
            >
              通用态
            </button>
          </div>

          {qaTab === "business" ? (
            <div className="shell-debug-rail__qa-empty">
              <LauncherIcon name="eds-coffee" />
              <p>当前业务无测试</p>
            </div>
          ) : (
            <ul className="shell-debug-rail__qa-list">
              {COMMON_QA.map((item) => (
                <li key={item.id} className="shell-debug-rail__qa-item">
                  <div>
                    <p className="shell-debug-rail__qa-item-title">
                      <span className="shell-debug-rail__qa-item-dot" aria-hidden />
                      {item.label}
                    </p>
                    <p className="shell-debug-rail__qa-item-desc">{item.description}</p>
                  </div>
                  <button
                    type="button"
                    className="shell-debug-rail__qa-run"
                    onClick={() => setLastQaId(item.id)}
                  >
                    执行
                  </button>
                </li>
              ))}
            </ul>
          )}

          {lastQaId ? (
            <p className="shell-debug-rail__qa-meta">上次执行：{lastQaId}</p>
          ) : null}
        </AnchoredPopover>
        <LauncherButton
          label="QA"
          icon="eds-coffee"
          open={openPopover === "qa"}
          ariaLabel="Open QA test tools"
          ariaExpanded={openPopover === "qa"}
          onClick={() => togglePopover("qa")}
        />
      </div>

      <DevInspectOverlay
        active={devActive}
        pinnedInfo={inspectInfo}
        onPinnedChange={onInspectPinnedChange}
      />
    </div>
  );
}
