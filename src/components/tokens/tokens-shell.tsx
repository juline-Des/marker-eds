"use client";

import Link from "next/link";
import { useEdsTheme } from "@/components/eds/theme-provider";
import { tokenAnchorItems, type TokenAnchorItem } from "@/data/tokens/sections";
import { cn } from "@/lib/cn";

export function TokensShell({ children }: { children: React.ReactNode }) {
  const { theme, mode, setTheme, toggleMode } = useEdsTheme();

  return (
    <div className="min-h-full bg-[#f4f5f6] text-[#1a1a1a]">
      <header className="sticky top-0 z-30 border-b border-[#e2e4e6] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 py-3 md:px-8">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-widest text-[#888]">
              Marker System · Design Tokens
            </p>
            <h1 className="text-[21px] font-bold leading-7">Tokens</h1>
            <p className="mt-1 max-w-xl text-[13px] text-[#5c5c5c]">
              桌面端全局变量，源文件{" "}
              <code className="rounded bg-[#f0f0f0] px-1 py-0.5 text-[12px]">
                src/styles/eds-tokens.css
              </code>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="rounded-full border border-[#e2e4e6] px-3 py-1.5 text-[12px] font-medium text-[#5c5c5c] hover:bg-[#f4f5f6]"
            >
              组件库
            </Link>
            <div className="flex rounded-full border border-[#e2e4e6] p-0.5">
              {(["cregis", "udun"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTheme(t)}
                  className={cn(
                    "rounded-full px-3 py-1 text-[12px] font-medium transition-colors",
                    theme === t
                      ? "bg-[var(--eds-brand)] text-white"
                      : "text-[#5c5c5c] hover:text-[#1a1a1a]",
                  )}
                >
                  {t === "cregis" ? "Cregis" : "UDun"}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={toggleMode}
              className="rounded-full border border-[#e2e4e6] px-3 py-1.5 text-[12px] font-medium text-[#5c5c5c] hover:bg-[#f4f5f6]"
            >
              {mode === "light" ? "浅色" : "深色"}
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 py-8 md:px-8 lg:grid-cols-[200px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav className="rounded-xl border border-[#e2e4e6] bg-white p-3 shadow-sm">
            <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wide text-[#888]">
              On this page
            </p>
            <ul className="max-h-[70vh] space-y-0.5 overflow-y-auto">
              {tokenAnchorItems.map((item) => (
                <AnchorLink key={item.id} item={item} />
              ))}
            </ul>
          </nav>
        </aside>
        <main className="min-w-0 space-y-6 pb-16">{children}</main>
      </div>
    </div>
  );
}

function AnchorLink({ item }: { item: TokenAnchorItem }) {
  return (
    <li>
      <a
        href={`#${item.id}`}
        className={cn(
          "block rounded-lg px-2 py-1.5 text-[13px] text-[#5c5c5c] hover:bg-[#f4f5f6] hover:text-[#1a1a1a]",
          item.depth === 2 && "pl-4 text-[12px]",
        )}
      >
        {item.label}
      </a>
    </li>
  );
}

export function TokensSection({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-xl border border-[#e2e4e6] bg-white p-6 shadow-sm md:p-8"
    >
      <header className="mb-6 border-b border-[#ebebeb] pb-4">
        <h2 className="text-[20px] font-bold leading-7">{title}</h2>
        {subtitle ? (
          <p className="mt-1 text-[14px] text-[#5c5c5c]">{subtitle}</p>
        ) : null}
      </header>
      {children}
    </section>
  );
}

export function TokensSubsection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="scroll-mt-24 mt-8 first:mt-0">
      <h3 className="mb-3 text-[14px] font-semibold text-[#5c5c5c]">{title}</h3>
      {children}
    </div>
  );
}