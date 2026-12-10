"use client";

import { useCallback, useState } from "react";
import { Input, type InputProps } from "@/components/eds/input";
import { ComponentsDocLayout } from "@/components/components-showcase/components-doc-layout";
import { ComponentDocLayout } from "@/components/components-showcase/component-doc-layout";
import { cn } from "@/lib/cn";
import {
  inputEventHostClass,
  inputEventSnapshotHostClass,
  inputSnapshotDisabled,
  inputSnapshotModelValue,
  inputSnapshotReadonly,
  isInputInteractiveEvent,
  readInputDocEvent,
  resolveInputPreviewState,
} from "./input-doc-preview";
import {
  customizeControls,
  customizeDefaults,
  eventRows,
  INPUT_MARKER_IMPORT,
  INPUT_PAGE_LEAD,
  propRows,
  slotRows,
} from "./input-doc-data";

function previewHostStyle(
  widthMode: string,
  fixedWidth: string,
): React.CSSProperties | undefined {
  if (widthMode === "fixed") {
    const n = parseInt(fixedWidth, 10);
    return { width: Number.isFinite(n) ? `${n}px` : fixedWidth };
  }
  return undefined;
}

function previewHostClass(widthMode: string) {
  return cn(
    "component-doc__preview-host--input",
    widthMode === "full" && "w-full",
    widthMode === "adaptive" && "w-full max-w-[942px]",
  );
}

function resolvePreviewUnit(
  type: string,
  unit: string,
): string | undefined {
  if (unit) return unit;
  return type === "amount" ? "ETH" : undefined;
}

function InputDocPreviewBody({
  state,
  heroValue,
  onHeroChange,
  onHeroClear,
  onMax,
}: {
  state: Record<string, unknown>;
  heroValue: string;
  onHeroChange: (value: string) => void;
  onHeroClear: () => void;
  onMax: () => void;
}) {
  const interaction = readInputDocEvent(state.interaction);
  const interactive = isInputInteractiveEvent(interaction);
  const inputKind = (state.type === "amount" ? "amount" : "standard") as
    | "standard"
    | "amount";
  const placeholder = String(state.placeholder ?? "请输入");
  const size = state.size as InputProps["size"];
  const widthMode = String(state.widthMode ?? "full");
  const fixedWidth = String(state.fixedWidth ?? "319");
  const unit = resolvePreviewUnit(String(state.type), String(state.unit ?? ""));
  const clearable = Boolean(state.clearable);
  const showMax = Boolean(state.showMax) && inputKind === "amount";
  const maxLabel = String(state.maxLabel ?? "Max");

  const eventClass = inputEventHostClass(interaction);
  const snapshotClass = inputEventSnapshotHostClass(interaction);
  const snapshotValue = inputSnapshotModelValue(interaction, placeholder);
  const previewState = resolveInputPreviewState(interaction, placeholder);

  const disabled = interactive
    ? Boolean(state.disabled)
    : inputSnapshotDisabled(interaction);
  const readOnly = interactive
    ? Boolean(state.readonly)
    : inputSnapshotReadonly(interaction);

  const hostClass = cn(
    previewHostClass(widthMode),
    eventClass,
    snapshotClass,
  );

  const shared: InputProps = {
    size,
    inputKind,
    placeholder: inputKind === "standard" ? placeholder : undefined,
    disabled,
    readOnly,
    clearable,
    unit,
    showMax,
    maxLabel,
    widthMode: widthMode as InputProps["widthMode"],
    onClear: onHeroClear,
    onMax,
    ...previewState,
  };

  if (interactive) {
    return (
      <div className={hostClass} style={previewHostStyle(widthMode, fixedWidth)}>
        <Input
          {...shared}
          value={heroValue}
          onChange={(e) => onHeroChange(e.target.value)}
          state={
            heroValue && !shared.disabled
              ? (shared.state ?? "active")
              : (shared.state ?? "default")
          }
        />
      </div>
    );
  }

  return (
    <div className={hostClass} style={previewHostStyle(widthMode, fixedWidth)}>
      <Input
        {...shared}
        value={snapshotValue}
        readOnly={readOnly || interaction !== "default"}
        onClear={undefined}
        showMax={showMax && interaction !== "disabled"}
      />
    </div>
  );
}

export function InputDocPage() {
  const [heroValue, setHeroValue] = useState("");

  const resetHero = useCallback(() => {
    setHeroValue("");
  }, []);

  return (
    <ComponentsDocLayout
      title="EgInput"
      lead={INPUT_PAGE_LEAD}
      compactHeader
    >
      <ComponentDocLayout
        componentTag="EgInput"
        importCode={INPUT_MARKER_IMPORT}
        customizeControls={customizeControls}
        customizeDefaults={customizeDefaults}
        propRows={propRows}
        eventRows={eventRows}
        slotRows={slotRows}
        propsSectionId="input-props"
        compactPreview
        onResetPreview={resetHero}
        snippetOmitKeys={["interaction", "fixedWidth", "overflowFeedback"]}
        customizeGridClassName="component-doc__customize-grid--cols-5"
        previewHostClassName="flex w-full items-center justify-center"
        renderPreview={(state) => (
          <InputDocPreviewBody
            state={state}
            heroValue={heroValue}
            onHeroChange={setHeroValue}
            onHeroClear={() => setHeroValue("")}
            onMax={() => setHeroValue("100")}
          />
        )}
      />
    </ComponentsDocLayout>
  );
}