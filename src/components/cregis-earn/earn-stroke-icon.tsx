"use client";

import { useId } from "react";

/**
 * 详情弹窗描边图标。viewBox 32，屏幕线宽与左侧菜单 EdsNavIcon 同一公式：
 * SVG stroke-width = stroke-lg × 32 / 显示尺寸，落到屏幕仍是 1.4。
 */
const STROKE_ICON_PATHS: Record<string, { d: string; clip?: boolean }> = {
  "eds-list-bullet": {
    d: "M11 7H29M11 16H29M11 25H29M4 8C4.55228 8 5 7.55228 5 7C5 6.44772 4.55228 6 4 6C3.44772 6 3 6.44772 3 7C3 7.55228 3.44772 8 4 8ZM4 17C4.55228 17 5 16.5523 5 16C5 15.4477 4.55228 15 4 15C3.44772 15 3 15.4477 3 16C3 16.5523 3.44772 17 4 17ZM4 26C4.55228 26 5 25.5522 5 25C5 24.4478 4.55228 24 4 24C3.44772 24 3 24.4478 3 25C3 25.5522 3.44772 26 4 26Z",
  },
  "eds-sign-hashtag": {
    d: "M3 10.5H29M3 21.5H29M24.5 3L19.5 29M13.5 3L8.5 29",
    clip: true,
  },
  "eds-calendar-end": {
    d: "M11.5849 2.5V7.5784M20.402 2.5V7.5784M21.5 13.75L14.5 22.25L11.5 18M3 9.18737V25.8126C3 27.5736 4.42637 29 6.18737 29H25.8126C27.5736 29 29 27.5736 29 25.8126V9.18737C29 7.42637 27.5736 6 25.8126 6H6.18737C4.42637 6 3 7.42824 3 9.18737Z",
  },
  "eds-text-note": {
    d: "M16 10V22M13.25 22H18.75M10 12.7273V11.0909C10 10.8016 10.1149 10.5241 10.3195 10.3195C10.5241 10.1149 10.8016 10 11.0909 10H20.9091C21.1984 10 21.4759 10.1149 21.6805 10.3195C21.885 10.5241 22 10.8016 22 11.0909V12.7273M25.5 3L6.5 3C5.39544 3 4.5 3.89543 4.5 5V27C4.5 28.1046 5.39544 29 6.5 29H25.5C26.6046 29 27.5 28.1046 27.5 27V5C27.5 3.89543 26.6046 3 25.5 3Z",
    clip: true,
  },
  "eds-coin-trading": {
    d: "M20.86 10.4102C20.1092 6.19789 16.4281 3 12 3C7.02944 3 3 7.02944 3 12C3 16.4445 6.22167 20.1366 10.4571 20.8683M29 20C29 24.9706 24.9706 29 20 29C15.0294 29 11 24.9706 11 20C11 15.0294 15.0294 11 20 11C24.9706 11 29 15.0294 29 20Z",
    clip: true,
  },
  "eds-share": {
    d: "M11 12.5C10.0175 12.5 9.49123 12.5 7.52632 12.5C6.13108 12.5 5 13.5848 5 14.9231V27.0769C5 28.4152 6.13108 29.5 7.52632 29.5H24.4737C25.869 29.5 27 28.4152 27 27.0769V14.9231C27 13.5848 25.869 12.5 24.4737 12.5C22.4598 12.5 21.9334 12.5 21 12.5M21.25 7L16 1.5L10.75 7M16 3V19.25",
  },
};

export function EarnStrokeIcon({
  name,
  size,
  className,
}: {
  name: string;
  size: number;
  className?: string;
}) {
  const clipId = `earn-stroke-${useId().replace(/:/g, "")}`;
  const icon = STROKE_ICON_PATHS[name] ?? STROKE_ICON_PATHS["eds-list-bullet"];
  const path = (
    <path
      d={icon.d}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden
      data-name={name}
      style={{ ["--earn-icon-display-px" as string]: String(size) }}
    >
      {icon.clip ? (
        <>
          <g clipPath={`url(#${clipId})`}>{path}</g>
          <defs>
            <clipPath id={clipId}>
              <rect width="32" height="32" fill="white" />
            </clipPath>
          </defs>
        </>
      ) : (
        path
      )}
    </svg>
  );
}
