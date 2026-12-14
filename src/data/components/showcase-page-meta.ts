const SHOWCASE_PAGE_COMPONENT_TAG: Record<string, string> = {
  "data-list": "EgDataList",
  "input-input": "EgInput",
  "input-combo-input": "EgComboInput",
  "input-verify-input": "EgVerifyInput",
  "input-search": "EgSearchInput",
  "input-amount-input": "EgAmountInput",
};

export function resolveShowcasePageComponentTag(
  pageSlug: string,
): string | undefined {
  return SHOWCASE_PAGE_COMPONENT_TAG[pageSlug];
}

export function isShowcaseScenesSectionChild(child: {
  navParent?: string;
}): boolean {
  return Boolean(child.navParent?.endsWith("-scenes"));
}