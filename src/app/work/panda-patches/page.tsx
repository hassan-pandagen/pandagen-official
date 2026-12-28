import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import type { Metadata } from "next";
import { FOUNDING_DATE, ORGANIZATION_DESCRIPTION, ORGANIZATION_PROFILES, startingPrice } from "@/data/company-facts";
import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";
import { PandaPatchesCaseStudyPreview as RedesignPandaPatchesCaseStudy } from "@/components/pages/work/panda-patches/Design";

const description = "A founder-owned WordPress store rebuilt with Next.js, a Sanity editor and custom pricing. Payments moved from Stripe to Square, the current provider.";

export const metadata: Metadata = {
    title: "Panda Patches: WordPress to Next.js Store Migration",
    description,
    openGraph: {
        title: "Panda Patches: WordPress to Next.js Store Migration",
        description,
        type: "article",
        url: "https://www.pandacodegen.com/work/panda-patches",
        images: [ogImageForPath("/work/panda-patches")],
    },
    twitter: {
        card: "summary_large_image",
        title: "Panda Patches: WordPress to Next.js Store Migration",
        description,
    },
    alternates: { canonical: "/work/panda-patches" },
};

const pageFaqs: { question: string; answer: string }[] = [
    {
        question: "How does Panda Patches use Supabase?",
        answer: `${MIGRATION_PROJECT_DETAILS.pandaPatches.supabaseScope} ${MIGRATION_PROJECT_DETAILS.pandaPatches.edgeFunctionsRecord}`,
    },
    {
        question: "Did the Panda Patches WordPress migration preserve Google search rankings?",
        answer: "Yes. Google Search Console showed no ranking losses in the first 30 days after launch. We exported indexed URLs, set up permanent redirects, carried over page titles and descriptions, updated the structured data and submitted a new sitemap to Google on launch day.",
    },
    {
        question: "Can you replace Shopify with a custom coded e-commerce store?",
        answer: `Yes. We can replace the whole store or build a custom storefront and keep Shopify for products, orders and payments. Tell us how you handle checkout, stock and fulfilment so we can price the right option. At Panda Patches we replaced WordPress and WooCommerce with a Next.js storefront connected to Sanity, Supabase and Square. ${MIGRATION_PROJECT_DETAILS.pandaPatches.paymentHistory}`,
    },
    {
        question: "How does the custom patch configurator work?",
        answer: "Customers choose the patch type, dimensions, quantity and finish, then send those details with their contact information. The team can review the specifications and quote the job before the customer pays.",
    },
    {
        question: "How much does it cost to build a custom e-commerce platform like this?",
        // 28 Dec 2026, owner: no price range for a store this size here. Prices stay as published on /pricing.
        answer: `We quote it from your scope. Panda Patches, our co-founder Imran's store, has live pricing, its own checkout, an AI patch generator, a customer portal and a staff CRM, and a store with all of that costs well above our starting prices. Yours may need far less. A small store on Shopify's or WooCommerce's own checkout starts at ${startingPrice("Starter")}, and one with a custom checkout, customer portal or order system starts at ${startingPrice("Website + operations system")}. The owner estimates the tools Panda Patches runs on at about $55 a month: about $25 for Supabase, $20 for Vercel and $10 for the AI patch generator. That's an estimate, not an accounting total.`,
    },
    {
        question: "What tools did the custom platform replace?",
        answer: "We replaced WordPress, WooCommerce, a separate CRM and several spreadsheets. The team can now follow a quote through production and payment in the same system. For a similar project, we can compare your current subscriptions and staff time with the cost of running the new setup.",
    },
    {
        question: "How long did it take to build the Panda Patches platform?",
        answer: `The initial storefront rebuild launched within 8 weeks. ${MIGRATION_PROJECT_DETAILS.pandaPatches.paymentHistory} The current storefront includes custom pricing, Sanity CMS, an AI patch generator, a customer portal and server-side conversion tracking; the current feature set should not be read as the original launch scope. The connected staff CRM is a separate application sharing the same Supabase backend.`,
    },
    // 20 Oct 2026: CIO Grid expert Q&A, published that day (company-facts GOVERNANCE "Press").
    {
        question: "Has the Panda Patches rebuild been covered in the press?",
        answer: "Yes. In CIO Grid’s article \"How IT Leaders Decide When to Modernize Aging Systems\" on 20 October 2026, Hassan Jamal described the turning point at our co-founder Imran’s store. Staff were handling quotes, order updates and customer messages in email and spreadsheets outside the website. That daily workaround helped us decide what to bring into the new system.",
    },
];

const caseStudySchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "@id": "https://www.pandacodegen.com/work/panda-patches#article",
            "headline": "Panda Patches: WordPress to Next.js Store Migration",
            "description": description,
            "image": ogImageUrlForPath("/work/panda-patches"),
            "datePublished": "2026-03-04T00:00:00Z",
            "dateModified": MIGRATION_PROJECT_DETAILS.pandaPatches.contentUpdatedOn,
            "articleSection": "Case Study",
            "inLanguage": "en-US",
            "wordCount": 2100,
            "about": [
                { "@type": "Thing", "name": "WordPress to Next.js Migration" },
                { "@type": "Thing", "name": "SEO Preservation During Migration" },
                { "@type": "Thing", "name": "Headless Commerce Architecture" },
                { "@type": "Thing", "name": "Real-Time Pricing Engine" },
                { "@type": "Thing", "name": "Sanity CMS" },
                { "@type": "Thing", "name": "Supabase" },
                { "@type": "Thing", "name": "Square" }
            ],
            "author": {
                "@type": "Person",
                "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
                "name": "Hassan Jamal",
                "jobTitle": "Lead Full-Stack Engineer",
                "url": "https://www.pandacodegen.com/about/hassan",
                "image": { "@type": "ImageObject", "url": "https://www.pandacodegen.com/team/hassan.png", "width": 400, "height": 400 },
                "sameAs": ["https://www.linkedin.com/in/hassan-jamal-713ba6228/"]
            },
            "publisher": {
                "@type": "Organization",
                "@id": "https://www.pandacodegen.com/#organization",
                "name": "PandaCodeGen",
                "url": "https://www.pandacodegen.com",
                "logo": { "@type": "ImageObject", "url": "https://www.pandacodegen.com/logo.png", "width": 655, "height": 113 }
            },
            "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": "https://www.pandacodegen.com/work/panda-patches"
            },
            "keywords": [
                "wordpress to nextjs migration",
                "seo preservation wordpress migration",
                "zero google ranking drops migration",
                "headless commerce case study",
                "next.js sanity supabase square",
                "real-time pricing calculator",
                "ai patch generator",
                "square checkout bnpl afterpay",
                "custom e-commerce development",
                "3 year old wordpress migration",
                "custom ops platform",
                "replace wordpress with next.js"
            ]
        },
        {
            "@type": "WebPage",
            "@id": "https://www.pandacodegen.com/work/panda-patches#webpage",
            "url": "https://www.pandacodegen.com/work/panda-patches",
            "name": "Panda Patches Case Study | PandaCodeGen",
            "isPartOf": { "@id": "https://www.pandacodegen.com/#website" },
            "inLanguage": "en-US"
        },
        {
            "@type": "BreadcrumbList",
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.pandacodegen.com" },
                { "@type": "ListItem", "position": 2, "name": "Our Work", "item": "https://www.pandacodegen.com/work" },
                { "@type": "ListItem", "position": 3, "name": "Panda Patches", "item": "https://www.pandacodegen.com/work/panda-patches" }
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
                    "name": "Imran Raza Ladhani",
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
                "WordPress to Next.js migration",
                "Headless commerce architecture",
                "Real-time pricing engines",
                "Sanity CMS",
                "Supabase",
                "Square checkout and BNPL",
                "Server-side conversion tracking",
                "Custom ERP and operations platforms"
            ],
            "sameAs": [...ORGANIZATION_PROFILES]
        },
        // A "Product" node for the Panda Patches platform was removed on 11 Aug
        // 2026. Search Console flagged it: "Either 'offers', 'review' or
        // 'aggregateRating' should be specified".
        //
        // All three ways of satisfying that are wrong here, which is the tell that
        // the node itself was wrong:
        //   offers          - the platform is not for sale; it is a website we built
        //   review          - a self-authored review of a founder-owned property,
        //                     and Google dropped rich results for self-serving reviews
        //   aggregateRating - banned outright by this site's evidence policy, and on
        //                     an affiliated asset it is the entity liability the July
        //                     audit named first
        //
        // This page is a case study, not a product listing. The work is already
        // described by the Article node and the visible copy. Do not re-add it.
        {
            "@type": "FAQPage",
            "@id": "https://www.pandacodegen.com/work/panda-patches#faq",
            "mainEntity": pageFaqs.map((f) => ({
                "@type": "Question",
                "name": f.question,
                "acceptedAnswer": { "@type": "Answer", "text": f.answer }
            }))
        }
    ]
};

// 30 Sep 2026: this page now renders the redesign (built as /preview/work/panda-patches).
// Metadata, structured data and the FAQ list stay in this file; the FAQ list is passed
// to the design so the visible questions and the FAQPage data are one array.
export default function PandaPatchesCaseStudy() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }} />
            <RedesignPandaPatchesCaseStudy faqs={pageFaqs} />
        </>
    );
}
