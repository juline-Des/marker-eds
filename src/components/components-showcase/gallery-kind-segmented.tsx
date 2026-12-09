"use client";

import { cn } from "@/lib/cn";

export function GalleryKindSegmented({
  labels,
  index,
  onChange,
}: {
  labels: [string, string];
  index: 0 | 1;
  onChange: (index: 0 | 1) => void;
}) {
  return (
    <div
      className="components-gallery__kind-segment inline-flex gap-px rounded-[var(--radius-full)] bg-[var(--box-fill-subtle)] p-0.5"
      role="group"
      aria-label="资产类型"
    >
      {labels.map((label, i) => {
        const active = index === i;
        return (
          <button
            key={label}
            type="button"
            className={cn(
              "motion-ease is-paint-fade rounded-[var(--radius-full)] px-3 py-1.5 text-[13px] font-medium leading-[18px]",
              active
                ? "bg-[var(--eds-popup)] text-[var(--text-primary)] shadow-sm"
                : "text-[var(--text-secondary)] hover:bg-[var(--event-hover)]",
            )}
            aria-pressed={active}
            onClick={() => onChange(i as 0 | 1)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}