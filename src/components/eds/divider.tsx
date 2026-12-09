import { cn } from "@/lib/cn";
import "@/styles/eds-divider.css";

export type DividerType = "module" | "page" | "navigator";
export type DividerDirection = "horizontal" | "vertical";

export type DividerProps = {
  type?: DividerType;
  direction?: DividerDirection;
  hide?: boolean;
  className?: string;
};

export function Divider({
  type = "module",
  direction = "horizontal",
  hide = false,
  className,
}: DividerProps) {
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
        hide && "eds-divider--hide",
        className,
      )}
      aria-orientation={direction === "vertical" ? "vertical" : "horizontal"}
      aria-hidden={hide || undefined}
    />
  );
}