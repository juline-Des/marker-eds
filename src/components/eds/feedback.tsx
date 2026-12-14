"use client";

import { cn } from "@/lib/cn";
import { EdsInlineIcon } from "@/components/eds/eds-inline-icon";
import "@/styles/eds-feedback.css";

export type ToastType = "result" | "danger";

export function EdsToast({
  text = "Connect to EDS",
  type = "result",
  className,
}: {
  text?: string;
  type?: ToastType;
  className?: string;
}) {
  return (
    <div
      className={cn("eds-toast", type === "danger" && "eds-toast--danger", className)}
      data-name="Toast"
      data-figma-ref={type === "result" ? "55:3067" : "55:3069"}
    >
      <p className="eds-toast__text">{text}</p>
    </div>
  );
}

export type FormSubmissionType = "notes" | "danger" | "success";

export function EdsFormSubmission({
  text = "Connect to EDS",
  type = "notes",
  showLink = true,
  linkText = "Button",
  className,
}: {
  text?: string;
  type?: FormSubmissionType;
  showLink?: boolean;
  linkText?: string;
  className?: string;
}) {
  const icon =
    type === "danger"
      ? "eds-close-circle-fill"
      : type === "success"
        ? "eds-tick-strong-fill"
        : "eds-information-fill";

  return (
    <div
      className={cn("eds-form-submission", className)}
      data-name="Form Submission"
      data-figma-ref="55:3075"
    >
      <EdsInlineIcon name={icon} size={14} />
      <span className="eds-form-submission__text">{text}</span>
      {showLink ? (
        <span className="eds-form-submission__link">{linkText}</span>
      ) : null}
    </div>
  );
}

export type EdsMessageType = "subtle" | "brand" | "danger";

export function EdsMessage({
  text = "0",
  type = "subtle",
  className,
}: {
  text?: string;
  type?: EdsMessageType;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "eds-message",
        type === "subtle" && "eds-message--subtle",
        type === "brand" && "eds-message--brand",
        type === "danger" && "eds-message--danger",
        className,
      )}
      data-name="Message"
      data-figma-ref="55:3083"
    >
      {text}
    </span>
  );
}

export function EdsReddot({ className }: { className?: string }) {
  return (
    <span className={cn("eds-reddot", className)} data-name="Reddot" data-figma-ref="55:3089" />
  );
}

export type EdsStreamerType = "danger" | "warning" | "info";

export function EdsStreamer({
  text = "Connect to EDS",
  type = "danger",
  showClose = false,
  className,
}: {
  text?: string;
  type?: EdsStreamerType;
  showClose?: boolean;
  className?: string;
}) {
  const icon =
    type === "warning"
      ? "eds-warning-fill"
      : type === "info"
        ? "eds-information-fill"
        : "eds-warning-fill";

  return (
    <div
      className={cn(
        "eds-streamer",
        type === "danger" && "eds-streamer--danger",
        type === "warning" && "eds-streamer--warning",
        type === "info" && "eds-streamer--info",
        className,
      )}
      data-name="Streamer"
      data-figma-ref="55:3096"
    >
      <EdsInlineIcon name={icon} size={14} />
      <span>{text}</span>
      {showClose ? (
        <button type="button" tabIndex={-1} className="eds-streamer__close" aria-label="Close">
          <EdsInlineIcon name="eds-close-circle-fill" size={16} />
        </button>
      ) : null}
    </div>
  );
}

export function EdsEndFeedbackCard({
  text = "I am Text",
  className,
}: {
  text?: string;
  className?: string;
}) {
  return (
    <div
      className={cn("eds-end-feedback-card", className)}
      data-name="End Feedback Card"
      data-figma-ref="55:3091"
    >
      <div className="eds-end-feedback-card__icon">
        <EdsInlineIcon name="eds-tick-strong-fill" size={16} />
      </div>
      <p className="eds-end-feedback-card__text">{text}</p>
    </div>
  );
}