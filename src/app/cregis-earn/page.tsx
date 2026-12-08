import { ShellDebugRail } from "@/components/cregis-earn/shell-debug-rail";
import { WalletAssetsDemo } from "@/components/cregis-earn/wallet-assets-demo";
import { LayoutAtCregis } from "@/components/templates/layout-at-cregis";

export const metadata = {
  title: "Cregis Earn · Layout@Cregis",
  description:
    "Cregis Desktop shell demo — Layout@Cregis aligned with work-cregis-desktop reference.",
};

export default function CregisEarnPage() {
  return (
    <div className="cregis-earn-shell">
      <div className="cregis-app-preview">
        <LayoutAtCregis>
          <WalletAssetsDemo />
        </LayoutAtCregis>
        <ShellDebugRail />
      </div>
    </div>
  );
}