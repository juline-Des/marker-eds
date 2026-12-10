"use client";

import { Input } from "@/components/eds/input";
import { cn } from "@/lib/cn";

const ROW_WIDTH = "w-full max-w-[480px]";

function PresetRow({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("input-preset-attrs__row flex flex-col gap-2", className)}>
      <p className="input-preset-attrs__row-title m-0 text-[15px] font-semibold leading-[22px] text-[var(--text-primary)]">
        {title}
      </p>
      {children}
    </div>
  );
}

export function InputPresetAttrsPreview() {
  return (
    <div
      className="input-preset-attrs w-full max-w-[520px] rounded-[var(--radius-md)] bg-[var(--eds-popup)] px-6 py-5"
      data-name="预置属性"
    >
      <p className="input-preset-attrs__section-label m-0 mb-5 text-[13px] leading-[18px] text-[var(--text-tertiary)]">
        预置属性
      </p>
      <div className="flex flex-col gap-6">
        <PresetRow title="单位">
          <Input
            className={ROW_WIDTH}
            placeholder="Input"
            unit="Unit"
            showMax
            maxLabel="Max"
            maxLeadingPlus
            size="md"
            state="default"
            readOnly
          />
        </PresetRow>

        <PresetRow title="清空">
          <Input
            className={ROW_WIDTH}
            defaultValue="Input"
            state="active"
            clearable
            readOnly
            docShowCaret
            size="md"
          />
        </PresetRow>

        <PresetRow title="带单位的清空">
          <Input
            className={ROW_WIDTH}
            defaultValue="Input"
            state="active"
            unit="Unit"
            clearable
            readOnly
            docShowCaret
            size="md"
          />
        </PresetRow>

        <PresetRow title="金额">
          <Input
            className={ROW_WIDTH}
            inputKind="amount"
            unit="Unit"
            amountPlaceholder="0"
            size="md"
            state="default"
            readOnly
          />
        </PresetRow>

        <PresetRow title="带最大值的金额">
          <Input
            className={ROW_WIDTH}
            inputKind="amount"
            unit="Unit"
            defaultValue="0"
            state="active"
            showMax
            maxLabel="Max"
            readOnly
            docShowCaret
            size="md"
          />
        </PresetRow>
      </div>
    </div>
  );
}