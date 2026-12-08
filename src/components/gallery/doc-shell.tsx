"use client";

import Link from "next/link";
import { useEdsTheme } from "@/components/eds/theme-provider";
import { cn } from "@/lib/cn";

const nav: Array<
  | { id: string; label: string }
  | { id: string; label: string; href: string }
> = [
  { id: "overview", label: "概览" },
  { id: "tokens-docs", label: "令牌文档", href: "/tokens" },
  { id: "tokens-color", label: "颜色 · AA" },
  { id: "tokens-type", label: "文字 · AB" },
  { id: "tokens-space", label: "间距 · AC" },
  { id: "button", label: "按钮 · BB" },
  { id: "input", label: "输入框 · BA" },
  { id: "tag", label: "标签 · BE" },
  { id: "toggle", label: "切换 · BF" },
];

export function DocShell({ children }: { children: React.ReactNode }) {
  const { theme, mode, setTheme, setMode, toggleMode } = useEdsTheme();

  return (
    <div className="min-h-full bg-[var(--eds-page)] text-[var(--text-primary)]">
      <header className="sticky top-0 z-20 border-b border-[var(--stroke-outline)] bg-[var(--eds-menu)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 md:px-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-widest text-[var(--text-tertiary)]">
              Marker System
            </p>
            <h1 className="font-[family-name:var(--eds-font-family)] text-[21px] font-bold leading-7">
              EDS 组件库（Desktop）
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-full border border-[var(--stroke-outline)] p-0.5">
              {(["cregis", "udun"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTheme(t)}
                  className={cn(
                    "rounded-full px-3 py-1 text-[12px] font-medium capitalize transition-colors",
                    theme === t
                      ? "bg-[var(--eds-brand)] text-[var(--eds-same-white)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  )}
                >
                  {t === "cregis" ? "Cregis" : "UDun"}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={toggleMode}
              className="rounded-full border border-[var(--stroke-outline)] px-3 py-1.5 text-[12px] font-medium text-[var(--text-secondary)] hover:bg-[var(--event-hover)]"
            >
              {mode === "light" ? "浅色" : "深色"}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1400px] gap-8 px-4 py-8 md:px-6">
        <aside className="hidden w-52 shrink-0 lg:block">
          <nav className="sticky top-24 space-y-1">
            {nav.map((item) =>
              "href" in item && item.href ? (
                <Link
                  key={item.id}
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-[13px] font-medium text-[var(--text-brand)] transition-colors hover:bg-[var(--event-hover)]"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block rounded-lg px-3 py-2 text-[13px] font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--event-hover)] hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </a>
              ),
            )}
            <p className="mt-6 px-3 text-[11px] leading-4 text-[var(--text-tertiary)]">
              源文件：
              <Link
                href="https://www.figma.com/design/mus0EYqhAdkrRaP9BpTv34/"
                className="mt-1 block text-[var(--text-brand)] underline-offset-2 hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                Figma · Marker System
              </Link>
            </p>
          </nav>
        </aside>
        <main className="min-w-0 flex-1 space-y-16 pb-24">{children}</main>
      </div>
    </div>
  );
}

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
    <section id={id} className="scroll-mt-28">
      <header className="mb-6">
        <h2 className="font-[family-name:var(--eds-font-family)] text-[25px] font-bold leading-8">
          {title}
        </h2>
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