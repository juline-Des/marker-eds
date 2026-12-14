const SHOWCASE_PAGE_COMPONENT_TAG: Record<string, string> = {
  "data-list": "EgDataList",
  pagination: "EgPaginer",
  verify: "EgVerify",
  "verify-scene-pending": "EgVerifyScene",
  flotation: "EgFlotation",
  "flotation-trigger": "EgFlotationTrigger",
  "flotation-container": "EgFlotationContainer",
  "flotation-slot": "EgFlotationSlot",
  filter: "EgFilter",
  detail: "EgDetail",
  progress: "EgProgress",
  "form-submission": "EgFormSubmission",
  "end-feedback-card": "EgEndFeedbackCard",
  reddot: "EgReddot",
  message: "EgMessage",
  toast: "EgToast",
  dialog: "EgDialog",
  popover: "EgPopover",
  tooltip: "EgTooltip",
  streamer: "EgStreamer",
  tag: "EgTag",
  container: "EgContainer",
  layout: "LayoutAtCregis",
  popup: "ApplyPopupCregis",
  skid: "ApplySkidCregis",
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