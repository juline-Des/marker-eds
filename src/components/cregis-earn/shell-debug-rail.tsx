import { edsIconUrl } from "@/lib/crypto-icon-url";

const LAUNCHERS = [
  { label: "Model", icon: "eds-star" },
  { label: "Wnd.", icon: "eds-window-flex" },
  { label: "Dev", icon: "eds-sign-hashtag" },
  { label: "QA", icon: "eds-coffee" },
] as const;

/** Static shell-debug launcher column (work-cregis-desktop default GH Pages chrome). */
export function ShellDebugRail() {
  return (
    <div
      className="pointer-events-none absolute bottom-[var(--spacing-4)] right-[var(--spacing-4)] z-[30] flex flex-col items-center gap-[var(--spacing-2)]"
      aria-hidden
      data-shell-debug-ui
    >
      {LAUNCHERS.map((item) => (
        <div
          key={item.label}
          className="flex size-[var(--graphic-sm)] flex-col items-center justify-center gap-[var(--spacing-05)] rounded-[var(--radius-full)] bg-[var(--box-popup)] shadow-[0_var(--scale-1)_var(--scale-3)_0_var(--shadow-vulvar)]"
        >
          <span className="relative size-[16px] text-[var(--text-base-secondary)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="block size-full" src={edsIconUrl(item.icon)} />
          </span>
          <span className="typography-bar text-[var(--text-base-secondary)]">{item.label}</span>
        </div>
      ))}
    </div>
  );
}