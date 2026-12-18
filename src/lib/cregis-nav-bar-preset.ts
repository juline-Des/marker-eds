/** Mirrors `cregisNavBarPreset.ts` + `uiTextZhCN` labels (reference default locale). */

export type CregisNavBarModulePreset = {
  label: string;
  icon: string;
  focusIcon: string;
};

export const CREGIS_NAV_BAR_MODULES: readonly CregisNavBarModulePreset[] = [
  { label: "钱包", icon: "eds-wallet", focusIcon: "eds-wallet-fill" },
  { label: "协作", icon: "eds-circulation", focusIcon: "eds-circulation-fill" },
  { label: "WaaS项目", icon: "eds-floder-favorite", focusIcon: "eds-floder-favorite-fill" },
  {
    label: "支付引擎",
    icon: "eds-global-payments",
    focusIcon: "eds-global-payments -fill",
  },
  { label: "交易记录", icon: "eds-bill", focusIcon: "eds-bill-fill" },
  {
    label: "风控",
    icon: "eds-database-safety",
    focusIcon: "eds-database-safety-fill",
  },
  {
    label: "管理",
    icon: "eds-categorization",
    focusIcon: "eds-categorization-fill",
  },
  {
    label: "应用市场",
    icon: "eds-app-ecology",
    focusIcon: "eds-app-ecology-fill",
  },
];

export const CREGIS_NAV_BAR_APP_ENTRIES: readonly CregisNavBarModulePreset[] = [
  {
    label: "Cregis Earn",
    /** Figma layer `eds-application-Remittance`; rendered SVG id `eds-application-21`. */
    icon: "eds-application-21",
    focusIcon: "eds-application-21",
  },
];

export const CREGIS_NAV_BAR_BOTTOM_UTILITIES = [
  { label: "Notice", icon: "eds-notice", focusIcon: "eds-notice-fill" },
  { label: "Earphone", icon: "eds-earphone", focusIcon: "eds-earphone-fill" },
  {
    label: "Lock",
    icon: "eds-interface-lock",
    focusIcon: "eds-interface-lock-fill",
  },
] as const;

/** EA- Cregis Earn focuses the app entry, not a primary module. */
export const CREGIS_NAV_ACTIVE_MODULE = "";
export const CREGIS_NAV_ACTIVE_APP = "Cregis Earn";