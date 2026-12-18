import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type EgContainerPageBg = "none" | "right" | "center";

export type EgContainerProps = {
  /**
   * Figma `Container` `66:25740` — 装饰性 Page BG 条位置。
   * Layout 宿主里 Page BG 由独立 `Container-Page BG.` 承担时保持 `none`。
   * Figma：居中无圆角；右侧有圆角（`--radius-md`）。
   */
  pageBg?: EgContainerPageBg;
  children?: ReactNode;
} & Omit<HTMLAttributes<HTMLDivElement>, "children">;

/**
 * DA · `Container` / `EgContainer` — Figma `66:25740`.
 *
 * 规则真源（组件描述）：开发时不透明度须为 80% 才与设计对齐 → 使用
 * `--box-container`（`color-mix(... 80%)`），禁止自创实色或其它透明度。
 */
export function EgContainer({
  pageBg = "none",
  className,
  children,
  ...rest
}: EgContainerProps) {
  return (
    <div
      {...rest}
      className={cn(
        "relative h-[800px] w-[1280px] overflow-hidden rounded-[var(--radius-lg)] bg-[var(--box-container)] backdrop-blur-[calc(var(--blur-shallow)/2)]",
        className,
      )}
      data-name="Container"
      data-figma-ref="66:25740"
      data-page-bg={pageBg}
    >
      {pageBg !== "none" ? (
        <div
          className={cn(
            "pointer-events-none absolute inset-y-0 w-[38%] bg-gradient-to-l from-[var(--material-brand-weaken)] to-transparent opacity-90",
            pageBg === "center"
              ? "left-1/2 -translate-x-1/2"
              : "right-0 rounded-br-[var(--radius-md)] rounded-tr-[var(--radius-md)]",
          )}
          data-name="Container-Page BG."
          aria-hidden
        />
      ) : null}
      {children}
    </div>
  );
}
