import { LayoutAtCregis } from "@/components/templates/layout-at-cregis";

export const metadata = {
  title: "Cregis Earn · Layout@Cregis",
  description: "EA- Cregis Earn 理财账户 — Layout@Cregis read-only shell with Page Slot.",
};

export default function CregisEarnPage() {
  return (
    <div className="flex min-h-full items-start justify-center bg-[var(--eds-container)] p-6">
      <div className="eds-shadow-deep w-[1280px] shrink-0 overflow-hidden rounded-[var(--radius-lg)]">
        <LayoutAtCregis />
      </div>
    </div>
  );
}