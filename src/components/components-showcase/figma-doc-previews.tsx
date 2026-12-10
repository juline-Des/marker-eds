"use client";

import { ApplyNavBarCregis } from "@/components/cregis-earn/apply-nav-bar-cregis";
import { Textarea } from "@/components/eds/input";
import { Text } from "@/components/eds/typography";
import { cn } from "@/lib/cn";

export function ContainerDocPreview({ pageBg }: { pageBg: string }) {
  return (
    <div
      className="component-doc__container-preview relative h-[200px] w-full max-w-[480px] overflow-hidden rounded-[var(--radius-md)] bg-[var(--box-container)] shadow-[inset_0_0_0_1px_var(--stroke-divider-module)] backdrop-blur-[calc(var(--blur-shallow)/2)]"
      data-name="Container"
    >
      {pageBg !== "none" ? (
        <div
          className={cn(
            "pointer-events-none absolute inset-y-0 w-[38%] bg-gradient-to-l from-[var(--material-brand-weaken)] to-transparent opacity-90",
            pageBg === "center" ? "left-1/2 -translate-x-1/2" : "right-0",
          )}
          data-name="Container-Page BG."
          aria-hidden
        />
      ) : null}
      <div className="relative flex h-full items-stretch p-4">
        <PageEdgeDivider />
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--box-page)] px-6 py-4">
          <Text variant="body-md-strong" as="p" className="text-[var(--text-primary)]">
            页面标题
          </Text>
          <Text variant="body-md" as="p" className="text-[var(--text-secondary)]">
            标准内容宽度页面容器内的业务内容区示意。
          </Text>
        </div>
      </div>
    </div>
  );
}

function PageEdgeDivider() {
  return (
    <div
      className="mr-4 w-px shrink-0 self-stretch bg-[var(--stroke-divider-page)]"
      data-name="Divider"
      aria-hidden
    />
  );
}

export function NavBarDocPreview() {
  return (
    <div
      className="component-doc__navbar-preview relative flex h-[200px] w-full max-w-[320px] items-start justify-center overflow-hidden rounded-[var(--radius-md)] bg-[color-mix(in_srgb,var(--eds-base)_4%,var(--box-page))]"
      data-name="Apply_NavBar@Cregis"
    >
      <div className="relative h-[200px] w-[72px] shrink-0 overflow-hidden">
        <div
          className="absolute left-0 top-0 origin-top-left scale-[0.25]"
          style={{ width: 72, height: 800 }}
        >
          <div className="relative h-[800px] w-[72px]">
            <ApplyNavBarCregis />
          </div>
        </div>
      </div>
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