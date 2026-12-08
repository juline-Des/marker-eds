import type { CSSProperties } from "react";
import { NAV_ICON_MARKUP } from "@/lib/nav-icon-markup.generated";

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
  const record = NAV_ICON_MARKUP[name];
  if (!record) return null;

  const px = ICON_PX[size];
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