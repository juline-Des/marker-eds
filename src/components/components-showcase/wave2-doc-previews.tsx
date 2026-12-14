"use client";

import {
  EdsEndFeedbackCard,
  EdsFormSubmission,
  EdsMessage,
  EdsReddot,
  EdsStreamer,
  EdsToast,
  type EdsMessageType,
  type EdsStreamerType,
  type FormSubmissionType,
  type ToastType,
} from "@/components/eds/feedback";
import {
  FlotationApplyPreview,
  FlotationTrigger,
  ModuleDropdown,
  PopupDialogDetailPreview,
  TooltipSurface,
} from "@/components/eds/overlay";
import { PopupDetail } from "@/components/eds/popup-detail";

export function DetailDocPreview({ state }: { state: Record<string, unknown> }) {
  const language = state.language === "ENG" ? "ENG" : "CHS";
  return (
    <div className="component-doc__popup-detail-stage flex w-full justify-center overflow-hidden">
      <PopupDetail language={language} />
    </div>
  );
}

export function ToastDocPreview({ state }: { state: Record<string, unknown> }) {
  return (
    <EdsToast
      text={String(state.text ?? "Connect to EDS")}
      type={(state.type as ToastType) ?? "result"}
    />
  );
}

export function FormSubmissionDocPreview({ state }: { state: Record<string, unknown> }) {
  return (
    <EdsFormSubmission
      text={String(state.text ?? "Connect to EDS")}
      type={(state.type as FormSubmissionType) ?? "notes"}
      showLink={state.showLink !== false}
    />
  );
}

export function MessageDocPreview({ state }: { state: Record<string, unknown> }) {
  return (
    <EdsMessage
      text={String(state.text ?? "0")}
      type={(state.type as EdsMessageType) ?? "subtle"}
    />
  );
}

export function ReddotDocPreview() {
  return <EdsReddot />;
}

export function EndFeedbackCardDocPreview({ state }: { state: Record<string, unknown> }) {
  return <EdsEndFeedbackCard text={String(state.text ?? "I am Text")} />;
}

export function StreamerDocPreview({ state }: { state: Record<string, unknown> }) {
  return (
    <EdsStreamer
      text={String(state.text ?? "Connect to EDS")}
      type={(state.type as EdsStreamerType) ?? "danger"}
      showClose={state.showClose === true}
    />
  );
}

export function DialogDocPreview() {
  return (
    <div className="component-doc__popup-dialog-stage flex w-full justify-center overflow-hidden">
      <PopupDialogDetailPreview />
    </div>
  );
}

export function PopoverDocPreview() {
  return <ModuleDropdown />;
}

export function TooltipDocPreview() {
  return <TooltipSurface />;
}

export function FlotationDocPreview() {
  return <FlotationApplyPreview />;
}

export function FlotationTriggerDocPreview() {
  return <FlotationTrigger />;
}

export function FlotationContainerDocPreview() {
  return <ModuleDropdown />;
}

export function FlotationSlotDocPreview() {
  return (
    <ModuleDropdown />
  );
}