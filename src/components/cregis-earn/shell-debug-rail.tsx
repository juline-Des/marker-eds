import { edsIconUrl } from "@/lib/crypto-icon-url";
import "@/styles/shell-debug-rail.css";

const LAUNCHERS = [
  { label: "Model", icon: "eds-star" },
  { label: "Wnd.", icon: "eds-window-flex" },
  { label: "Dev", icon: "eds-sign-hashtag" },
  { label: "QA", icon: "eds-coffee" },
] as const;

/** Shell-debug launcher column（work-cregis-desktop GH Pages chrome：白底圆形 + 软阴影 + hover） */
export function ShellDebugRail() {
  return (
    <div
      className="shell-debug-rail"
      aria-label="Shell debug launchers"
      data-shell-debug-ui
    >
      {LAUNCHERS.map((item) => (
        <button
          key={item.label}
          type="button"
          className="shell-debug-rail__btn motion-ease is-paint"
          tabIndex={-1}
        >
          <span className="shell-debug-rail__icon">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="block size-full" src={edsIconUrl(item.icon)} />
          </span>
          <span className="shell-debug-rail__label typography-bar">{item.label}</span>
        </button>
      ))}
    </div>
  );
}
