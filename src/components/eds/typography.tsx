import { cn } from "@/lib/cn";

const styleMap = {
  display: "font: var(--text-display)",
  headline: "font: var(--text-headline)",
  title: "font: var(--text-title)",
  "body-lg": "font: var(--text-body-lg)",
  "body-lg-strong": "font: var(--text-body-lg-strong)",
  "body-md": "font: var(--text-body-md)",
  "body-md-strong": "font: var(--text-body-md-strong)",
  "body-sm": "font: var(--text-body-sm)",
  "body-sm-strong": "font: var(--text-body-sm-strong)",
  footnote: "font: var(--text-footnote)",
  bar: "font: var(--text-bar)",
} as const;

export type TextVariant = keyof typeof styleMap;

export function Text({
  variant = "body-md",
  as: Component = "p",
  className,
  children,
  muted,
}: {
  variant?: TextVariant;
  as?: "p" | "span" | "div" | "h1" | "h2" | "h3" | "label";
  className?: string;
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <Component
      className={cn(
        styleMap[variant],
        "text-[var(--text-primary)]",
        muted && "text-[var(--text-secondary)]",
        className,
      )}
    >
      {children}
    </Component>
  );
}