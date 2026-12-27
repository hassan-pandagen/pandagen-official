import "server-only";

import { blogPosts } from "@/data/blog";
import { hubBySlug } from "@/data/hubs";

const SITE_URL = "https://www.pandacodegen.com";
const OG_VERSION = "og-v3-2026-07-28";

export type OgContent = {
  title: string;
  label: string;
  description: string;
  path: string;
  version: string;
};

type StaticOgContent = Omit<OgContent, "path" | "version">;

const staticPages: Record<string, StaticOgContent> = {
  "/services/ai-seo": {
    title: "AI SEO & GEO Services",
    label: "Answer Engine & Generative Engine Optimization",
    description: "AI SEO, AEO and GEO services from $500/month: buyer research, agreed page improvements and AI search visibility reporting.",
  },
  "/services/backend-development": { title: "Backend Development: Supabase, Postgres & APIs", label: "Website and application development", description: "Databases, sign-in, file storage and admin screens for your business. Usually built on Supabase, or around the database you already have." },
  "/services/cms-development": { title: "CMS Website Development & Integration", label: "Website and application development", description: "CMS website development with an editor your team can use. Build with Sanity and Next.js, improve WordPress, or plan a content migration with the founders." },
  "/services/wordpress": {
    title: "WordPress Website Design & Development",
    label: "WordPress Websites",
    description: "A website your team can update, with a written quote and a live walkthrough. Work directly with the founders.",
  },
  "/": {
    title: "Websites & Business Systems",
    label: "PandaCodeGen",
    description: "Websites, customer portals and connected workflows that cut manual work, built with the founders. Code you own.",
  },
  "/about": {
    title: "The Engineers Behind the Build",
    label: "About PandaCodeGen",
    description: "Meet the founders responsible for architecture, implementation, validation, launch, and handover.",
  },
  "/about/hassan": {
    title: "Hassan Jamal",
    label: "Co-founder and Lead Engineer",
    description: "Migration engineering, performance, integrations, measurement, and production delivery at PandaCodeGen.",
  },
  "/about/imran": {
    title: "Imran Raza Ladhani",
    label: "Co-founder and Head of Marketing",
    description: "Positioning, customer journeys, and marketing direction at PandaCodeGen.",
  },
  "/ai-info": {
    title: "Facts About PandaCodeGen",
    label: "AI and Research Reference",
    description: "A factual reference for PandaCodeGen services, ownership, evidence boundaries, policies, and public claims.",
  },
  "/blog": {
    title: "Migration and Web Engineering Journal",
    label: "PandaCodeGen Journal",
    description: "Evidence-led guides to website migrations, performance, search continuity, platform cost, analytics, and ownership.",
  },
  "/contact": {
    title: "Talk to the founders",
    label: "Start a Conversation",
    description: "A new website, a better online store, or a question about what comes next. Hear directly from Hassan or Imran.",
  },
  "/cookies": {
    title: "Cookie Policy",
    label: "Privacy and Consent",
    description: "How PandaCodeGen uses cookies, analytics, advertising technology, and consent controls.",
  },
  "/editorial-policy": {
    title: "Editorial and Evidence Policy",
    label: "How We Publish",
    description: "The standards used for sourcing, first-party evidence, corrections, measurement, and commercial disclosures.",
  },
  "/manifesto": {
    title: "Build for Ownership, Not Lock-in",
    label: "PandaCodeGen Manifesto",
    description: "A practical position on source ownership, portable accounts, measurable acceptance, and maintainable delivery.",
  },
  "/partners": {
    title: "Agency Partnership Pilot",
    label: "For Agencies",
    description: "Test a scoped white-label or delivery partnership before agreeing repeat commercial terms.",
  },
  "/pricing": {
    title: "Project Scope and Pricing",
    label: "Plan the Engagement",
    description: "Compare starting scopes, payment milestones, performance acceptance, support, ownership, and change handling.",
  },
  "/privacy": {
    title: "Privacy Policy",
    label: "Privacy and Data",
    description: "How PandaCodeGen collects, uses, stores, shares, and protects information submitted through the website.",
  },
  "/security": {
    title: "Security at PandaCodeGen",
    label: "Responsible Engineering",
    description: "Public security practices, reporting guidance, application boundaries, and coordinated disclosure information.",
  },
  "/tools/website-cost-check": {
    title: "Website Cost Check",
    label: "Free connector for AI assistants",
    description: "Dated website cost data for Claude and ChatGPT: Webflow quotes against partner starting prices, platform prices, Shopify app bills.",
  },
  "/services": {
    title: "Website, Store and Software Development",
    label: "What We Build",
    description: "New website builds, redesigns and migrations, online stores and custom software, scoped in writing before work starts.",
  },
  "/services/ai-automation": {
    title: "AI Automation Agency for Small Business",
    label: "AI automation service",
    description: "AI chatbots, custom assistants and workflow automation built on your own information, by a team that runs its own.",
  },
  "/services/custom-engineering": {
    title: "Custom Web Development Agency",
    label: "Custom Engineering service",
    description: "Custom web development for portals, dashboards and internal tools. Work with the founders on data, integrations, permissions and handover.",
  },
  "/services/ecommerce": {
    title: "Shopify & WooCommerce Ecommerce Development",
    label: "Ecommerce service",
    description: "Build or improve a Shopify or WooCommerce store. Plan products, checkout and orders together, with a custom storefront where the requirements justify it.",
  },
  "/services/gohighlevel": {
    title: "GoHighLevel Website Speed & Custom Builds",
    label: "Gohighlevel service",
    description: "GHL site slow or outgrown the builder? Improve your pages, or keep GoHighLevel CRM and connect a custom site to forms, calendars and pipelines.",
  },
  "/services/squarespace": {
    title: "Squarespace Website Migration",
    label: "Squarespace service",
    description: "Improve your Squarespace site or migrate to a custom site with a Sanity editor your team can use. Plan content, commerce, scheduling and redirects.",
  },
  "/services/webflow": {
    title: "Webflow Optimization & Migration Services",
    label: "Webflow Website Help",
    description: "Assess slow pages, CMS limits, forms and integrations. Scope improvements within Webflow or a rebuild in Next.js.",
  },
  "/services/small-business-website-design": {
    title: "Small Business Website Design",
    label: "Small business websites",
    description: "WordPress or a custom site with an editor you can use, built with the founders. Price agreed in writing before work starts.",
  },
  "/services/training-business-websites": {
    title: "Training Business Websites & Booking Systems",
    label: "Training business websites",
    description: "Class registration, deposits and payments, rosters, attendance and certificates in one system, built with the founders.",
  },
  "/services/medical-website-design": {
    title: "Medical Website Design & Development",
    label: "Medical websites",
    description: "Websites for practices and medical training providers: Next.js, a Sanity editor and Supabase for logins and records.",
  },
  "/services/wix": {
    title: "Wix Website Migration",
    label: "Wix service",
    description: "Improve your Wix site or move to a custom website with a Sanity editor your team can use. Plan content, forms, integrations and URL redirects.",
  },
  "/services/shopify": {
    title: "Shopify Developer: Setup, Redesign & Speed",
    label: "Shopify service",
    description: "Shopify store setup, theme redesign, speed optimization and migration, with every old URL redirected and real orders tested.",
  },
  "/services/landing-page-design": {
    title: "Landing Page Design Services",
    label: "Landing page service",
    description: "One page for an ad, a launch or a single offer, built around one action, with the form and tracking tested before launch.",
  },
  "/services/website-takeover": {
    title: "Website Rescue and Takeover",
    label: "Website takeover",
    description: "We take over a website someone else built: get the accounts into your name, check the code, then finish it, fix it or look after it.",
  },
  "/services/website-accessibility": {
    title: "Website Accessibility Services",
    label: "Accessibility service",
    description: "We test your website with a keyboard, a screen reader and automated checks, list the problems in writing and fix them on the site you have.",
  },
  "/services/woocommerce": {
    title: "WooCommerce Development, Speed & Migration",
    label: "Woocommerce service",
    description: "Build or improve a WooCommerce storefront, or plan a migration. Compare the options for checkout, products, orders and launch before committing to a scope.",
  },
  "/services/wordpress-migration": {
    title: "WordPress Migration",
    label: "SEO-Safe Migration",
    description: "Map URLs, content, plugins, forms, analytics, editorial workflows, cutover, rollback, and ownership before launch.",
  },
  "/terms": {
    title: "Website Terms",
    label: "Terms and Conditions",
    description: "The public terms governing use of the PandaCodeGen website and its non-binding planning information.",
  },
  "/work": {
    title: "Selected Work",
    label: "PandaCodeGen Work",
    description: "Website migrations, custom storefronts and the software behind them. Explore our projects and case studies.",
  },
  "/work/enterprise-ops": {
    title: "Custom CRM Development",
    label: "Panda Patches CRM / Founder-Affiliated",
    description: "Our team's custom CRM for customers, orders, production, payments and reports, with workflow automation and role-based access.",
  },
  "/work/a-step-above-medical": {
    title: "Medical Website & Training Management System",
    label: "A Step Above Medical / Live",
    description: "A course website, content editor and team portal for classes, students, payments and certificates. Live client project.",
  },
  "/work/medical-template": {
    title: "Medical Website Design: Practice Demo",
    label: "Medical Template / Portfolio Concept",
    description: "A fictional medical practice website with treatment pages, care steps and a consultation journey. Explore the design and development demo.",
  },
  "/work/shopify-storefront-demo": {
    title: "Shopify Storefront Demo",
    label: "House Hours / Portfolio Concept",
    description: "A custom storefront design with Shopify running the products, stock and cart. A demo, not a client store.",
  },
  "/work/mycustompatches": {
    title: "MyCustomPatches Migration",
    label: "Selected Work",
    description: "An owner-confirmed website migration example with its delivery period, performance evidence, costs, and limitations labelled.",
  },
  "/work/panda-patches": {
    title: "Panda Patches",
    label: "Founder-Owned Brand",
    description: "A first-party implementation reference for commerce architecture, automation, analytics, and operating decisions.",
  },
};

function normalizePath(path: string) {
  const pathname = path.split("?")[0]?.split("#")[0] || "/";
  const withLeadingSlash = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return withLeadingSlash !== "/" ? withLeadingSlash.replace(/\/+$/, "") : "/";
}

function titleFromPath(path: string) {
  const segment = path.split("/").filter(Boolean).at(-1) || "PandaCodeGen";
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function ogContentForPath(inputPath: string): OgContent {
  const path = normalizePath(inputPath);
  const staticContent = staticPages[path];

  if (staticContent) {
    return { ...staticContent, path, version: OG_VERSION };
  }

  // Topic hubs, before the post branch: "/blog/topic/website-speed" would
  // otherwise fall through to the generic path-derived title.
  if (path.startsWith("/blog/topic/")) {
    const hub = hubBySlug(path.slice("/blog/topic/".length));
    if (hub) {
      return {
        title: hub.h1,
        label: "PandaCodeGen Journal · Topic",
        description: hub.description,
        path,
        version: OG_VERSION,
      };
    }
  }

  if (path.startsWith("/blog/")) {
    const slug = path.slice("/blog/".length);
    const post = blogPosts.find((candidate) => candidate.id === slug);

    if (post) {
      return {
        title: post.title,
        label: `PandaCodeGen Journal · ${post.category}`,
        description: post.excerpt,
        path,
        version: post.lastModified || post.date || OG_VERSION,
      };
    }
  }

  return {
    title: titleFromPath(path),
    label: "PandaCodeGen",
    description: "Custom website migration and engineering information from PandaCodeGen.",
    path,
    version: OG_VERSION,
  };
}

export function ogImageUrlForPath(path: string) {
  const content = ogContentForPath(path);
  if (content.path.startsWith("/blog/")) {
    const post = blogPosts.find((candidate) => `/blog/${candidate.id}` === content.path);
    if (post) return new URL(`/blog-covers/og/${post.id}.webp?v=20261001`, SITE_URL).toString();
  }
  const url = new URL("/og", SITE_URL);
  url.searchParams.set("path", content.path);
  url.searchParams.set("v", `${OG_VERSION}:${content.version}`);
  return url.toString();
}

function ogAltForPath(path: string) {
  const content = ogContentForPath(path);
  if (content.path.startsWith("/blog/") && blogPosts.some((post) => `/blog/${post.id}` === content.path)) {
    return `Editorial visual for ${content.title}`;
  }
  return `${content.title} | PandaCodeGen social preview`;
}

export function ogImageForPath(path: string) {
  const isBlogPost = blogPosts.some((post) => `/blog/${post.id}` === normalizePath(path));
  return {
    url: ogImageUrlForPath(path),
    width: 1200,
    height: isBlogPost ? 675 : 630,
    alt: ogAltForPath(path),
  };
}
