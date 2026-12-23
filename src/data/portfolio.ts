import { MIGRATION_PROJECT_DETAILS } from "./migration-projects";

/** Public display data. Relationships and delivery status follow company facts. */
export type PortfolioProject = {
  name: string; label: string; relationship: "Client" | "Founder-affiliated" | "Concept";
  href: string; image?: string; description?: string; status?: "Live" | "In progress" | "In testing" | "Preview";
};
// 21 Nov 2026, Imran's decisions: labels name the kind of business (training school,
// online store, nonprofit, our own store); NorthDeck and Emblematic keep their labels.
export const portfolioProjects: PortfolioProject[] = [
  { name: "A Step Above Medical", label: "Training school: website & booking system", description: "A complete training system for course content, classes, students, payments and certificates.", relationship: "Client", status: MIGRATION_PROJECT_DETAILS.aStepAboveMedical.status, href: "/work/a-step-above-medical", image: "/work/a-step-above-medical-preview-homepage.png" },
  { name: "Panda Patches", label: "Our own store: online store & order management", description: "A live storefront connected to checkout, customer tools and the team's order-management system.", status: MIGRATION_PROJECT_DETAILS.pandaPatches.status, relationship: "Founder-affiliated", href: "/work/panda-patches", image: "/work/panda-patches.png" },
  { name: "Panda Patches CRM", label: "Custom CRM & workflow automation", description: "Our team's custom CRM for customers, orders, production and payments.", relationship: "Founder-affiliated", href: "/work/enterprise-ops", image: "/work/enterprise-ops.png" },
  { name: "NorthDeck Group", label: "Security systems", relationship: "Client", href: "/work/northdeck-group", image: "/work/northdeck-group.png" },
  { name: "Emblematic Studio", label: "Product catalogue", relationship: "Client", href: "/work/emblematic-studio", image: "/work/emblematic-studio.png" },
  { name: "MyCustomPatches", label: "Online store: moved off WordPress", relationship: "Client", href: "/work/mycustompatches", image: "/work/mycustompatches.png" },
  { name: "Ladies 4 Jesus", label: "Nonprofit: community & publishing", relationship: "Client", href: "/work/ladies-4-jesus", image: "/work/ladies-4-jesus-hero.png" },
  { name: "Saforne", label: "Leather goods store", relationship: "Client", status: "Preview", href: "/work/saforne", image: "/work/saforne.png" },
  { name: "Medical Template", label: "Medical website design", description: "A medical practice website demo with treatment pages and a clear consultation journey.", relationship: "Concept", href: "/work/medical-template", image: "/work/medical-template-hero.png" },
  { name: "House Hours", label: "Shopify storefront demo", description: "A custom storefront design with Shopify running the products, stock and cart.", relationship: "Concept", href: "/work/shopify-storefront-demo", image: "/work/shopify-storefront-demo-home.jpg" },
  { name: "Panda Publisher", label: "Author services", relationship: "Concept", href: "/work/panda-publisher", image: "/work/panda-publisher-library.png" },
  { name: "Sleek Jackets", label: "Outerwear store", relationship: "Concept", href: "/work/sleek-jackets", image: "/work/sleek-jackets-hero.png" },
];
