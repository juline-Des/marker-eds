import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const tagVariants = cva(
  "inline-flex items-center justify-center rounded-[var(--radius-xs)] font-[family-name:var(--eds-font-family)] font-medium whitespace-nowrap",
  {
    variants: {
      style: {
        subtle: "",
        solid: "",
        easy: "border border-dashed",
        "pinstripe-subtle": "border border-dashed bg-[length:4px_4px]",
        "pinstripe-solid": "border border-dashed",
      },
      intent: {
        neutral: "",
        success: "",
        warning: "",
        danger: "",
        ready: "",
        invalid: "",
        brand: "",
      },
      size: {
        lg: "h-7 px-2.5 text-[13px] leading-[18px]",
        md: "h-6 px-2 text-[12px] leading-4",
        sm: "h-5 px-1.5 text-[11px] leading-[14px]",
      },
    },
    compoundVariants: [
      {
        style: "subtle",
        intent: "success",
        className:
          "bg-[var(--status-success-weak)] text-[var(--eds-success)]",
      },
      {
        style: "subtle",
        intent: "danger",
        className: "bg-[var(--status-danger-weak)] text-[var(--eds-danger)]",
      },
      {
        style: "subtle",
        intent: "warning",
        className:
          "bg-[var(--status-warning-weak)] text-[var(--eds-warning)]",
      },
      {
        style: "subtle",
        intent: "neutral",
        className:
          "bg-[var(--box-fill-subtle)] text-[var(--text-secondary)]",
      },
      {
        style: "subtle",
        intent: "brand",
        className:
          "bg-[color-mix(in_srgb,var(--eds-brand)_12%,transparent)] text-[var(--text-brand)]",
      },
      {
        style: "solid",
        intent: "success",
        className: "bg-[var(--eds-success)] text-[var(--eds-same-white)]",
      },
      {
        style: "solid",
        intent: "danger",
        className: "bg-[var(--eds-danger)] text-[var(--eds-same-white)]",
      },
      {
        style: "solid",
        intent: "warning",
        className: "bg-[var(--eds-warning)] text-[var(--eds-same-black)]",
      },
      {
        style: "solid",
        intent: "neutral",
        className: "bg-[var(--eds-base)] text-[var(--eds-face)]",
      },
      {
        style: "solid",
        intent: "brand",
        className: "bg-[var(--eds-brand)] text-[var(--eds-same-white)]",
      },
      {
        style: "easy",
        intent: "neutral",
        className:
          "border-[var(--stroke-outline)] text-[var(--text-secondary)]",
      },
    ],
    defaultVariants: {
      style: "subtle",
      intent: "neutral",
      size: "md",
    },
  },
);

export type TagProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof tagVariants>;

export const Tag = forwardRef<HTMLSpanElement, TagProps>(
  ({ className, style, intent, size, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(tagVariants({ style, intent, size }), className)}
      {...props}
    />
  ),
);
Tag.displayName = "Tag";