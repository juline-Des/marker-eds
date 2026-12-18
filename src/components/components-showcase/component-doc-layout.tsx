"use client";

import { useCallback, useMemo, useState } from "react";
import { Button } from "@/components/eds/button";
import { cn } from "@/lib/cn";
import "@/styles/component-doc.css";

export type DocPropRow = {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
};

type SelectControl = {
  kind: "select";
  key: string;
  label: string;
  options: { value: string; label: string }[];
};

type BooleanControl = {
  kind: "boolean";
  key: string;
  label: string;
  visibleWhen?: (state: Record<string, unknown>) => boolean;
};

type TextControl = {
  kind: "text";
  key: string;
  label: string;
  placeholder?: string;
  visibleWhen?: (state: Record<string, unknown>) => boolean;
};

export type DocCustomizeControl =
  | (SelectControl & {
      visibleWhen?: (state: Record<string, unknown>) => boolean;
    })
  | BooleanControl
  | TextControl;

function buildJsxSnippet(
  tag: string,
  state: Record<string, unknown>,
  defaults: Record<string, unknown>,
  omitKeys: string[] = [],
): string {
  const props: string[] = [];
  for (const [key, value] of Object.entries(state)) {
    if (omitKeys.includes(key)) continue;
    if (value === defaults[key]) continue;
    if (typeof value === "boolean") {
      if (value) props.push(key);
      else props.push(`${key}={false}`);
    } else if (value !== "") {
      props.push(`${key}="${String(value)}"`);
    }
  }
  const propStr = props.length ? ` ${props.join(" ")}` : "";
  return `<${tag}${propStr} />`;
}

function isControlVisible(
  control: DocCustomizeControl,
  state: Record<string, unknown>,
): boolean {
  return control.visibleWhen ? control.visibleWhen(state) : true;
}

export function PropsTable({
  title,
  sectionId,
  rows,
}: {
  title: string;
  sectionId?: string;
  rows: DocPropRow[];
}) {
  return (
    <section
      id={sectionId}
      className={cn("tokens-showcase__section scroll-mt-28", !sectionId && "mt-0")}
    >
      <h2 className="tokens-showcase__section-title">{title}</h2>
      <div className="component-doc__props-table-wrap">
        <table className="component-doc__props-table">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Type</th>
              <th scope="col">Default</th>
              <th scope="col">Description</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <td>
                  <span className="component-doc__prop-name">{row.name}</span>
                </td>
                <td>
                  <span className="component-doc__prop-type">{row.type}</span>
                </td>
                <td>
                  <span className="component-doc__prop-type">{row.defaultValue}</span>
                </td>
                <td className="text-[14px] leading-[22px] text-[var(--text-secondary)]">
                  {row.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function ComponentDocLayout({
  componentTag,
  importCode,
  customizeControls,
  customizeDefaults,
  propRows,
  eventRows,
  slotRows,
  propsSectionId = "props",
  previewHostClassName,
  compactPreview,
  onResetPreview,
  usageSnippetOverride,
  snippetOmitKeys,
  customizeGridClassName,
  docClassName,
  renderPreview,
}: {
  componentTag: string;
  importCode: string;
  customizeControls: DocCustomizeControl[];
  customizeDefaults: Record<string, unknown>;
  propRows: DocPropRow[];
  eventRows?: DocPropRow[];
  slotRows?: DocPropRow[];
  propsSectionId?: string;
  previewHostClassName?: string;
  compactPreview?: boolean;
  onResetPreview?: () => void;
  usageSnippetOverride?: string;
  snippetOmitKeys?: string[];
  customizeGridClassName?: string;
  docClassName?: string;
  renderPreview: (state: Record<string, unknown>) => React.ReactNode;
}) {
  const [viewMode, setViewMode] = useState<"preview" | "code">("preview");
  const [customize, setCustomize] =
    useState<Record<string, unknown>>(customizeDefaults);
  const [copyFeedback, setCopyFeedback] = useState("");

  const visibleControls = useMemo(
    () => customizeControls.filter((c) => isControlVisible(c, customize)),
    [customizeControls, customize],
  );

  const usageSnippet = useMemo(() => {
    if (usageSnippetOverride) return usageSnippetOverride;
    return buildJsxSnippet(
      componentTag,
      customize,
      customizeDefaults,
      snippetOmitKeys,
    );
  }, [
    componentTag,
    customize,
    customizeDefaults,
    snippetOmitKeys,
    usageSnippetOverride,
  ]);

  const resetCustomize = useCallback(() => {
    setCustomize({ ...customizeDefaults });
    setViewMode("preview");
    onResetPreview?.();
  }, [customizeDefaults, onResetPreview]);

  const copyPrompt = useCallback(async () => {
    const prompt = `${importCode}\n\n${usageSnippet}`;
    try {
      await navigator.clipboard.writeText(prompt);
      setCopyFeedback("已复制");
    } catch {
      setCopyFeedback("复制失败");
    }
    window.setTimeout(() => setCopyFeedback(""), 1500);
  }, [importCode, usageSnippet]);

  return (
    <article
      className={cn(
        "component-doc",
        compactPreview && "component-doc--compact-preview",
        docClassName,
      )}
    >
      <div className="component-doc__preview-stage">
        <div className="component-doc__preview-shell">
          <div className="component-doc__preview-toolbar">
            <div className="component-doc__view-toggle" role="group" aria-label="视图">
              {(["preview", "code"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className={cn(
                    "component-doc__view-btn",
                    viewMode === mode && "component-doc__view-btn--active",
                  )}
                  onClick={() => setViewMode(mode)}
                >
                  {mode === "preview" ? "Preview" : "Code"}
                </button>
              ))}
            </div>
            <div className="component-doc__preview-toolbar-actions">
              <Button variant="text" size="md" tone="brand" onClick={resetCustomize}>
                Refresh
              </Button>
              <Button size="md" tone="brand" variant="text" onClick={copyPrompt}>
                {copyFeedback || "Copy AI prompt"}
              </Button>
            </div>
          </div>

          {viewMode === "preview" ? (
            <div className="component-doc__preview-inner">
              <div className={previewHostClassName}>{renderPreview(customize)}</div>
            </div>
          ) : (
            <div className="component-doc__code-stack">
              <pre className="component-doc__code-block">{importCode}</pre>
              <pre className="component-doc__code-block">{usageSnippet}</pre>
            </div>
          )}
        </div>
      </div>

      {visibleControls.length ? (
      <section className="component-doc__customize">
        <h2 className="component-doc__customize-title">定制</h2>
        <div className={cn("component-doc__customize-grid", customizeGridClassName)}>
          {visibleControls.map((control) => (
            <div key={control.key} className="component-doc__field">
              <span className="component-doc__field-label">{control.label}</span>
              {control.kind === "select" ? (
                <select
                  value={String(customize[control.key] ?? "")}
                  onChange={(e) =>
                    setCustomize((s) => ({
                      ...s,
                      [control.key]: e.target.value,
                    }))
                  }
                >
                  {control.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : control.kind === "text" ? (
                <input
                  type="text"
                  className="component-doc__field-text"
                  placeholder={control.placeholder}
                  value={String(customize[control.key] ?? "")}
                  onChange={(e) =>
                    setCustomize((s) => ({
                      ...s,
                      [control.key]: e.target.value,
                    }))
                  }
                />
              ) : (
                <label className="flex items-center gap-2 text-[14px]">
                  <input
                    type="checkbox"
                    checked={Boolean(customize[control.key])}
                    onChange={(e) =>
                      setCustomize((s) => ({
                        ...s,
                        [control.key]: e.target.checked,
                      }))
                    }
                  />
                  启用
                </label>
              )}
            </div>
          ))}
        </div>
      </section>
      ) : null}

      {propRows.length ? (
        <PropsTable title="Props" sectionId={propsSectionId} rows={propRows} />
      ) : null}
      {eventRows?.length ? (
        <PropsTable title="Events" rows={eventRows} />
      ) : null}
      {slotRows?.length ? (
        <PropsTable title="Slots" rows={slotRows} />
      ) : null}
    </article>
  );
}