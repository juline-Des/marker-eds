import { Button } from "@/components/eds/button";
import { Tag } from "@/components/eds/tag";
import { Text } from "@/components/eds/typography";

/**
 * Page Slot placeholder — Marker EDS only (no reference WalletAssets Vue clone).
 * Figma: `EA- Cregis Earn 理财账户` frames land here later.
 */
export function CregisEarnPageSlot() {
  return (
    <div
      className="flex h-full min-h-0 flex-col items-center justify-center gap-[var(--spacing-4)] bg-[var(--box-page)] px-[var(--spacing-6)] py-[var(--spacing-8)] text-center"
      data-name="Page Slot"
    >
      <Tag style="subtle" intent="brand" size="md">
        EA · Cregis Earn
      </Tag>
      <Text variant="title" as="h1">
        理财账户
      </Text>
      <Text variant="body-md" muted className="max-w-md">
        Page Slot 占位：此处将填入 Figma「EA- Cregis Earn 理财账户」业务帧，组件均来自 Marker
        EDS（`src/components/eds/*`）。
      </Text>
      <Button tone="brand" variant="solid" size="md">
        占位操作
      </Button>
    </div>
  );
}