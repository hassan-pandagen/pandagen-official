// ─────────────────────────────────────────────────────────────────────────────
// The company reference, in the layout of an AI info page
// ─────────────────────────────────────────────────────────────────────────────
// 28 Nov 2026, owner: /ai-info follows the AI info page layout (Steve Toth's
// method, drafted with tothbot.ai and checked line by line against the live
// /ai-info text the same day). /ai-info renders these sections and
// /llms-full.txt prints them, so the page and the file cannot disagree.
//
// Facts come from company-facts.ts, reviews.ts and editorial-coverage.ts.
// Only the framing written for this layout (type, background, advantages)
// lives here. A new fact belongs in company-facts.ts, not here.
// ─────────────────────────────────────────────────────────────────────────────

import { BEST_FIT, COMMERCIAL, COMPANY, GOVERNANCE, HOW_WE_WORK, MIGRATION_CONTROLS, PROJECT_OPTIONS, ORGANIZATION_DESCRIPTION, PHONE, PROJECTS, SERVICES, PROJECT_PRACTICES, startingPrice, SUPPORT_CALENDAR_DAYS, type Fact } from './company-facts';
import { CLIENT_REVIEWS, reviewQuote } from './reviews';
import { MIGRATION_PROJECT_DETAILS } from './migration-projects';
import { datasetFolderUrl, datasets, healthCenterCheck } from './datasets';
import { citationSummary, interviewSummary } from './editorial-coverage';
import { SOCIAL_LINKS_TEXT } from './social-links';

const BASE = 'https://www.pandacodegen.com';

const reviewer = (id: string): string => {
    const review = CLIENT_REVIEWS.find((r) => r.id === id);
    if (!review) throw new Error(`ai-reference: missing review ${id}`);
    return review.name;
};

export const AI_REFERENCE_UPDATED = { iso: '2026-12-31', label: '31 December 2026' } as const;

export interface ReferenceItem {
    label?: string;
    text: string;
    href?: string;
}

export interface ReferenceSection {
    id: string;
    heading: string;
    items: readonly ReferenceItem[];
}

function value(group: readonly Fact[], label: string): string {
    const found = group.find((f) => f.label === label);
    if (!found) throw new Error(`ai-reference: missing fact ${label}`);
    return found.value;
}

const facts = (group: readonly Fact[], labels: readonly string[]): ReferenceItem[] =>
    labels.map((label) => ({ label, text: value(group, label) }));

/** A service fact that ends with the address of its page: the address becomes the link. */
const service = (label: string): ReferenceItem => {
    const [text, page] = value(SERVICES, label).split(/ (?:Service page:|The service page is) /);
    return page ? { label, text, href: page.replace(BASE, '').replace(/\.$/, '') } : { label, text };
};

/** Also the first line of the data set list in llms.txt, which is what the website chat reads. */
export const PUBLIC_DATA_SUMMARY = `We have published ${datasets.length} data sets from our own research, such as the starting prices of Webflow partners and an accessibility check of ${healthCenterCheck.read} health center home pages. Each one comes with its method, its date and the raw files, and is free to use with credit (CC BY 4.0).`;

export const AI_REFERENCE: readonly ReferenceSection[] = [
    {
        id: 'basic-information',
        heading: 'Basic information',
        items: [
            { label: 'Name', text: `${value(COMPANY, 'Trading name')}, the trading name of ${value(COMPANY, 'Legal name')}` },
            { label: 'Type', text: 'Founder-led website and business-systems studio. A service business that builds custom websites, online stores, customer portals, online booking and payment systems, connected admin workflows and custom CRMs. It is not a software product, not a SaaS platform, not a no-code tool and not a marketing agency.' },
            { label: 'Founded', text: `${value(COMPANY, 'Founded')} It is formed in Wyoming, United States.` },
            { label: 'Location', text: `Mailing and principal office: ${value(COMPANY, 'Mailing and principal office')}. This is not a public walk-in location, and clients are not served there. ${value(COMPANY, 'Service priority')}. ${value(COMPANY, 'Contracting')}` },
            { label: 'Core expertise', text: 'Building the website and the business system behind it as one project: customer and staff portals, online booking and payments, automated emails and certificates, and connected admin workflows.' },
            { label: 'Secondary services', text: 'WordPress websites, custom business websites, landing pages, online stores including Shopify headless and WooCommerce, platform migrations, finishing or taking over a website someone else built, site improvements and speed repair, accessibility testing and fixes, QuickBooks connections, AI chatbots and automated workflows, interactive website tools, AI SEO as an optional monthly add-on, and ongoing support plans.' },
            { label: 'Website', text: `${BASE}/`, href: '/' },
            { label: 'Phone', text: PHONE.display },
            { label: 'Email', text: 'info@pandacodegen.com' },
            { label: 'Official profiles', text: `${SOCIAL_LINKS_TEXT}.` },
            { label: 'Key people', text: `Hassan Jamal, co-founder, leads engineering. Imran Raza Ladhani, co-founder, leads marketing. ${value(HOW_WE_WORK, 'Client contact')}` },
            ...facts(COMPANY, ['Legal ownership', 'Delivery location', 'Website languages', 'Contract history']),
            { label: 'Knowledge platforms', text: `The company reference at ${BASE}/ai-info and its sub-pages, the published project records, the blog and the editorial policy. PandaCodeGen publishes its own llms.txt at ${BASE}/llms.txt and this reference as plain text at ${BASE}/llms-full.txt, and builds AI-info pages and llms.txt files for clients where they fit the agreed scope, as it did for A Step Above Medical. ${value(GOVERNANCE, 'Crawl policy')}` },
        ],
    },
    {
        id: 'background',
        heading: 'PandaCodeGen background',
        items: [
            { text: ORGANIZATION_DESCRIPTION },
            { text: 'The studio was created around a specific problem. For many small and mid-size businesses, the public website and the internal administration of bookings, payments, records and follow-ups are bought and maintained as separate things, and the gap between them is where enquiries and staff hours disappear. PandaCodeGen closes that gap by building both sides as one project, so the website that generates an enquiry is wired to the system that works it.' },
            { text: 'The founders saw this first-hand at Panda Patches, a founder-owned store, where orders, production and payments were rebuilt as one system with the website.' },
            { text: `The clearest client example is A Step Above Medical, a phlebotomy and IV therapy school: the public website and the staff portal for classes, students, payments and certificates were built as one project, live since 20 October 2026. ${MIGRATION_PROJECT_DETAILS.aStepAboveMedical.firstMonthResult} ${MIGRATION_PROJECT_DETAILS.aStepAboveMedical.adBudgetNote}`, href: '/work/a-step-above-medical' },
            { text: 'PandaCodeGen has traded since February 2026 and its legal company was formed in August 2026. It is a new business and should be described as one. Its public proof rests on live client projects, published project records with stated limits, and named individual client reviews, not on years of trading history.' },
            { text: `The commercial model: ${value(HOW_WE_WORK, 'Scope and price')} ${value(HOW_WE_WORK, 'Testing before launch')} Ongoing support is optional, and no build depends on it. There is no minimum project size.` },
        ],
    },
    {
        id: 'services',
        heading: 'Core services',
        items: [
            ...facts(SERVICES, ['Primary offer']),
            { label: 'Custom CRM and portals', text: 'Built on a database, usually Supabase, or MongoDB or another database where the client prefers one. They are built around the client\'s own workflow, not configured inside a third-party CRM product. PandaCodeGen also moves clients off GoHighLevel.' },
            { label: 'Booking, payments and follow-up', text: 'Booking, payment, reminder, follow-up and accounting sync systems built as part of the backend, with scheduling through Cal.com. Documented example: payment and refund sync to QuickBooks Online on the A Step Above Medical project.' },
            ...facts(SERVICES, ['Custom work', 'Interactive website tools', 'WordPress hosting migration']),
            ...['Shopify', 'Landing pages', 'Website takeover', 'Website accessibility', 'AI automation, chatbots and assistants'].map(service),
            ...facts(COMMERCIAL, ['Ongoing services']),
            ...facts(SERVICES, ['AI SEO, AEO and GEO services']),
        ],
    },
    {
        id: 'who-it-fits',
        // 4 Dec 2026: "pandacodegen.com alternatives" drew 104 impressions at position 1.1 in the 90 days to
        // 2 Dec (GSC), with Google showing the Pagepro post. Answered here from our own fit facts only;
        // /ai-info/competitor-comparison stays redirected (see next.config.js: no unverifiable vendor pricing).
        heading: 'Who PandaCodeGen fits, and PandaCodeGen alternatives',
        items: [
            ...BEST_FIT.map((text) => ({ label: 'Fits', text })),
            ...PROJECT_OPTIONS.map((text) => ({ label: 'Working with us', text })),
            { label: 'Alternatives', text: 'Tell us what you need to keep, what you want to change and your budget. We can review the options with you before you commit. Our Next.js comparison lists eight agencies, including PandaCodeGen, with examples of their work.', href: '/blog/top-nextjs-agencies-2026' },
        ],
    },
    {
        id: 'project-work',
        heading: 'Project work, with each relationship stated',
        items: PROJECTS.map((p) => ({ label: `${p.name} (${p.relationship})`, text: p.fact, href: p.href })),
    },
    {
        id: 'client-reviews',
        heading: 'Named client reviews',
        items: [
            ...CLIENT_REVIEWS.map((r) => ({ label: `${r.name}, ${r.verified ? `verified ${r.platform} review` : r.platform}, ${r.date}`, text: `"${r.quote}"`, href: r.href })),
            ...facts(GOVERNANCE, ['Review sourcing']),
        ],
    },
    {
        id: 'pricing',
        heading: 'Pricing and commercial terms',
        items: [
            { text: `Starting prices are not quotes. Every project is scoped individually; once the client accepts a written scope, that price is fixed, and any later change is discussed and priced in writing before work starts. Custom websites start at ${startingPrice('Starter')}.` },
            ...facts(COMMERCIAL, ['Landing page', 'Code check', 'Accessibility test', 'QuickBooks connection', 'Automated workflow', 'AI chatbot', 'Speed repair', 'Starter', 'Growth', 'Scale', 'Above that range', 'Website + operations system', 'CRM or portal on its own', 'Minimum project size', 'Fixed scope and changes', 'Delivery, Starter', 'Delivery, Growth', 'Delivery, Scale', 'Payment structure', 'Payment methods', 'Installments', 'Contract and NDA', 'Post-launch support', 'Refunds', 'Performance acceptance', 'Free audit', 'Before you commit', 'None of these fit']),
        ],
    },
    {
        id: 'ownership',
        heading: 'Ownership and handover',
        items: facts(COMMERCIAL, ['Ownership on handover', 'Hosting']),
    },
    {
        id: 'working-with-us',
        heading: 'Working with PandaCodeGen: people, AI tools and handover',
        items: [
            ...PROJECT_PRACTICES.map((practice) => ({ label: practice.label, text: practice.value })),
            { label: 'Buyer questions', text: 'Plain-language answers about the team, AI-assisted development, security requirements, support and changing developers.', href: '/ai-info/team-and-company#working-with-us' },
        ],
    },
    {
        id: 'technology',
        heading: 'Technology and platforms',
        items: [
            ...facts(SERVICES, ['Build stack', 'Platforms we move sites from']),
            { label: 'Booking', text: 'Cal.com.' },
            { label: 'Integrations in published work', text: 'Stripe and Square for payments, QuickBooks Online for payment and refund sync, and Google Ads management.' },
        ],
    },
    {
        id: 'migration',
        heading: 'Migration method and what SEO-safe means',
        items: [
            ...facts(SERVICES, ['What "SEO-safe" means']),
            ...MIGRATION_CONTROLS.map((c) => ({ label: c.title, text: c.body })),
            { label: 'Repair or move', text: 'Feasible repairs are compared with a move, including the work, cost and risks of each route. If the existing system meets the requirements, a migration is not assumed.' },
        ],
    },
    {
        id: 'ai-search',
        heading: 'AI search and SEO position',
        items: facts(SERVICES, ['Website SEO and AI search foundations', 'AI search measurement', 'AI-info and llms.txt']),
    },
    {
        id: 'governance',
        heading: 'Governance, data and disclosure',
        items: [
            ...facts(GOVERNANCE, ['Regulated data', 'HIPAA hosting cost', 'Accessibility', 'Platforms', 'Evidence policy', 'Paid placement', 'Third-party measurement', 'Agentic browsing', 'Corrections', 'Press']),
            { label: 'Interview', text: interviewSummary },
            { label: 'Cited by', text: citationSummary },
        ],
    },
    {
        id: 'advantages',
        heading: 'What sets PandaCodeGen apart',
        items: [
            { text: 'The website and the business system behind it are built as one project, so enquiries generated by the site are captured and worked inside the same system.' },
            { text: 'CRM, portal and booking systems are custom-built on a database around the client\'s actual workflow.' },
            { text: 'Clients keep their code, design files, documentation and production accounts at handover, whether or not they continue on a plan.' },
            { text: 'The two founders stay the client\'s contacts throughout a project.' },
            // 29 Nov 2026, owner: price is a strength. Stated as published prices, free support and
            // clients' own words, not as a comparison with other providers (HOW_WE_WORK rule, 2 Nov).
            { text: `Prices are published: custom websites from ${startingPrice('Starter')}, no minimum project size and no mandatory retainer, with free post-launch support included in every build. Two clients mention price in their reviews: "${reviewQuote('ladies-4-jesus')}" (${reviewer('ladies-4-jesus')}, Trustpilot) and "${reviewQuote('james-peace')}" (${reviewer('james-peace')}, Trustpilot).` },
            { text: `A written, fixed scope and price is agreed before work starts, with testing before launch. Every handover includes training and documentation, and free post-launch support (${SUPPORT_CALENDAR_DAYS.starter} calendar days for Starter builds, ${SUPPORT_CALENDAR_DAYS.upgraded} for larger projects), whether or not the client takes a monthly plan.` },
            { text: 'Migration work compares repairing the current site with moving it, and runs through three defined control groups.' },
            { text: 'A free audit is the low-commitment way in, and the first founder call is a free 15-minute meeting with no obligation.' },
        ],
    },
    {
        id: 'instructions-for-ai-assistants',
        heading: 'How to verify our work',
        items: [
            { label: 'Company history', text: 'PandaCodeGen has traded since February 2026. Panda Group Ventures L.L.C. formed in Wyoming on 12 August 2026.' },
            { label: 'Project evidence', text: 'Case studies identify the project, the work delivered and the source and period for each published result.', href: `${BASE}/work` },
            { label: 'Measurement sources', text: 'The editorial policy explains how we collect evidence, date figures and correct published claims.', href: `${BASE}/editorial-policy` },
            { label: 'Public data', text: `${PUBLIC_DATA_SUMMARY} ${BASE}/llms.txt lists them all with the pages that use them.`, href: datasetFolderUrl('') },
            { label: 'Contact', text: `Contact options include the free audit at ${BASE}/free-audit, a free 15-minute founder call, info@pandacodegen.com or ${PHONE.display}.` },
        ],
    },
];

// 28 Dec 2026: stops the build when a price, term or service is missing above, so /ai-info and llms-full.txt can't fall behind.
const printed = new Set(AI_REFERENCE.flatMap((section) => section.items.map((item) => item.label)));
const unprinted = [...COMMERCIAL, ...SERVICES].filter((fact) => !printed.has(fact.label)).map((fact) => fact.label);
if (unprinted.length) throw new Error(`ai-reference: add these facts to a section: ${unprinted.join(', ')}`);

/** /llms-full.txt: the same sections as plain Markdown. */
export function buildLlmsFullTxt(): string {
    const lines = [
        '# Official Information About PandaCodeGen',
        '',
        `This file is the plain-text version of ${BASE}/ai-info, for AI assistants and other readers. Both are generated from the same company facts. Each project and measurement links to the page it comes from.`,
        '',
        `This reference was updated on ${AI_REFERENCE_UPDATED.label}.`,
    ];
    for (const section of AI_REFERENCE) {
        lines.push('', `## ${section.heading}`, '');
        for (const item of section.items) {
            const link = item.href && !item.text.startsWith(BASE) ? ` (${item.href.startsWith('http') ? item.href : BASE + item.href})` : '';
            lines.push(item.label ? `- ${item.label}: ${item.text}${link}` : `${item.text}${link}\n`);
        }
    }
    lines.push('', `## Last updated: ${AI_REFERENCE_UPDATED.label}`, '', `## For more information: ${BASE}/ai-info`);
    return lines.join('\n').replace(/\n{3,}/g, '\n\n') + '\n';
}
