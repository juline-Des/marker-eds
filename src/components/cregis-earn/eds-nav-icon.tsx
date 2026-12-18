import type { CSSProperties } from "react";
import { MODULE_MENU_ICON_MARKUP } from "@/lib/module-menu-icon-markup.generated";
import { NAV_ICON_MARKUP } from "@/lib/nav-icon-markup.generated";
import { edsIconUrl } from "@/lib/crypto-icon-url";

const ICON_PX = { sm: 16, md: 20, lg: 24 } as const;

export function EdsNavIcon({
  name,
  size = "md",
  appEntry,
}: {
  name: string;
  size?: keyof typeof ICON_PX;
  /** Application brand assets — no token recoloring. */
  appEntry?: boolean;
}) {
  const record = NAV_ICON_MARKUP[name] ?? MODULE_MENU_ICON_MARKUP[name];
  const px = ICON_PX[size];

  if (!record) {
    return (
      <span
        className={`eds-nav-icon eds-nav-icon--${size}`}
        style={{ "--eds-icon-display-px": px, width: px, height: px } as CSSProperties}
        aria-hidden
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src={edsIconUrl(name)} width={px} height={px} className="block size-full" />
      </span>
    );
  }

  const token = record.colorMode === "token" && !appEntry;

  return (
    <span
      className={`eds-nav-icon eds-nav-icon--${size}${token ? " eds-nav-icon--token" : ""}`}
      style={{ "--eds-icon-display-px": px } as CSSProperties}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: record.markup }}
    />
  );
}