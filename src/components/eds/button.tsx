import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "motion-ease is-paint inline-flex shrink-0 items-center justify-center gap-[var(--scale-1)] rounded-full border font-[family-name:var(--eds-font-family)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--eds-brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--eds-page)] disabled:pointer-events-none",
  {
    variants: {
      tone: {
        brand: "",
        subtle: "",
        danger: "",
        sameWhite: "",
        decor: "",
      },
      variant: {
        solid: "border-transparent",
        outline: "bg-transparent",
        text: "border-transparent bg-transparent",
      },
      size: {
        lg: "h-9 min-h-9 px-4 text-[15px] leading-[22px] font-medium",
        md: "h-7 min-h-7 px-3 text-[13px] leading-[18px] font-medium",
        sm: "h-[21px] min-h-[21px] px-2.5 text-[12px] leading-[16px] font-medium",
        xs: "h-[18px] min-h-[18px] px-2 text-[11px] leading-[14px] font-medium",
      },
    },
    compoundVariants: [
      {
        tone: "brand",
        variant: "solid",
        className:
          "bg-[var(--eds-brand)] text-[var(--eds-same-white)] hover:brightness-95 active:brightness-90 disabled:bg-[var(--box-fill-disabled)] disabled:text-[var(--text-disabled)]",
      },
      {
        tone: "brand",
        variant: "outline",
        className:
          "border-[var(--stroke-lg)] border-[var(--stroke-outline-brand)] text-[var(--text-brand)] hover:bg-[var(--status-success-weak)] active:bg-[color-mix(in_srgb,var(--eds-brand)_18%,transparent)] disabled:border-[var(--stroke-outline-subtle)] disabled:text-[var(--text-disabled)]",
      },
      {
        tone: "brand",
        variant: "text",
        className:
          "text-[var(--text-brand)] hover:bg-[var(--status-success-weak)] active:text-[color-mix(in_srgb,var(--eds-brand)_85%,#000)] disabled:text-[var(--text-disabled)]",
      },
      {
        tone: "subtle",
        variant: "solid",
        className:
          "bg-[var(--box-fill-subtle)] text-[var(--text-primary)] hover:bg-[color-mix(in_srgb,var(--eds-base)_8%,var(--box-fill-subtle))] active:bg-[color-mix(in_srgb,var(--eds-base)_14%,var(--box-fill-subtle))] disabled:bg-[var(--box-fill-disabled)] disabled:text-[var(--text-disabled)]",
      },
      {
        tone: "subtle",
        variant: "outline",
        className:
          "border-[var(--stroke-sm)] border-[var(--stroke-outline)] text-[var(--text-primary)] hover:bg-[var(--event-hover)] active:bg-[var(--event-active)] disabled:text-[var(--text-disabled)]",
      },
      {
        tone: "subtle",
        variant: "text",
        className:
          "text-[var(--text-primary)] hover:bg-[var(--event-hover)] active:text-[var(--text-secondary)] disabled:text-[var(--text-disabled)]",
      },
      {
        tone: "danger",
        variant: "solid",
        className:
          "bg-[var(--eds-danger)] text-[var(--eds-same-white)] hover:brightness-95 active:brightness-90 disabled:bg-[var(--box-fill-disabled)] disabled:text-[var(--text-disabled)]",
      },
      {
        tone: "danger",
        variant: "outline",
        className:
          "border-[var(--stroke-lg)] border-[var(--eds-danger)] text-[var(--text-danger)] hover:bg-[var(--status-danger-weak)] disabled:text-[var(--text-disabled)]",
      },
      {
        tone: "danger",
        variant: "text",
        className:
          "text-[var(--text-danger)] hover:bg-[var(--status-danger-weak)] disabled:text-[var(--text-disabled)]",
      },
      {
        tone: "sameWhite",
        variant: "solid",
        className:
          "bg-[var(--eds-same-white)] text-[var(--eds-same-black)] hover:brightness-[0.97] active:brightness-[0.94] disabled:opacity-50",
      },
      {
        tone: "sameWhite",
        variant: "outline",
        className:
          "border-[var(--stroke-sm)] border-[color-mix(in_srgb,var(--eds-same-white)_32%,transparent)] text-[var(--eds-same-white)] hover:bg-[color-mix(in_srgb,var(--eds-same-white)_8%,transparent)] active:bg-[color-mix(in_srgb,var(--eds-same-white)_16%,transparent)] disabled:opacity-50",
      },
      {
        tone: "decor",
        variant: "solid",
        className:
          "bg-[var(--eds-decor)] text-[var(--eds-same-white)] hover:brightness-110 active:brightness-95 disabled:opacity-50",
      },
    ],
    defaultVariants: {
      tone: "brand",
      variant: "solid",
      size: "md",
    },
  },
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    loading?: boolean;
  };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      tone,
      variant,
      size,
      loading,
      disabled,
      children,
      type = "button",
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;
    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={cn(buttonVariants({ tone, variant, size }), className)}
        {...props}
      >
        {loading ? (
          <>
            <Loader2
              className={cn(
                "animate-spin opacity-90",
                size === "lg" && "size-4",
                size === "md" && "size-3.5",
                (size === "sm" || size === "xs") && "size-3",
              )}
              aria-hidden
            />
            <span className="sr-only">加载中</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };