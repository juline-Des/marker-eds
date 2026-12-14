"use client";

import { ComponentsDocLayout } from "./components-doc-layout";
import { ComponentDocLayout, type DocCustomizeControl, type DocPropRow } from "./component-doc-layout";
import {
  DETAIL_IMPORT,
  DETAIL_LEAD,
  detailCustomizeControls,
  detailPropRows,
  dialogDoc,
  endFeedbackCardDoc,
  formSubmissionDoc,
  messageDoc,
  popoverDoc,
  reddotDoc,
  streamerDoc,
  toastDoc,
  tooltipDoc,
} from "./wave2-doc-data";
import {
  DetailDocPreview,
  DialogDocPreview,
  EndFeedbackCardDocPreview,
  FlotationContainerDocPreview,
  FlotationDocPreview,
  FlotationSlotDocPreview,
  FlotationTriggerDocPreview,
  FormSubmissionDocPreview,
  MessageDocPreview,
  PopoverDocPreview,
  ReddotDocPreview,
  StreamerDocPreview,
  ToastDocPreview,
  TooltipDocPreview,
} from "./wave2-doc-previews";

function buildDocPage(config: {
  layoutTitle: string;
  lead?: string;
  componentTag: string;
  importCode: string;
  customizeControls: DocCustomizeControl[];
  customizeDefaults: Record<string, unknown>;
  propRows: DocPropRow[];
  propsSectionId: string;
  docClassName?: string;
  previewHostClassName?: string;
  renderPreview: (state: Record<string, unknown>) => React.ReactNode;
}) {
  return (
    <ComponentsDocLayout title={config.layoutTitle} lead={config.lead} compactHeader>
      <ComponentDocLayout
        componentTag={config.componentTag}
        importCode={config.importCode}
        customizeControls={config.customizeControls}
        customizeDefaults={config.customizeDefaults}
        propRows={config.propRows}
        propsSectionId={config.propsSectionId}
        docClassName={config.docClassName}
        previewHostClassName={
          config.previewHostClassName ?? "flex w-full items-center justify-center"
        }
        compactPreview
        renderPreview={config.renderPreview}
      />
    </ComponentsDocLayout>
  );
}

export function DetailDocPage() {
  return buildDocPage({
    layoutTitle: "Detail",
    lead: DETAIL_LEAD,
    componentTag: "EgDetail",
    importCode: DETAIL_IMPORT,
    customizeControls: detailCustomizeControls,
    customizeDefaults: { language: "CHS" },
    propRows: detailPropRows,
    propsSectionId: "detail-props",
    docClassName: "component-doc--popup-detail-preview",
    previewHostClassName: "flex w-full items-start justify-center overflow-hidden",
    renderPreview: (state) => <DetailDocPreview state={state} />,
  });
}

export function ToastDocPage() {
  return buildDocPage({
    layoutTitle: "Toast",
    lead: toastDoc.lead,
    componentTag: "EgToast",
    importCode: toastDoc.import,
    customizeControls: toastDoc.controls,
    customizeDefaults: toastDoc.defaults,
    propRows: toastDoc.props,
    propsSectionId: "toast-props",
    renderPreview: (state) => <ToastDocPreview state={state} />,
  });
}

export function FormSubmissionDocPage() {
  return buildDocPage({
    layoutTitle: "FormSubmission",
    lead: formSubmissionDoc.lead,
    componentTag: "EgFormSubmission",
    importCode: formSubmissionDoc.import,
    customizeControls: formSubmissionDoc.controls,
    customizeDefaults: formSubmissionDoc.defaults,
    propRows: formSubmissionDoc.props,
    propsSectionId: "form-submission-props",
    renderPreview: (state) => <FormSubmissionDocPreview state={state} />,
  });
}

export function MessageDocPage() {
  return buildDocPage({
    layoutTitle: "Message",
    lead: messageDoc.lead,
    componentTag: "EgMessage",
    importCode: messageDoc.import,
    customizeControls: messageDoc.controls,
    customizeDefaults: messageDoc.defaults,
    propRows: messageDoc.props,
    propsSectionId: "message-props",
    renderPreview: (state) => <MessageDocPreview state={state} />,
  });
}

export function ReddotDocPage() {
  return buildDocPage({
    layoutTitle: "Reddot",
    lead: reddotDoc.lead,
    componentTag: "EgReddot",
    importCode: reddotDoc.import,
    customizeControls: reddotDoc.controls,
    customizeDefaults: reddotDoc.defaults,
    propRows: reddotDoc.props,
    propsSectionId: "reddot-props",
    renderPreview: () => <ReddotDocPreview />,
  });
}

export function EndFeedbackCardDocPage() {
  return buildDocPage({
    layoutTitle: "EndFeedbackCard",
    lead: endFeedbackCardDoc.lead,
    componentTag: "EgEndFeedbackCard",
    importCode: endFeedbackCardDoc.import,
    customizeControls: endFeedbackCardDoc.controls,
    customizeDefaults: endFeedbackCardDoc.defaults,
    propRows: endFeedbackCardDoc.props,
    propsSectionId: "end-feedback-card-props",
    renderPreview: (state) => <EndFeedbackCardDocPreview state={state} />,
  });
}

export function StreamerDocPage() {
  return buildDocPage({
    layoutTitle: "Streamer",
    lead: streamerDoc.lead,
    componentTag: "EgStreamer",
    importCode: streamerDoc.import,
    customizeControls: streamerDoc.controls,
    customizeDefaults: streamerDoc.defaults,
    propRows: streamerDoc.props,
    propsSectionId: "streamer-props",
    renderPreview: (state) => <StreamerDocPreview state={state} />,
  });
}

export function DialogDocPage() {
  return buildDocPage({
    layoutTitle: "Dialog",
    lead: dialogDoc.lead,
    componentTag: "EgDialog",
    importCode: dialogDoc.import,
    customizeControls: dialogDoc.controls,
    customizeDefaults: dialogDoc.defaults,
    propRows: dialogDoc.props,
    propsSectionId: "dialog-props",
    docClassName: "component-doc--popup-dialog-preview",
    previewHostClassName: "flex w-full items-start justify-center overflow-hidden",
    renderPreview: () => <DialogDocPreview />,
  });
}

export function PopoverDocPage() {
  return buildDocPage({
    layoutTitle: "Popover",
    lead: popoverDoc.lead,
    componentTag: "EgPopover",
    importCode: popoverDoc.import,
    customizeControls: popoverDoc.controls,
    customizeDefaults: popoverDoc.defaults,
    propRows: popoverDoc.props,
    propsSectionId: "popover-props",
    renderPreview: () => <PopoverDocPreview />,
  });
}

export function TooltipDocPage() {
  return buildDocPage({
    layoutTitle: "Tooltip",
    lead: tooltipDoc.lead,
    componentTag: "EgTooltip",
    importCode: tooltipDoc.import,
    customizeControls: tooltipDoc.controls,
    customizeDefaults: tooltipDoc.defaults,
    propRows: tooltipDoc.props,
    propsSectionId: "tooltip-props",
    renderPreview: () => <TooltipDocPreview />,
  });
}

export function FlotationDocPage() {
  return buildDocPage({
    layoutTitle: "Flotation",
    lead: "浮层模块下拉。",
    componentTag: "EgFlotation",
    importCode: `import { FlotationApplyPreview } from "@/components/eds/overlay";`,
    customizeControls: [],
    customizeDefaults: {},
    propRows: [],
    propsSectionId: "flotation-props",
    renderPreview: () => <FlotationDocPreview />,
  });
}

export function FlotationTriggerDocPage() {
  return buildDocPage({
    layoutTitle: "Flotation",
    lead: "触发器。",
    componentTag: "EgFlotationTrigger",
    importCode: `import { FlotationTrigger } from "@/components/eds/overlay";`,
    customizeControls: [],
    customizeDefaults: {},
    propRows: [],
    propsSectionId: "flotation-trigger-props",
    renderPreview: () => <FlotationTriggerDocPreview />,
  });
}

export function FlotationContainerDocPage() {
  return buildDocPage({
    layoutTitle: "Flotation",
    lead: "容器（Module Dropdown）。",
    componentTag: "EgFlotationContainer",
    importCode: `import { ModuleDropdown } from "@/components/eds/overlay";`,
    customizeControls: [],
    customizeDefaults: {},
    propRows: [],
    propsSectionId: "flotation-container-props",
    renderPreview: () => <FlotationContainerDocPreview />,
  });
}

export function FlotationSlotDocPage() {
  return buildDocPage({
    layoutTitle: "Flotation",
    lead: "Menu Slot 菜单区。",
    componentTag: "EgFlotationSlot",
    importCode: `import { ModuleDropdown } from "@/components/eds/overlay";`,
    customizeControls: [],
    customizeDefaults: {},
    propRows: [],
    propsSectionId: "flotation-slot-props",
    renderPreview: () => <FlotationSlotDocPreview />,
  });
}

const WAVE2_PAGE_BY_SLUG: Record<string, () => React.ReactNode> = {
  detail: () => <DetailDocPage />,
  toast: () => <ToastDocPage />,
  "form-submission": () => <FormSubmissionDocPage />,
  message: () => <MessageDocPage />,
  reddot: () => <ReddotDocPage />,
  "end-feedback-card": () => <EndFeedbackCardDocPage />,
  streamer: () => <StreamerDocPage />,
  dialog: () => <DialogDocPage />,
  popover: () => <PopoverDocPage />,
  tooltip: () => <TooltipDocPage />,
  flotation: () => <FlotationDocPage />,
  "flotation-trigger": () => <FlotationTriggerDocPage />,
  "flotation-container": () => <FlotationContainerDocPage />,
  "flotation-slot": () => <FlotationSlotDocPage />,
};

export function renderWave2DocPage(slug: string): React.ReactNode | null {
  const render = WAVE2_PAGE_BY_SLUG[slug];
  return render ? render() : null;
}