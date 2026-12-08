"use client";

import Link from "next/link";
import { useEdsTheme } from "@/components/eds/theme-provider";
import { cn } from "@/lib/cn";
import { TokensAnchors } from "./tokens-anchors";
import "@/styles/tokens-showcase.css";

export function TokensShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="tokens-showcase tokens-showcase__frame">
      <div className="tokens-showcase__panel">
        <div className="tokens-showcase__scroll">
          <div className="tokens-showcase__with-anchors">
            <div className="tokens-showcase__page">{children}</div>
            <TokensAnchors />
          </div>
        </div>
      </div>
    </div>
  );
}

export function TokensPageHeader() {
  const { theme, mode, setTheme, toggleMode } = useEdsTheme();

  return (
    <header className="tokens-showcase__header">
      <div className="tokens-showcase__title-row">
        <h1 className="tokens-showcase__title">Tokens</h1>
        <div className="tokens-showcase__after-title">
          <Link href="/" className="tokens-showcase__ctrl">
            Components
          </Link>
          <ThemeSegment
            value={theme}
            onChange={setTheme}
            options={[
              { value: "cregis", label: "Cregis" },
              { value: "udun", label: "UDun" },
            ]}
          />
          <button
            type="button"
            className="tokens-showcase__ctrl"
            onClick={toggleMode}
          >
            {mode === "light" ? "Dark" : "Light"}
          </button>
        </div>
      </div>
      <p className="tokens-showcase__lead">
        Desktop global variables from{" "}
        <code>src/styles/eds-tokens.css</code> (Marker System).
      </p>
    </header>
  );
}

function ThemeSegment<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: Array<{ value: T; label: string }>;
}) {
  return (
    <div className="tokens-showcase__ctrl-segment" role="group">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={cn(
            "tokens-showcase__ctrl border-0",
            value === opt.value && "tokens-showcase__ctrl--active",
          )}
          onClick={() => onChange(opt.value as T)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export function TokensSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="tokens-showcase__section">
      <h2 className="tokens-showcase__section-title">{title}</h2>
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
    <div id={id} className="tokens-showcase__subsection">
      <h3 className="tokens-showcase__subsection-title">{title}</h3>
      {children}
    </div>
  );
}