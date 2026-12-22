import { cn } from "@/lib/cn";
import "@/styles/eds-divider.css";

export type DividerType = "module" | "page" | "navigator";
export type DividerDirection = "horizontal" | "vertical";

export type DividerProps = {
  type?: DividerType;
  direction?: DividerDirection;
  hide?: boolean;
  /** Figma `Dash=Yes`：仅 Page + Horizontal。1px 实、1px 空，0.5px 线宽。 */
  dash?: boolean;
  className?: string;
  style?: { height?: number | string };
};

export function Divider({
  type = "module",
  direction = "horizontal",
  hide = false,
  dash = false,
  className,
  style,
}: DividerProps) {
  const dashed = dash && type === "page" && direction === "horizontal" && !hide;
  return (
    <div
      role="separator"
      className={cn(
        "eds-divider",
        direction === "vertical"
          ? "eds-divider--vertical"
          : "eds-divider--horizontal",
        type === "page"
          ? "eds-divider--type-page"
          : type === "navigator"
            ? "eds-divider--type-navigator"
            : "eds-divider--type-module",
        dashed && "eds-divider--dash",
        hide && "eds-divider--hide",
        className,
      )}
      style={style}
      aria-orientation={direction === "vertical" ? "vertical" : "horizontal"}
      aria-hidden={hide || undefined}
    />
  );
}