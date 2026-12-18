import { ShellDebugRail } from "@/components/cregis-earn/shell-debug-rail";
import { CregisEarnPageSlot } from "@/components/cregis-earn/cregis-earn-page-slot";
import { LayoutAtCregis } from "@/components/templates/layout-at-cregis";

export const metadata = {
  title: "Cregis Earn · EA- 理财账户",
  description:
    "EA- Cregis Earn 展示页 — Layout@Cregis + EgContainer 壳，Page Slot 注入 Marker/eds 业务 UI（对齐 work-cregis-desktop 链接形态）。",
}

export default function CregisEarnPage() {
  return (
    <div className="cregis-earn-shell">
      <div className="cregis-app-stage">
        <div className="cregis-app-preview">
          <LayoutAtCregis>
            <CregisEarnPageSlot />
          </LayoutAtCregis>
        </div>
        {/* work-cregis-desktop GH Pages chrome — sits beside the window, not over Page Slot */}
        <ShellDebugRail />
      </div>
    </div>
  );
}