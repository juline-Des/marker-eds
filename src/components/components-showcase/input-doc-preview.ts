import type { InputProps } from "@/components/eds/input";

export const INPUT_DOC_EVENTS = [
  "full",
  "default",
  "hover",
  "active",
  "focus",
  "disabled",
  "readonly",
] as const;

export type InputDocEvent = (typeof INPUT_DOC_EVENTS)[number];

export function readInputDocEvent(value: unknown): InputDocEvent {
  const event = String(value ?? "full");
  if ((INPUT_DOC_EVENTS as readonly string[]).includes(event)) {
    return event as InputDocEvent;
  }
  return "full";
}

export function isInputInteractiveEvent(event: unknown): boolean {
  return readInputDocEvent(event) === "full";
}

export function inputEventHostClass(event: unknown): string | undefined {
  switch (readInputDocEvent(event)) {
    case "hover":
      return "component-doc__input-event-hover";
    case "active":
      return "component-doc__input-event-active";
    case "focus":
      return "component-doc__input-event-focus";
    default:
      return undefined;
  }
}

export function inputEventSnapshotHostClass(event: unknown): string | undefined {
  return isInputInteractiveEvent(event)
    ? undefined
    : "component-doc__input-event-snapshot";
}

export function inputSnapshotModelValue(
  event: InputDocEvent,
  placeholder: string,
): string {
  switch (event) {
    case "focus":
    case "active":
      return "123456";
    case "disabled":
      return placeholder;
    case "readonly":
      return "只读内容";
    default:
      return "";
  }
}

export function inputSnapshotDisabled(event: InputDocEvent): boolean {
  return event === "disabled";
}

export function inputSnapshotReadonly(event: InputDocEvent): boolean {
  return event === "readonly";
}

export function resolveInputPreviewState(
  event: InputDocEvent,
  placeholder: string,
): Pick<InputProps, "state" | "disabled" | "readOnly"> {
  if (isInputInteractiveEvent(event)) {
    return {};
  }
  if (event === "disabled") {
    return { disabled: true };
  }
  if (event === "readonly") {
    return { readOnly: true };
  }
  if (event === "active" || event === "focus") {
    return { state: "active" };
  }
  return { state: "default" };
}