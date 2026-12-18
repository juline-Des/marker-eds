import { ShellDebugRail } from "@/components/cregis-earn/shell-debug-rail";
import { CregisEarnPageSlot } from "@/components/cregis-earn/cregis-earn-page-slot";
import { LayoutAtCregis } from "@/components/templates/layout-at-cregis";

export const metadata = {
  title: "Cregis Earn · EA- 理财账户",
  description:
    "Figma EA- Cregis Earn 理财账户 — Layout@Cregis shell with Marker/eds Page Slot.",
}

export default function CregisEarnPage() {
  return (
    <div className="cregis-earn-shell">
      <div className="cregis-app-preview">
        <LayoutAtCregis>
          <CregisEarnPageSlot />
        </LayoutAtCregis>
        <ShellDebugRail />
      </div>
    </div>
  );
}