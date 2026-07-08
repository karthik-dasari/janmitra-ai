export const siteConfig = {
  name: "JanMitra AI",
  title: "JanMitra AI | The AI OS for Governance",
  description:
    "Transform citizen feedback, government data, and AI intelligence into smarter decisions, faster project execution, and measurable public impact.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  ogImage: "/images/og.png",
  keywords: [
    "AI governance",
    "civic technology",
    "government SaaS",
    "citizen feedback",
    "public sector AI",
    "JanMitra",
  ],
  creator: "JanMitra AI",
} as const;

export type SiteConfig = typeof siteConfig;
