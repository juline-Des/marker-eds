const MOTION_CLASS_RULES: { matches: (element: Element) => boolean; hostClass: string }[] = [
  {
    matches: (element) =>
      element.classList.contains("motion-ease") && element.classList.contains("is-asym"),
    hostClass: ".motion-ease.is-asym",
  },
  {
    matches: (element) =>
      element.classList.contains("motion-ease") && element.classList.contains("is-enter-only"),
    hostClass: ".motion-ease.is-enter-only",
  },
  {
    matches: (element) =>
      element.classList.contains("motion-ease") && element.classList.contains("is-paint-fade"),
    hostClass: ".motion-ease.is-paint-fade",
  },
  {
    matches: (element) =>
      element.classList.contains("motion-ease") && element.classList.contains("is-paint"),
    hostClass: ".motion-ease.is-paint",
  },
  {
    matches: (element) =>
      element.classList.contains("motion-flotation") && element.classList.contains("is-active"),
    hostClass: ".motion-flotation.is-active",
  },
  {
    matches: (element) => element.classList.contains("motion-flotation"),
    hostClass: ".motion-flotation",
  },
  {
    matches: (element) =>
      element.classList.contains("motion-layout") && element.classList.contains("is-active"),
    hostClass: ".motion-layout.is-active",
  },
  { matches: (element) => element.classList.contains("motion-layout"), hostClass: ".motion-layout" },
  { matches: (element) => element.classList.contains("motion-deform"), hostClass: ".motion-deform" },
  { matches: (element) => element.classList.contains("motion-page"), hostClass: ".motion-page" },
  {
    matches: (element) => element.classList.contains("motion-layout-deform"),
    hostClass: ".motion-layout-deform",
  },
];

export function resolveMotionSemanticClass(element: Element): string | null {
  if (element.classList.contains("motion-none")) return ".motion-none";
  for (const rule of MOTION_CLASS_RULES) {
    if (rule.matches(element)) return rule.hostClass;
  }
  return null;
}

export function deriveInspectMotion(element: Element): string {
  if (element instanceof HTMLButtonElement && element.disabled) return "无";
  if (element instanceof HTMLInputElement && element.disabled) return "无";
  if (element.getAttribute("aria-disabled") === "true") return "无";
  return resolveMotionSemanticClass(element) ?? "无";
}
