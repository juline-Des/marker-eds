"use client";

import { Button } from "@/components/eds/button";
import { DemoCard } from "@/components/gallery/doc-shell";

const tones = ["brand", "subtle", "danger"] as const;
const variants = ["solid", "outline", "text"] as const;
const sizes = ["lg", "md", "sm", "xs"] as const;

function Matrix({
  tone,
}: {
  tone: (typeof tones)[number];
}) {
  return (
    <div className="space-y-4">
      {variants.map((variant) => (
        <div key={variant} className="space-y-2">
          <p className="text-[11px] font-medium uppercase tracking-wide text-[var(--text-tertiary)]">
            {variant}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {sizes.map((size) => (
              <Button key={size} tone={tone} variant={variant} size={size}>
                Button
              </Button>
            ))}
            <Button tone={tone} variant={variant} size="md" loading>
              Button
            </Button>
            <Button tone={tone} variant={variant} size="md" disabled>
              Button
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ButtonShowcase() {
  return (
    <div className="space-y-6">
      {tones.map((tone) => (
        <DemoCard key={tone} title={tone}>
          <Matrix tone={tone} />
        </DemoCard>
      ))}
    </div>
  );
}