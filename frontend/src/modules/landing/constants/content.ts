/** Navigation and footer structure for the marketing site. Labels are i18n keys. */

export interface NavLink {
  labelKey: "product" | "features" | "caseStudies" | "security" | "faq";
  href: string;
  active?: boolean;
}

export const NAV_LINKS: readonly NavLink[] = [
  { labelKey: "product", href: "#product", active: true },
  { labelKey: "features", href: "#features" },
  { labelKey: "caseStudies", href: "#case-studies" },
  { labelKey: "security", href: "#security" },
  { labelKey: "faq", href: "#faq" },
];

export interface FooterColumn {
  titleKey: "legal" | "ethics" | "support";
  links: readonly {
    labelKey:
      "privacyPolicy" | "termsOfService" | "aiEthicsFramework" | "accessibility" | "contactSupport";
    href: string;
  }[];
}

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    titleKey: "legal",
    links: [
      { labelKey: "privacyPolicy", href: "#privacy" },
      { labelKey: "termsOfService", href: "#terms" },
    ],
  },
  {
    titleKey: "ethics",
    links: [
      { labelKey: "aiEthicsFramework", href: "#ai-ethics" },
      { labelKey: "accessibility", href: "#accessibility" },
    ],
  },
  {
    titleKey: "support",
    links: [{ labelKey: "contactSupport", href: "#contact" }],
  },
];
