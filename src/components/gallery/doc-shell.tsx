import { cn } from "@/lib/cn";
import type { ShowcaseAnchorItem } from "@/components/showcase/showcase-page-anchors";

export const galleryAnchorItems: ShowcaseAnchorItem[] = [
  { id: "overview", label: "概览" },
  { id: "tokens-color", label: "颜色 · AA" },
  { id: "tokens-type", label: "文字 · AB" },
  { id: "tokens-space", label: "间距 · AC" },
  { id: "button", label: "按钮 · BB" },
  { id: "input", label: "输入框 · BA" },
  { id: "tag", label: "标签 · BE" },
  { id: "toggle", label: "切换 · BF" },
];

export function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 tokens-showcase__section">
      <header className="mb-6">
        <h2 className="tokens-showcase__section-title">{title}</h2>
        {description ? (
          <p className="mt-2 max-w-2xl text-[15px] leading-[22px] text-[var(--text-secondary)]">
            {description}
          </p>
        ) : null}
      </header>
      {children}
    </section>
  );
}

export function DemoCard({
  title,
  children,
  className,
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[var(--radius-md)] border border-[var(--stroke-outline)] bg-[var(--eds-popup)] eds-shadow-light",
        className,
      )}
    >
      {title ? (
        <div className="border-b border-[var(--stroke-outline)] px-4 py-2.5 text-[12px] font-medium text-[var(--text-tertiary)]">
          {title}
        </div>
      ) : null}
      <div className="p-4 md:p-6">{children}</div>
    </div>
  );
}