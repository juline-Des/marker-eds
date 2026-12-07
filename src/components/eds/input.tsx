import { cva, type VariantProps } from "class-variance-authority";
import { Search, X } from "lucide-react";
import {
  forwardRef,
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/cn";

const fieldShell = cva(
  "flex w-full items-center gap-2 rounded-[var(--radius-sm)] border bg-[var(--box-fill-input)] font-[family-name:var(--eds-font-family)] text-[var(--text-primary)] transition-[border-color,box-shadow,background] duration-150",
  {
    variants: {
      size: {
        lg: "min-h-11 px-3 text-[17px] leading-6",
        md: "min-h-9 px-3 text-[15px] leading-[22px]",
        sm: "min-h-[30px] px-2.5 text-[13px] leading-[18px]",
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

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> &
  VariantProps<typeof fieldShell> & {
    clearable?: boolean;
    onClear?: () => void;
    leadingIcon?: React.ReactNode;
  };

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      size,
      state,
      clearable,
      onClear,
      leadingIcon,
      disabled,
      ...props
    },
    ref,
  ) => {
    const resolvedState = disabled ? "disabled" : state;
    return (
      <div
        className={cn(fieldShell({ size, state: resolvedState }), className)}
      >
        {leadingIcon ?? (props.type === "search" ? <Search className="size-4 shrink-0 text-[var(--text-tertiary)]" /> : null)}
        <input
          ref={ref}
          disabled={disabled}
          className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[var(--text-tertiary)] disabled:cursor-not-allowed"
          {...props}
        />
        {clearable && !disabled ? (
          <button
            type="button"
            onClick={onClear}
            className="rounded-full p-0.5 text-[var(--text-tertiary)] hover:bg-[var(--event-hover)] hover:text-[var(--text-secondary)]"
            aria-label="清除"
          >
            <X className="size-3.5" />
          </button>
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
