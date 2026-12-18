"use client";

import { NavBarApplyDocPreview } from "@/components/components-showcase/navbar-apply-doc-preview";
import { CregisEarnPageSlot } from "@/components/cregis-earn/cregis-earn-page-slot";
import {
  EgContainer,
  type EgContainerPageBg,
} from "@/components/eds/container";
import { DataList, type DataListSize } from "@/components/eds/data-list";
import { ApplyPopupCregisDetail } from "@/components/eds/overlay";
import { Paginer } from "@/components/eds/paginer";
import { ApplySkidCregis } from "@/components/eds/skid";
import { Textarea } from "@/components/eds/input";
import { Text } from "@/components/eds/typography";
import { LayoutAtCregis } from "@/components/templates/layout-at-cregis";

export function ContainerDocPreview({ pageBg }: { pageBg: string }) {
  const bg = (pageBg === "right" || pageBg === "center" ? pageBg : "none") as EgContainerPageBg;
  return (
    <EgContainer
      pageBg={bg}
      className="component-doc__container-preview !h-[200px] !w-full max-w-[480px] shadow-[inset_0_0_0_1px_var(--stroke-divider-module)]"
    >
      <div className="relative flex h-full items-stretch p-4">
        <div
          className="mr-4 w-px shrink-0 self-stretch bg-[var(--stroke-divider-page)]"
          data-name="Divider"
          aria-hidden
        />
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--box-page)] px-6 py-4">
          <Text variant="body-md-strong" as="p" className="text-[var(--text-primary)]">
            页面标题
          </Text>
          <Text variant="body-md" as="p" className="text-[var(--text-secondary)]">
            标准内容宽度页面容器内的业务内容区示意。
          </Text>
        </div>
      </div>
    </EgContainer>
  );
}

export function DataListDocPreview({
  state,
}: {
  state: Record<string, unknown>;
}) {
  const rowRaw = String(state.rowCount ?? "").trim();
  const rowCountParsed = rowRaw ? Number(rowRaw) : NaN;
  const rowCount =
    Number.isFinite(rowCountParsed) && rowCountParsed > 0
      ? rowCountParsed
      : undefined;
  const totalRaw = String(state.totalResults ?? "8").trim();
  const totalResults = totalRaw ? Number(totalRaw) : 8;

  return (
    <div className="component-doc__data-list-stage flex w-full justify-center">
      <DataList
        size={(state.size as DataListSize) ?? "Xl"}
        showToolbar={state.showToolbar !== false}
        showPaginer={state.showPaginer !== false}
        toolbarTitle={String(state.toolbarTitle ?? "Item")}
        totalResults={Number.isFinite(totalResults) ? totalResults : 8}
        rowCount={rowCount}
      />
    </div>
  );
}

export function PaginerDocPreview({
  state,
}: {
  state: Record<string, unknown>;
}) {
  const totalRaw = String(state.totalResults ?? "8").trim();
  const totalParsed = totalRaw ? Number(totalRaw) : 8;
  const totalResults = Number.isFinite(totalParsed) ? totalParsed : 8;

  return (
    <div className="component-doc__paginer-stage flex w-full justify-center">
      <Paginer
        totalResults={totalResults}
        showStatistics={state.showStatistics !== false}
      />
    </div>
  );
}

export function NavBarDocPreview() {
  return (
    <div className="component-doc__navbar-apply-stage flex w-full justify-center overflow-hidden">
      <NavBarApplyDocPreview />
    </div>
  );
}

export function TextareaDocPreview({
  state,
}: {
  state: Record<string, unknown>;
}) {
  const full = state.widthMode === "full";
  return (
    <Textarea
      placeholder={String(state.placeholder ?? "请输入")}
      disabled={Boolean(state.disabled)}
      readOnly={Boolean(state.readonly)}
      className={full ? "w-full max-w-[480px]" : "w-[319px]"}
      defaultValue=""
    />
  );
}

/** DB · Layout@Cregis — 只读外壳 Preview；Page Slot 注入 EA- Cregis Earn。 */
export function LayoutDocPreview() {
  return (
    <div className="component-doc__layout-stage">
      <div className="component-doc__layout-scale">
        <LayoutAtCregis>
          <CregisEarnPageSlot />
        </LayoutAtCregis>
      </div>
    </div>
  );
}

/** DD · Apply_Skid@Cregis `66:29947` */
export function SkidDocPreview({ state }: { state: Record<string, unknown> }) {
  return (
    <div className="component-doc__skid-stage">
      <div className="component-doc__skid-scale">
        <ApplySkidCregis button={state.button !== false} />
      </div>
    </div>
  );
}

/** DC · Apply_Popup@Cregis Uses=Detail `66:30161` */
export function PopupDocPreview() {
  return (
    <div className="component-doc__popup-apply-stage">
      <div className="component-doc__popup-scale">
        <ApplyPopupCregisDetail />
      </div>
    </div>
  );
}