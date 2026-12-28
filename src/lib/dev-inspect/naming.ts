/**
 * Inspect naming — work-cregis-desktop catalog DOM classes.
 * marker-eds Layout@Cregis menu uses cregis-module-menu* classes; map those
 * to the same catalog display names without editing Layout.
 */

const CATALOG_CLASS_NAMES: { className: string; displayName: string }[] = [
  { className: "eds-module-menu-item", displayName: "ModuleMenuItem" },
  { className: "eds-module-menu-group", displayName: "ModuleMenuGroup" },
  { className: "eds-module-menu-section", displayName: "ModuleMenuSection" },
  { className: "eds-module-menu-section-title", displayName: "ModuleMenuSectionTitle" },
  { className: "eds-module-menu", displayName: "ModuleMenu" },
  { className: "eds-nav-bar", displayName: "NavBar" },
  { className: "eds-button", displayName: "Button" },
  { className: "eds-icon", displayName: "Icon" },
  { className: "eds-data-list", displayName: "DataList" },
  { className: "eds-tool-bar", displayName: "ToolBar" },
  { className: "eds-layout", displayName: "Layout" },
  /** Layout@Cregis 菜单：只读外壳现用 class，对应 catalog ModuleMenuItem / ModuleMenu。 */
  { className: "cregis-module-menu-item", displayName: "ModuleMenuItem" },
  { className: "cregis-module-menu", displayName: "ModuleMenu" },
];

const TEXT_INSPECT_TAGS = new Set(["SPAN", "P", "LABEL", "EM", "STRONG", "SMALL", "TIME", "A"]);

export function formatDomTagInspectLabel(tagName: string): string {
  const lower = tagName.toLowerCase();
  if (!lower) return lower;
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export function resolveCatalogDisplayName(element: Element): string | null {
  for (const entry of CATALOG_CLASS_NAMES) {
    if (element.classList.contains(entry.className)) return entry.displayName;
  }
  return null;
}

function isTextLeaf(element: Element): boolean {
  if (!TEXT_INSPECT_TAGS.has(element.tagName)) return false;
  if (element.closest(".eds-module-menu-item, .cregis-module-menu-item, .eds-button")) {
    return false;
  }
  return [...element.childNodes].every(
    (node) => node.nodeType === Node.TEXT_NODE || (node instanceof Element && node.tagName === "BR"),
  );
}

export function resolveInspectPrimaryLabel(element: Element): string {
  const iconHost = element.closest(".eds-icon, .eds-crypto, .eds-avatar");
  if (iconHost && iconHost !== element && iconHost.contains(element)) {
    const hostName = resolveCatalogDisplayName(iconHost);
    if (hostName) return hostName;
    if (iconHost.classList.contains("eds-icon")) return "Icon";
  }
  const catalog = resolveCatalogDisplayName(element);
  if (catalog) return catalog;
  if (isTextLeaf(element)) return "Text";
  return formatDomTagInspectLabel(element.tagName);
}

export function resolveInspectNamedLayerLabel(element: Element): string | null {
  return resolveCatalogDisplayName(element);
}

export function resolveInspectAncestorName(element: Element, preview: Element): string | null {
  let node = element.parentElement;
  while (node && preview.contains(node)) {
    const label = resolveInspectNamedLayerLabel(node);
    if (label) return label;
    node = node.parentElement;
  }
  return null;
}
