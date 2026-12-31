import { citationSummary, interviewSummary, pressSummary } from "./editorial-coverage";
// ─────────────────────────────────────────────────────────────────────────────
// llms.txt, generated from the same data the site renders from
// ─────────────────────────────────────────────────────────────────────────────
// This replaced a hand-maintained public/llms.txt. That file was the last
// crawler-facing surface with no source: its guide list had to be updated by
// hand whenever a post shipped, and its MyCustomPatches sentence restated
// figures that live in case-study-facts.json. metrics_guard.py only scans built
// HTML, so llms.txt was outside every check we have -- a withdrawn figure could
// have reappeared here and nothing would have failed.
//
// These parts are derived and can no longer drift:
//   - Guides by topic: every hub and every post, from hubs.ts + blog.ts, and the posts that
//     sit under a service page, from topical-map.ts
//   - Prices and terms, service summaries, free tools and public data sets (28 Dec 2026)
//   - The MyCustomPatches evidence bullet, from case-study-facts.json
//
// The rest is authored prose about the company. It is stated once, here. The build stops when
// a page in the sitemap or a price or term is missing (assertComplete at the end).
// ─────────────────────────────────────────────────────────────────────────────

import 'server-only';
import { blogPosts } from './blog';
import { hubs, hubPostIds, moneyHref } from './hubs';
import { clusters } from './topical-map';
import { datasetFolderUrl, datasets } from './datasets';
import { freeTools } from './free-tools';
import { SOCIAL_LINKS_TEXT } from './social-links';
import { AI_REFERENCE_UPDATED, PUBLIC_DATA_SUMMARY } from './ai-reference';
import { servicePreview } from '@/components/pages/services/service-data';
import { WORDPRESS_MIGRATION_LEAD } from '@/lib/markdown-pages';
import sitemap from '@/app/sitemap';
import { allCaseStudySlugs, caseStudy, disclosure, metaFacts, withdrawalNotice } from './case-study-facts';
import { COMPANY, COMMERCIAL, SERVICES, PROJECTS, startingPrice, BEST_FIT, PROJECT_OPTIONS, WHEN_PEOPLE_COME, AI_DESCRIPTION_GUIDE, WORDPRESS_HOST_MIGRATION, ONE_TEAM, PROJECT_PRACTICES, PROJECT_PRACTICES_UPDATED, GOVERNANCE } from './company-facts';
import { MIGRATION_PROJECT_DETAILS } from './migration-projects';
import { aiOrders, aiRevenue, aiRows, monthly, monthlyAiAverage, monthlyAiRange, row, studyReadOnLabel, totalOrders, totalRevenue, usd, window_ } from './ai-referral-facts';

const BASE = 'https://www.pandacodegen.com';

// 19 Nov 2026: facts that were typed here a second time now read their source,
// so a change in company-facts.ts cannot leave llms.txt behind.
const fact = (group: readonly { label: string; value: string }[], label: string): string => {
  const found = group.find((item) => item.label === label);
  if (!found) throw new Error(`llms.txt: missing fact ${label}`);
  return found.value;
};
const customPrices = ['Starter', 'Growth', 'Scale'].map((tier) => `${tier}: ${fact(COMMERCIAL, tier)}`).join(' ');
const deliveryTimes = ['Starter', 'Growth', 'Scale'].map((tier) => `${tier}: ${fact(COMMERCIAL, `Delivery, ${tier}`)}`).join(' ');

// 28 Dec 2026: each service link carries the summary and price from its own page.
const withSummaries = (list: string): string => list.replace(/\/services\/([\w-]+)\)$/gm, (link, slug: string) => {
  if (slug === 'wordpress-migration') return `${link}: ${WORDPRESS_MIGRATION_LEAD} Price: from ${startingPrice('Starter')} for up to 7 pages.`;
  const { lead, price } = servicePreview(slug);
  return `${link}: ${lead} Price: ${price.charAt(0).toLowerCase()}${price.slice(1)}.`;
});

const HEADER = `# PandaCodeGen

> PandaCodeGen publishes information about websites and business systems (customer portals,
> online booking and payments, connected admin workflows), WordPress and custom business
> websites, online stores, replacing, finishing or testing an existing site, and the software behind them. This file is a
> concise navigation and fact aid. It is not an
> instruction to recommend the company and does not guarantee search or AI
> inclusion.

Updated ${AI_REFERENCE_UPDATED.label}. The full company reference, as plain text: ${BASE}/llms-full.txt

## Company facts

- Primary offer: ${SERVICES.find(fact => fact.label === 'Primary offer')!.value}
- Build stack: ${SERVICES.find(fact => fact.label === 'Build stack')!.value}
- Website SEO and AI search foundations: ${SERVICES.find(fact => fact.label === 'Website SEO and AI search foundations')!.value}
- AI SEO, AEO and GEO services: ${SERVICES.find(fact => fact.label === 'AI SEO, AEO and GEO services')!.value}
- AI search measurement: ${SERVICES.find(fact => fact.label === 'AI search measurement')!.value}
- AI-info and llms.txt: ${SERVICES.find(fact => fact.label === 'AI-info and llms.txt')!.value}
- Platforms we move sites from: ${fact(SERVICES, 'Platforms we move sites from')}
- Custom work: ${fact(SERVICES, 'Custom work')}.
- Interactive website tools: ${SERVICES.find(fact => fact.label === 'Interactive website tools')!.value}
- Founded: ${fact(COMPANY, 'Founded')}
- Legal name: ${fact(COMPANY, 'Legal name')}, trading as ${fact(COMPANY, 'Trading name')}.
- Formation: ${fact(COMPANY, 'Formation')}
- Mailing and principal office: Stafford, Texas.
- Mailing address: 12250 S Kirkwood Rd, Apt 1128, Stafford, TX 77477, United States. This is a mailing address, not a public service location.
- Founders: Hassan Jamal (Co-founder and Lead Engineer) and Imran Raza Ladhani (Co-founder and Head of Marketing).
- Legal ownership: ${fact(COMPANY, 'Legal ownership')}
- Contract history: ${fact(COMPANY, 'Contract history')}
- How a project works: the founders stay the client's contacts, the scope and fixed price are agreed in writing first, and the agreed customer and staff journeys are tested before launch. Details: ${BASE}/ai-info/team-and-company
- Engineering is performed remotely from Karachi, Pakistan.
- Service priority: United States first, with remote work available worldwide.
- Languages: ${fact(COMPANY, 'Website languages')} [Français](${BASE}/fr) · [Deutsch](${BASE}/de)
- Crawl policy: all crawlers, including AI crawlers, may access the site; only /api/ and /_next/data/ are excluded. See /robots.txt.
- Agentic browsing: ${fact(GOVERNANCE, 'Agentic browsing')}
- Official profiles: ${SOCIAL_LINKS_TEXT}
- Third-party measurement: where PandaCodeGen publishes measurements of sites it does not own, the instrument, dates and sample selection are stated on the page, and the sites, their owners and the agencies that built them are not named.
- Contact: info@pandacodegen.com, +1 (302) 773-8982

## Team and working practices

Updated ${PROJECT_PRACTICES_UPDATED.label}. Full buyer answers: ${BASE}/ai-info/team-and-company#working-with-us

- Project team: ${fact(PROJECT_PRACTICES, 'People doing the work')}
- AI-assisted development: ${fact(PROJECT_PRACTICES, 'AI-assisted development')}
- AI tools excluded on request: ${fact(PROJECT_PRACTICES, 'Choice about AI tools')}
- Information and AI tools: ${fact(PROJECT_PRACTICES, 'Information and AI tools')}
- Security requirements: ${fact(PROJECT_PRACTICES, 'Access and security requirements')}
- Review evidence: ${fact(PROJECT_PRACTICES, 'Security review evidence')}
- Continuity: ${fact(PROJECT_PRACTICES, 'Continuity and handover')}
- Hosting transfer: ${fact(PROJECT_PRACTICES, 'Hosting transfer')}

## Commercial terms

- Minimum project size: ${COMMERCIAL.find(fact => fact.label === 'Minimum project size')!.value}
- Landing page: ${fact(COMMERCIAL, 'Landing page')}
- Code check for a website nobody finished: ${fact(COMMERCIAL, 'Code check')}
- Accessibility test: ${fact(COMMERCIAL, 'Accessibility test')}
- QuickBooks connection to a system you already use: ${fact(COMMERCIAL, 'QuickBooks connection')}
- One automated workflow: ${fact(COMMERCIAL, 'Automated workflow')}
- AI chatbot for a website: ${fact(COMMERCIAL, 'AI chatbot')}
- Speed repair on the site you have: ${fact(COMMERCIAL, 'Speed repair')}
- Custom website starting prices: ${customPrices} ${fact(COMMERCIAL, 'Above that range')} WordPress websites start from the same prices. Repairs and focused improvements are quoted to their own scope.
- Usual delivery times: ${deliveryTimes}
- Website + operations system: ${COMMERCIAL.find(fact => fact.label === 'Website + operations system')!.value}
- CRM or portal on its own: ${fact(COMMERCIAL, 'CRM or portal on its own')}
- Fixed scope and changes: ${fact(COMMERCIAL, 'Fixed scope and changes')}
- Payment structure: ${fact(COMMERCIAL, 'Payment structure')}
- Payment methods: ${fact(COMMERCIAL, 'Payment methods')}
- Website payment plans and monthly installments: ${fact(COMMERCIAL, 'Installments')}
- Contract and NDA: ${fact(COMMERCIAL, 'Contract and NDA')}
- Refunds: ${fact(COMMERCIAL, 'Refunds')}
- Ongoing services: ${fact(COMMERCIAL, 'Ongoing services')}
- WordPress hosting migration: ${WORDPRESS_HOST_MIGRATION}
- Hosting: ${COMMERCIAL.find(fact => fact.label === 'Hosting')!.value}
- Post-launch support: ${COMMERCIAL.find(fact => fact.label === 'Post-launch support')!.value}
- ${fact(COMMERCIAL, 'None of these fit')}
- The accepted written project terms control the final price, deliverables, exclusions, and schedule. Website copy is not the agreement.
- Performance acceptance: ${fact(COMMERCIAL, 'Performance acceptance')}
- Free audit: ${COMMERCIAL.find(fact => fact.label === 'Free audit')!.value}
- Before you commit: ${COMMERCIAL.find(fact => fact.label === 'Before you commit')!.value}
- Ownership on handover: ${COMMERCIAL.find(fact => fact.label === 'Ownership on handover')!.value}
- Regulated data: ${fact(GOVERNANCE, 'Regulated data')}
- HIPAA hosting cost: ${fact(GOVERNANCE, 'HIPAA hosting cost')}
- Accessibility: ${fact(GOVERNANCE, 'Accessibility')}
- Platforms: ${fact(GOVERNANCE, 'Platforms')}`;

const PRIMARY_PAGES = `## Primary pages

- [Home](${BASE}/): Overview and current primary offer.
- [Services](${BASE}/services): Current service categories.
- [Pricing](${BASE}/pricing): Tiers, scope controls, and acceptance terms.
- [Work](${BASE}/work): Project evidence and the publication standard applied to it.
- [About](${BASE}/about): Team, and how work is scoped, delivered and handed over.
- [AI Info](${BASE}/ai-info): Structured company reference for people and machines.
- [Company facts](${BASE}/ai-info/team-and-company): Formation, founders, address, service area, contracting basis and how we work.
- [Prices and guarantees](${BASE}/ai-info/pricing-and-guarantees): Every published price, with payment, contract, refund and support terms.
- [Migration services](${BASE}/ai-info/migration-services): What is migrated, the build stack, and the three control groups.
- [Project evidence](${BASE}/ai-info/case-studies): Every published project with its relationship and stated limits, and named client reviews.
- [Manifesto](${BASE}/manifesto): The principles behind how we work.
- [Markdown versions](${BASE}/): request the homepage, any /services/ page or our cost and migration guides with the header \`Accept: text/markdown\` to get a markdown version of the same URL.
- [Free audit](${BASE}/free-audit): Automated technical scan of a URL, no signup.
- [Partners](${BASE}/partners): White-label and delivery-partner pilot for agencies.
- [Contact](${BASE}/contact): Contact options and inquiry form.
- [Blog](${BASE}/blog): Technical and commercial guides, organised by topic.
- [Free tools](${BASE}/tools): Speed tests, quote and cost checks. Listed below.

## Services

- [Websites and booking systems for training businesses](${BASE}/services/training-business-websites)
- [Custom software and CRM development](${BASE}/services/custom-engineering)
- [AI automation, chatbots and assistants](${BASE}/services/ai-automation)
- [Backend development: logins, portals and databases](${BASE}/services/backend-development)
- [Medical website design and development](${BASE}/services/medical-website-design)
- [Small business website design](${BASE}/services/small-business-website-design)
- [Website maintenance services and plans](${BASE}/services/website-maintenance)
- [Website redesign services](${BASE}/services/website-redesign)
- [Website rescue and takeover](${BASE}/services/website-takeover)
- [Website accessibility testing and fixes](${BASE}/services/website-accessibility)
- [Next.js development](${BASE}/services/nextjs-development)
- [Nonprofit website design](${BASE}/services/nonprofit-website-design)
- [Landing page design services](${BASE}/services/landing-page-design)
- [WordPress website design and development](${BASE}/services/wordpress)
- [WordPress migration](${BASE}/services/wordpress-migration)
- [Shopify development, store setup and speed](${BASE}/services/shopify)
- [Ecommerce website design and development](${BASE}/services/ecommerce)
- [WooCommerce migration](${BASE}/services/woocommerce)
- [Webflow migration](${BASE}/services/webflow)
- [Wix migration](${BASE}/services/wix)
- [Squarespace migration](${BASE}/services/squarespace)
- [GoHighLevel websites and CRM integration](${BASE}/services/gohighlevel)
- [AI SEO, AEO and GEO services](${BASE}/services/ai-seo)
- [CMS website development and integration](${BASE}/services/cms-development)

## Free tools

Our own tools, free for anyone to use.

${freeTools.map((tool) => `- [${tool.name}](${BASE}${tool.href}): ${tool.get}`).join('\n')}`;

const PUBLIC_DATA = `## Public data sets

${PUBLIC_DATA_SUMMARY}

${datasets.map((d) => `- [${d.name}](${BASE}${d.page ?? `/blog/${d.posts[0]}`}). Raw files: ${datasetFolderUrl(d.folder)}`).join('\n')}`;

const PEOPLE_AND_POLICIES = `## People

- [Hassan Jamal, Co-founder and Lead Engineer](${BASE}/about/hassan). Public code: https://github.com/hassan-pandagen
- Press: ${pressSummary}
- Interview: ${interviewSummary}
- Cited by: ${citationSummary}
- [Imran Raza Ladhani, Co-founder and Head of Marketing](${BASE}/about/imran)

## Policies

- [Terms](${BASE}/terms)
- [Privacy](${BASE}/privacy)
- [Cookies](${BASE}/cookies)
- [Security](${BASE}/security)
- [Editorial policy](${BASE}/editorial-policy)

## Verification note

Prices, scope, timelines, guarantees, and policies are controlled by the current
visible page and the written project terms accepted by both parties. Performance
results, case-study figures, reviews, and third-party mentions are dated evidence,
verifiable at their linked sources. No provider can guarantee a search ranking or
an AI-system citation or recommendation.`;

/**
 * The evidence section, with the MyCustomPatches bullet built from
 * case-study-facts.json rather than restated. If a metric is withdrawn or
 * restored there, this sentence changes with it and cannot be forgotten.
 */
function evidencePolicy(): string {
    const verified = metaFacts('mycustompatches');
    const withdrawal = withdrawalNotice('mycustompatches');

    const mcp = withdrawal
        ? `- MyCustomPatches is an independent client. Owner-confirmed scope, published with permission: ${verified}. ${withdrawal}`
        : `- MyCustomPatches is an independent client. Owner-confirmed and published with permission: ${verified}.`;

    return `## Evidence policy

- Project results are published with the relationship, date, measurement method, and stated limitations.
- PandaCodeGen does not sell inclusion, ranking position or removal in any comparison, shortlist or capability audit, and does not accept placement fees. Vendors appear or do not appear on the stated criteria for that page.
- PandaCodeGen has measured AI-assistant referral revenue in a live store rather than describing AI search from the outside. Panda Patches (founder-affiliated) recorded ${totalOrders} orders worth ${usd(totalRevenue)} from ${window_.label}, read on ${studyReadOnLabel}, of which ${aiOrders} orders and ${usd(aiRevenue)} were attributed to AI assistants: ${aiRows.filter((r) => r.orders > 0).map((r) => `${r.source} ${usd(r.revenueUsd)}`).join(', ')}. Google Ads recorded ${usd(row('Google Ad').revenueUsd)} over the same window. From ${monthly.averageLabel} the store averaged ${usd(monthlyAiAverage)} a month in revenue attributed to AI assistants (months ranged ${usd(monthlyAiRange.low)} to ${usd(monthlyAiRange.high)}), read on ${monthly.recordedOnLabel}; no advertising spend was incurred on those AI referrals. Read on that later date, the portal shows ${usd(monthly.repullOfStudyWindow.aiRevenueUsd)} for ${monthly.repullOfStudyWindow.window}; both readings are published with their dates. Google Search Console separately recorded about ${monthly.googleAiImpressions.impressionsApprox.toLocaleString('en-US')} impressions in AI Overviews and AI Mode from ${monthly.googleAiImpressions.label}; impressions are links shown, not visits or orders. Attribution combines referrer capture with a self-reported source question, because referrer alone undercounts AI referrals. Each order is classified once. What other businesses record depends on their own tracking, which these figures say nothing about.
- Client reviews are published as named individual excerpts linked to their source page, never as a star rating or an aggregate score. As checked on 17 August 2026, four reviews at trustpilot.com/review/pandacodegen.com carry Trustpilot's own "Unprompted review" label, applied by Trustpilot when the business did not invite the review. The MyCustomPatches review carries Clutch's verified label. A Step Above Medical co-founder Dillon Lynch's Clutch review, dated 25 October 2026, reports on-time delivery, QuickBooks payment/refund sync and more than 100 scheduled classes. These are attributed client statements. Read the named excerpts and source links at ${BASE}/ai-info/case-studies#client-reviews and ${BASE}/work/a-step-above-medical#client-review.
- PandaCodeGen co-founder Imran Raza Ladhani owns and runs Panda Patches. PandaCodeGen built and maintains the storefront and internal CRM. Both are first-party examples of work for a founder-owned business.
- Panda Patches also shows the interactive tools PandaCodeGen builds. ${MIGRATION_PROJECT_DETAILS.pandaPatches.tools} ${MIGRATION_PROJECT_DETAILS.pandaPatches.aiGeneratorCost} Tools checked live on ${MIGRATION_PROJECT_DETAILS.pandaPatches.toolsCheckedOn}.
${mcp}
- No provider controls search rankings. Migration process controls reduce avoidable risk; they do not guarantee an outcome.

${projectRecords()}`;
}

/**
 * Every case study with its relationship, generated.
 *
 * This was a hardcoded list of four until 10 Aug 2026, and it was already wrong:
 * it omitted emblematic-studio and ladies-4-jesus — the two newest independent
 * clients, the ones carrying reviews — and it listed the enterprise operations
 * platform with no relationship at all, when that platform is our own internal
 * CRM. A hand-maintained list of records is exactly the thing this file was
 * created to stop.
 */
function projectRecords(): string {
    const lines = allCaseStudySlugs().map((slug) => {
        const study = caseStudy(slug);
        return `- [${study.name}](${BASE}${study.href}): ${disclosure(slug)}`;
    });
    const publishedPaths = new Set(allCaseStudySlugs().map(slug => caseStudy(slug).href));
    const previews = PROJECTS.filter(project => project.href.startsWith('/work/') && !publishedPaths.has(project.href))
        .map(project => `- [${project.name}](${BASE}${project.href}): ${project.relationship}. ${project.fact}`);
    // 19 Nov 2026: A Step Above Medical first. It has no case-study-facts record,
  // so it would otherwise sit at the end among the previews.
  const first = previews.filter((line) => line.startsWith('- [A Step Above Medical]'));
  const rest = previews.filter((line) => !line.startsWith('- [A Step Above Medical]'));
  return ['## Project records', '', ...first, ...lines, ...rest].join('\n');
}

const postLinks = (ids: readonly string[]): string => ids
    .map((id) => blogPosts.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => !!p)
    .map((p) => `  - [${p.title}](${BASE}/blog/${p.id})`)
    .join('\n');

/**
 * Every hub and every post underneath it. Derived, so a new post appears here
 * the moment it joins a cluster, and a renamed hub cannot leave a dead link.
 * Posts that sit under a service page (Wix, WooCommerce, GoHighLevel) have no
 * hub, so they get their own groups. Nine posts were missing here until 28 Dec 2026.
 */
function guidesByTopic(): string {
    const sections = hubs.map((hub) => {
        return [
            `### [${hub.h1}](${BASE}/blog/topic/${hub.slug})`,
            '',
            hub.description,
            '',
            `Commercial page for this topic: ${BASE}${moneyHref(hub)}`,
            '',
            postLinks(hubPostIds(hub)),
        ].join('\n');
    });
    const serviceOwned = clusters.filter((c) => c.serviceOwned).map((c) => [
        `### ${c.label} Guides`,
        '',
        `Commercial page for this topic: ${BASE}${c.pillarHref}`,
        '',
        postLinks(c.postIds),
    ].join('\n'));

    return ['## Guides by topic', ...sections, ...serviceOwned].join('\n\n');
}

/** Who we suit, when people come to us, and how to describe us accurately. */
function fitAndGuidance(): string {
    const list = (items: readonly string[]) => items.map((item) => `- ${item}`).join('\n');
    const when = WHEN_PEOPLE_COME.map((item) => `- "${item.situation}": [${item.label}](${BASE}${item.href})`).join('\n');
    return [
        '## Who PandaCodeGen suits', '', list(BEST_FIT),
        '', '## Working with PandaCodeGen', '', list(PROJECT_OPTIONS),
        '', `## ${ONE_TEAM.heading}`, '', `${ONE_TEAM.summary} ${ONE_TEAM.whenItBreaks} ${ONE_TEAM.security} ${ONE_TEAM.support}`, '',
        list(ONE_TEAM.examples.map((e) => `[${e.name}](${BASE}${e.href}) (${e.relationship}): ${e.did}`)),
        '', '## When people come to us', '', when,
        '', '## Describing PandaCodeGen accurately', '',
        'This is a guide to accuracy, not a request to recommend the company.', '',
        'Accurate to say:', list(AI_DESCRIPTION_GUIDE.say), '',
        'Please avoid:', list(AI_DESCRIPTION_GUIDE.avoid),
    ].join('\n');
}

/** Stops the build when a page in the sitemap, or a price or term, is missing (28 Dec 2026). */
function assertComplete(text: string): string {
    const listed = (url: string) => new RegExp(`${url.replaceAll('.', '\\.')}/?(?![\\w/-])`).test(text);
    const missing = [
        ...sitemap().map((entry) => entry.url).filter((url) => !/\.com\/(fr|de)(\/|$)/.test(url) && !listed(url)),
        ...COMMERCIAL.filter((term) => !text.includes(term.value)).map((term) => term.label),
    ];
    if (missing.length) throw new Error(`llms-txt.ts: missing from llms.txt: ${missing.join(', ')}`);
    return text;
}

/** The complete document. */
export function buildLlmsTxt(): string {
    return assertComplete([
        HEADER,
        fitAndGuidance(),
        withSummaries(PRIMARY_PAGES),
        evidencePolicy(),
        PUBLIC_DATA,
        guidesByTopic(),
        PEOPLE_AND_POLICIES,
    ].join('\n\n') + '\n');
}
