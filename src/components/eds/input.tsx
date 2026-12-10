import { cva, type VariantProps } from "class-variance-authority";
import { Search, X } from "lucide-react";
import {
  forwardRef,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { Button } from "@/components/eds/button";
import { cn } from "@/lib/cn";

const fieldShell = cva(
  "motion-ease is-paint flex w-full items-center gap-2 rounded-[var(--radius-sm)] border bg-[var(--box-fill-input)] font-[family-name:var(--eds-font-family)] text-[var(--text-primary)]",
  {
    variants: {
      size: {
        lg: "min-h-11 px-3 text-[17px] leading-6",
        md: "min-h-9 px-3 text-[15px] leading-[22px]",
        sm: "min-h-[30px] px-2.5 text-[13px] leading-[18px]",
        xs: "min-h-[26px] px-2 text-[13px] leading-[18px]",
      },
      state: {
        default: "border-transparent",
        active:
          "border-[length:var(--stroke-lg)] border-[var(--stroke-outline-brand)]",
        done: "border-transparent",
        disabled: "border-transparent opacity-60",
      },
    },
    defaultVariants: { size: "md", state: "default" },
  },
);

export type InputKind = "standard" | "amount";

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> &
  VariantProps<typeof fieldShell> & {
    inputKind?: InputKind;
    amountPlaceholder?: string;
    unit?: string;
    clearable?: boolean;
    onClear?: () => void;
    showMax?: boolean;
    maxLabel?: string;
    onMax?: () => void;
    leadingIcon?: React.ReactNode;
    widthMode?: "fixed" | "full" | "adaptive";
  };

function maxButtonSize(
  size: InputProps["size"],
): "md" | "sm" | "xs" {
  switch (size) {
    case "lg":
      return "md";
    case "md":
      return "sm";
    default:
      return "xs";
  }
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      size,
      state,
      inputKind = "standard",
      amountPlaceholder = "0",
      unit,
      clearable,
      onClear,
      showMax,
      maxLabel = "Max",
      onMax,
      leadingIcon,
      disabled,
      placeholder,
      value,
      defaultValue,
      widthMode,
      readOnly,
      ...props
    },
    ref,
  ) => {
    const resolvedState = disabled ? "disabled" : state;
    const isAmount = inputKind === "amount";
    const resolvedPlaceholder =
      placeholder ??
      (isAmount && unit
        ? `${amountPlaceholder} ${unit}`
        : isAmount
          ? amountPlaceholder
          : "请输入");

    const hasValue =
      (value !== undefined && String(value).length > 0) ||
      (defaultValue !== undefined && String(defaultValue).length > 0);

    const showClear = Boolean(clearable && !disabled && hasValue && !readOnly);

    return (
      <div
        className={cn(
          fieldShell({ size, state: resolvedState }),
          widthMode === "full" && "w-full",
          widthMode === "adaptive" && "w-full max-w-full",
          className,
        )}
      >
        {leadingIcon ??
          (props.type === "search" ? (
            <Search className="size-4 shrink-0 text-[var(--text-tertiary)]" />
          ) : null)}
        <input
          ref={ref}
          disabled={disabled}
          readOnly={readOnly}
          value={value}
          defaultValue={defaultValue}
          placeholder={resolvedPlaceholder}
          inputMode={isAmount ? "decimal" : props.inputMode}
          className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[var(--text-tertiary)] disabled:cursor-not-allowed"
          {...props}
        />
        {isAmount && unit && hasValue ? (
          <span className="shrink-0 text-[var(--text-secondary)]">{unit}</span>
        ) : null}
        {!isAmount && unit ? (
          <span className="shrink-0 text-[var(--text-secondary)]">{unit}</span>
        ) : null}
        {showClear ? (
          <button
            type="button"
            onClick={onClear}
            className="rounded-full p-0.5 text-[var(--text-tertiary)] hover:bg-[var(--event-hover)] hover:text-[var(--text-secondary)]"
            aria-label="清除"
          >
            <X className="size-3.5" />
          </button>
        ) : null}
        {showMax && !disabled ? (
          <Button
            type="button"
            tone="subtle"
            variant="solid"
            size={maxButtonSize(size)}
            onClick={onMax}
            className="shrink-0"
          >
            {maxLabel}
          </Button>
        ) : null}
      </div>
    );
  },
);
Input.displayName = "Input";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> &
  VariantProps<typeof fieldShell>;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, size, state, disabled, ...props }, ref) => {
    const resolvedState = disabled ? "disabled" : state;
    return (
      <textarea
        ref={ref}
        disabled={disabled}
        className={cn(
          fieldShell({ size, state: resolvedState }),
          "min-h-[88px] resize-y py-2.5",
          className,
        )}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";