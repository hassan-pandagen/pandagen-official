import { FOUNDING_DATE, ORGANIZATION_DESCRIPTION } from "@/data/company-facts";
import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import type { Metadata } from "next";
import { EnterpriseOpsCaseStudyPreview as RedesignEnterpriseOpsCaseStudy } from "@/components/pages/work/enterprise-ops/Design";

// 30 Sep 2026: "26 Edge Functions" and "86 tracked migrations" were typed into
// this file in six places and went stale when the CRM grew to 36 and 191, and
// a "3 roles" line contradicted the page's own 7. The figure tiles below
// already read the registry; the prose now reads it too.
const PAGE_TITLE = "Custom CRM Development: Panda Patches Case Study";
const PAGE_DESCRIPTION = "A custom CRM built for our Panda Patches team to manage customers, orders, production, payments and reports, with workflow automation and role-based access.";

export const metadata: Metadata = {
    title: { absolute: `${PAGE_TITLE} | PandaCodeGen` },
    description: PAGE_DESCRIPTION,
    openGraph: {
        title: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        type: "article",
        url: "https://www.pandacodegen.com/work/enterprise-ops",
        images: [ogImageForPath("/work/enterprise-ops")],
    },
    twitter: {
        card: "summary_large_image",
        title: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
    },
    alternates: { canonical: "/work/enterprise-ops" },
};

const pageFaqs: { question: string; answer: string }[] = [
    {
        question: "What can a custom CRM help our team manage?",
        answer: "Your team can follow one job from enquiry to payment. For Panda Patches, we connected quotes, orders, production, attendance and reporting. The system also calculates wholesale prices, sends invoices and follows up on deliveries.",
    },
    {
        question: "Can you build a CRM around our existing workflow?",
        answer: "Yes. Show us one recent order, who handled it and where someone had to copy details between tools. We’ll map the steps and agree which ones to automate first. Your proposal covers access permissions, existing records, connections to other tools and how you’ll test the system.",
    },
    {
        question: "Should we build a custom CRM or customise the one we already use?",
        answer: "Start with what your current CRM already does well. A focused integration or automation may solve the problem without replacing it. A custom build is worth considering when essential workflows or permissions do not fit the existing system. We compare the work involved, data migration, running costs and ongoing support before recommending a scope.",
    },
    {
        question: "How much does it cost to replace Google Sheets with a custom business dashboard?",
        answer: "We price the dashboard around who needs access, how much data needs moving and which jobs you want to automate. Send us the column headings from a typical sheet and a report you prepare by hand, with private details removed. We can use those to quote a first version.",
    },
    {
        question: "What is role-based access control (RBAC) and why does a small business need it?",
        answer: "RBAC means each user only sees the data their role requires. In this platform: ADMIN sees full financials and all agents; SALES sees their own pipeline only; PRODUCTION sees pending orders with no financial data. We enforce this at two layers, application logic AND Supabase Row-Level Security policies at the database level, so ordinary API requests are evaluated against the applicable user policies. Privileged service-role or database access can bypass RLS and must be protected separately.",
    },
    {
        question: "How long did it take to build the Panda Patches CRM?",
        answer: "We started building the CRM in November 2025 and continue to add features as the store grows. The team now manages orders, Square payments, attendance and profit reports in one place, with different access for sales, production and management. " + MIGRATION_PROJECT_DETAILS.pandaPatches.edgeFunctionsRecord,
    },
];

const caseStudySchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": "https://www.pandacodegen.com/work/enterprise-ops#article",
            "headline": PAGE_TITLE,
            "description": PAGE_DESCRIPTION,
            "image": ogImageUrlForPath("/work/enterprise-ops"),
            "datePublished": "2026-03-04T00:00:00Z",
            "dateModified": MIGRATION_PROJECT_DETAILS.enterpriseOps.contentUpdatedOn,
            "author": {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                "name": "Hassan Jamal",
                "url": "https://www.pandacodegen.com/about/hassan"
            },
            "publisher": {
                "@type": "Organization",
                "@id": "https://www.pandacodegen.com/#organization",
                "name": "PandaCodeGen"
            },
            "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": "https://www.pandacodegen.com/work/enterprise-ops"
            },
                        "citation": [{ "@type": "CreativeWork", "name": "Supabase Row Level Security and privileged access", "url": "https://supabase.com/docs/guides/database/postgres/row-level-security" }],
            "keywords": [
                "custom business dashboard",
                "custom CRM development",
                "CRM workflow automation",
                "supabase crm",
                "role-based access control",
                "real-time order tracking",
                "custom erp alternative",
                "employee attendance system",
                "business intelligence platform",
                "replace spreadsheets custom software"
            ]
        },
        {
            "@type": "WebPage",
            "@id": "https://www.pandacodegen.com/work/enterprise-ops#webpage",
            "url": "https://www.pandacodegen.com/work/enterprise-ops",
            "name": `${PAGE_TITLE} | PandaCodeGen`,
            "isPartOf": { "@id": "https://www.pandacodegen.com/#website" },
            "inLanguage": "en-US"
        },
        {
            "@type": "BreadcrumbList",
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.pandacodegen.com" },
                { "@type": "ListItem", "position": 2, "name": "Our Work", "item": "https://www.pandacodegen.com/work" },
                { "@type": "ListItem", "position": 3, "name": "Panda Patches CRM", "item": "https://www.pandacodegen.com/work/enterprise-ops" }
            ]
        },
        {
            "@type": "Organization",
            "@id": "https://www.pandacodegen.com/#organization",
            "name": "PandaCodeGen",
            "alternateName": "Panda Code Gen",
            "url": "https://www.pandacodegen.com",
            "logo": { "@type": "ImageObject", "url": "https://www.pandacodegen.com/logo.png", "width": 655, "height": 113 },
            "description": ORGANIZATION_DESCRIPTION,
            "email": "info@pandacodegen.com",
            "foundingDate": FOUNDING_DATE,
            "areaServed": "Worldwide",
            "address": {
                "@type": "PostalAddress",
                "addressLocality": "Stafford",
                "addressRegion": "TX",
                "addressCountry": "US"
            },
            "founder": [
                {
                    "@type": "Person",
                    "name": "Imran Raza",
                    "jobTitle": "Co-Founder"
                },
                {
                    "@type": "Person",
                    "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                    "name": "Hassan Jamal",
                    "jobTitle": "Co-Founder & Lead Full-Stack Engineer",
                    "url": "https://www.pandacodegen.com/about/hassan"
                }
            ],
            "knowsAbout": [
                "Custom ERP and operations platforms",
                "Role-based access control (RBAC)",
                "Supabase",
                "PostgreSQL Row-Level Security (RLS)",
                "Real-time order pipelines",
                "Business intelligence and financial reporting"
            ],
            "sameAs": [
                "https://twitter.com/pandacodegen",
                "https://www.linkedin.com/company/pandacodegen",
                "https://www.linkedin.com/in/hassan-jamal-713ba6228/",
                "https://github.com/hassan-pandagen",
                "https://clutch.co/profile/panda-code-gen",
                "https://www.trustpilot.com/review/pandacodegen.com",
            ]
        },
        {
            "@type": "FAQPage",
            "@id": "https://www.pandacodegen.com/work/enterprise-ops#faq",
            "mainEntity": pageFaqs.map((f) => ({
                "@type": "Question",
                "name": f.question,
                "acceptedAnswer": { "@type": "Answer", "text": f.answer }
            }))
        }
    ]
};

// 30 Sep 2026: this page now renders the redesign (built as /preview/work/enterprise-ops).
// Metadata, structured data and the FAQ list stay in this file; the FAQ list is passed
// to the design so the visible questions and the FAQPage data are one array.
export default function EnterpriseOpsCaseStudy() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }} />
            <RedesignEnterpriseOpsCaseStudy faqs={pageFaqs} />
        </>
    );
}
