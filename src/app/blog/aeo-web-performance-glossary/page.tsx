import BlogCoverFigure from "@/components/blog/BlogCoverFigure";
import { ogImageForPath, ogImageUrlForPath } from "@/lib/seo/og";
import { ArrowRight, BookMarked, Hash } from "lucide-react";
import Link from "next/link";
import lazyLoad from "next/dynamic";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { postCrumbs } from "@/data/hubs";
import TopicUpLink from "@/components/blog/TopicUpLink";
import { BlogHighlight, BlogAuthor } from "@/components/ui/BlogStyles";
import BlogFaq from "@/components/blog/BlogFaq";
import { blogPosts } from "@/data/blog";
import type { Metadata } from "next";

export const dynamic = "force-static";

const postFAQs = blogPosts.find(p => p.id === "aeo-web-performance-glossary")?.faqs ?? [];

const RelatedPosts = lazyLoad(() => import("@/components/ui/RelatedPosts"));
const CalModalButton = lazyLoad(() => import("@/components/ui/CalModalButton"));


// Single source of truth for the term list: drives the jump-nav, the cards AND the DefinedTermSet JSON-LD.
// 15 Dec 2026: each card now renders from DEFS, so the visible definition and the structured data are
// the same text. "q" is the card heading, worded as the question people search.
const TERMS: { id: string; term: string; q: string; group: string }[] = [
  { id: "aeo", term: "AEO (Answer Engine Optimization)", q: "What is AEO (answer engine optimization)?", group: "AI Search & Answer Engines" },
  { id: "geo", term: "GEO (Generative Engine Optimization)", q: "What is GEO (generative engine optimization)?", group: "AI Search & Answer Engines" },
  { id: "ai-overviews", term: "AI Overviews & AI Mode", q: "What are AI Overviews and AI Mode?", group: "AI Search & Answer Engines" },
  { id: "query-fan-out", term: "Query fan-out", q: "What is query fan-out?", group: "AI Search & Answer Engines" },
  { id: "rag", term: "RAG (Retrieval-Augmented Generation)", q: "What is RAG (retrieval-augmented generation)?", group: "AI Search & Answer Engines" },
  { id: "ai-crawlers", term: "AI crawlers (GPTBot, ClaudeBot, PerplexityBot)", q: "What are AI crawlers?", group: "AI Search & Answer Engines" },
  { id: "semantic-triple", term: "Semantic triple", q: "What is a semantic triple?", group: "AI Search & Answer Engines" },
  { id: "speakable", term: "Speakable", q: "What is speakable markup?", group: "AI Search & Answer Engines" },
  { id: "agentic-browsing", term: "Agentic browsing", q: "What is agentic browsing?", group: "AI Search & Answer Engines" },
  { id: "llms-txt", term: "llms.txt", q: "What is llms.txt?", group: "AI Search & Answer Engines" },
  { id: "answer-first", term: "Answer-first writing", q: "What is answer-first writing?", group: "AI Search & Answer Engines" },
  { id: "csr", term: "CSR (Client-Side Rendering)", q: "What is CSR (client-side rendering)?", group: "Rendering & Crawlability" },
  { id: "ssr", term: "SSR (Server-Side Rendering)", q: "What is SSR (server-side rendering)?", group: "Rendering & Crawlability" },
  { id: "ssg", term: "SSG / Static rendering", q: "What is SSG (static site generation)?", group: "Rendering & Crawlability" },
  { id: "isr", term: "ISR (Incremental Static Regeneration)", q: "What is ISR (incremental static regeneration)?", group: "Rendering & Crawlability" },
  { id: "hydration", term: "Hydration", q: "What is hydration?", group: "Rendering & Crawlability" },
  { id: "crawlability", term: "Crawlability", q: "What is crawlability?", group: "Rendering & Crawlability" },
  { id: "schema", term: "Schema / structured data / JSON-LD", q: "What is schema markup (structured data)?", group: "Structured Data & Entities" },
  { id: "knowledge-graph", term: "Knowledge Graph & entities", q: "What is a knowledge graph, and what is an entity?", group: "Structured Data & Entities" },
  { id: "eeat", term: "E-E-A-T", q: "What is E-E-A-T?", group: "Structured Data & Entities" },
  { id: "core-web-vitals", term: "Core Web Vitals (LCP, INP, CLS)", q: "What are Core Web Vitals?", group: "Web Performance" },
  { id: "lcp", term: "LCP (Largest Contentful Paint)", q: "What is LCP (Largest Contentful Paint)?", group: "Web Performance" },
  { id: "inp", term: "INP (Interaction to Next Paint)", q: "What is INP (Interaction to Next Paint)?", group: "Web Performance" },
  { id: "cls", term: "CLS (Cumulative Layout Shift)", q: "What is CLS (Cumulative Layout Shift)?", group: "Web Performance" },
  { id: "pagespeed", term: "PageSpeed & Lighthouse", q: "What do PageSpeed Insights and Lighthouse measure?", group: "Web Performance" },
  { id: "ttfb", term: "TTFB (Time to First Byte)", q: "What is TTFB (Time to First Byte)?", group: "Web Performance" },
  { id: "redirect-301", term: "301 redirect", q: "What is a 301 redirect?", group: "Web Performance" },
];

const GROUPS = ["AI Search & Answer Engines", "Rendering & Crawlability", "Structured Data & Entities", "Web Performance"];

// Counts are derived, never typed. The hardcoded versions drifted: the Web
// Performance header said 4 while TERMS held 7, and the title said 23 while
// TERMS held 26. glossary_guard.py fails the build on the same class of drift.
const countIn = (group: string) => TERMS.filter(t => t.group === group).length;

// 15 Dec 2026: "AEO Glossary" moved to the front (the page's one real Search Console query is
// "aeo glossary of terms every seo should know") and the year dropped, since a glossary isn't
// searched by year. The H1 matches.
const PAGE_TITLE = `AEO Glossary: ${TERMS.length} AI Search & Web Performance Terms`;
const PAGE_DESCRIPTION = `What AEO means, plus ${TERMS.length} AI search, rendering, structured data and web performance terms defined in plain English, with sources.`;

// Each definition is [the one-sentence answer, the limit or detail]. Shown on the card and joined
// for the DefinedTerm JSON-LD. Third-party facts were reread on 15 Dec 2026 (see SOURCES).
const DEFS: Record<string, [string, string]> = {
  "aeo": ["AEO (answer engine optimization) is the work of writing and structuring a page so an answer engine such as ChatGPT, Claude, Perplexity or Google's AI Overviews can find it, read it and quote it.", "Google says its usual search practices still apply to its AI features. An AI tool can do three different things with your page: read it, link to it as a source, or only say your business's name. Ask which of those a report counts. Nothing here guarantees any of them."],
  "geo": ["GEO (generative engine optimization) is another name for much the same work as AEO, with the stress on showing up inside AI-written answers.", "The two labels overlap and neither is a formal standard. If a proposal lists them as separate jobs, ask what differs."],
  "ai-overviews": ["AI Overviews and AI Mode are the generative AI features in Google Search.", "Google says they're rooted in its core Search ranking and quality systems, so existing SEO practices still apply. It also says you don't need new machine-readable files, AI text files or special markup to appear in them."],
  "query-fan-out": ["Query fan-out is when an AI search system turns one question into a set of related searches, then writes one answer from what it finds.", "Google describes it as several related searches that the model runs at once. A page that covers the connected questions is more useful, but there's no fixed number of sub-queries."],
  "rag": ["RAG (retrieval-augmented generation) means a model fetches material first, then writes an answer based on what it found.", "It's how an AI product can answer about something newer than its training data. Each product uses its own sources and its own rules about citing."],
  "ai-crawlers": ["AI crawlers are the bots that fetch pages for AI products.", "They don't all do the same job. OpenAI, for example, says OAI-SearchBot is for search and GPTBot crawls content that may be used for training, so blocking one doesn't block the other. Google says not all bots can run JavaScript, so make sure your key text is in the page itself, not added later by scripts. We checked 24 web design sites on December 23, 2026: 22 had a readable robots.txt file, three of those blocked GPTBot, and one blocked OAI-SearchBot."],
  "semantic-triple": ["A semantic triple is a fact written as who, does what, to what (subject, predicate, object), such as \"PandaCodeGen builds custom Next.js websites\".", "Stating your core facts the same way across your site, your structured data and your profiles leaves less to guess at. We found no source saying the format itself helps you rank or get cited."],
  "speakable": ["Speakable is a Schema.org property that marks sections of a page as suited to being read aloud, for example by a voice assistant.", "It works by pointing to the exact part of the page in the code. Schema.org doesn't describe it as a ranking or AI citation signal."],
  "agentic-browsing": ["Agentic browsing is software using a website for a person: reading the page, clicking and filling in forms.", "Lighthouse has an experimental Agentic Browsing category that reports checks passed, such as 2 of 3. The checks cover buttons and labels an assistant can read, a page that doesn't jump around, and an llms.txt file if there is one. A site is scored only on the checks that apply to it."],
  "llms-txt": ["llms.txt is a proposed plain text (Markdown) file at the top level of a site's address that summarises selected content for AI tools.", "Google says Search ignores it, and Lighthouse only checks the file's format when one exists. It's common all the same: 17 of 24 web design sites in our December 2026 sample have one."],
  "answer-first": ["Answer-first writing states the answer at the start, then adds the evidence and the exceptions.", "It makes a page easier to read and a passage easier to lift. There's no required word count, and no pattern guarantees a citation."],
  "csr": ["CSR (client-side rendering) means the browser runs JavaScript to build some or all of the page after the first response arrives.", "Google Search runs JavaScript, but Google still recommends server-side or pre-rendering because it's faster for users and crawlers, and not all bots can run JavaScript."],
  "ssr": ["SSR (server-side rendering) means the server sends back finished HTML for the page.", "Your important content no longer depends on JavaScript running. The page still has to load without errors, allow crawlers in and be labelled correctly."],
  "ssg": ["SSG (static site generation) means pages are built into HTML before anyone asks for them.", "There's less work for the server on each visit. Speed and cost still depend on page weight, the outside scripts you load and your CDN, the network that keeps copies of your site near visitors."],
  "isr": ["ISR (incremental static regeneration) is a Next.js feature that updates static pages without rebuilding the entire site.", "Pages can refresh on a timer or on demand, and they're still served as pre-built files."],
  "hydration": ["Hydration is the moment a page's buttons and menus start working, because JavaScript has attached to the HTML the server sent.", "Heavy hydration can leave a page looking ready while taps do nothing for a moment. It's one possible cause of a poor INP, so check the diagnostics before blaming it."],
  "crawlability": ["Crawlability is whether a crawler that's allowed in can reach a URL, fetch it and get the content that matters.", "A robots.txt file (your site's rules for bots), logins, server errors and rendering problems can block it. Indexing is the next step, when Google stores the page so it can show it. A noindex tag tells Google not to list a page, but Google must still open the page to see the tag."],
  "schema": ["Schema markup is Schema.org structured data, usually added to the page as a block of code called JSON-LD, that describes what a page is about in a form machines can read.", "Google says structured data enables a search feature to be present but doesn't guarantee it will be. Google also says structured data isn't required for its generative AI search."],
  "knowledge-graph": ["A knowledge graph is a map of things, called entities, and how they relate to each other.", "Saying the same checkable facts about your business everywhere, such as your website, Google Business Profile and LinkedIn, leaves less doubt about who you are. Each product still decides which entities it recognises and which sources it trusts."],
  "eeat": ["E-E-A-T stands for experience, expertise, authoritativeness and trustworthiness, the qualities Google's guidance uses to describe helpful content.", "Google says E-E-A-T itself isn't a specific ranking factor, and that trust is the most important of the four. In practice it means real bylines, first-hand evidence and clear sources."],
  "core-web-vitals": ["Core Web Vitals are Google's three user-experience metrics: LCP for loading, INP for responsiveness and CLS for visual stability.", "Google says good Core Web Vitals align with what its core ranking systems seek to reward. Google judges them at the 75th percentile, which means at least three out of four real visits should be good, on phones and computers separately. A good score doesn't guarantee an AI tool will quote you."],
  "lcp": ["LCP (Largest Contentful Paint) is how long it takes for the biggest thing on the first screen, usually the top photo or headline, to appear.", "Good is 2.5 seconds or less."],
  "inp": ["INP (Interaction to Next Paint) is how long a page takes to visibly respond after a click, tap or key press, judged across all the interactions in a visit.", "Good is 200 milliseconds or less. INP became a Core Web Vital in 2024, replacing First Input Delay."],
  "cls": ["CLS (Cumulative Layout Shift) scores the biggest burst of content jumping around while someone uses the page.", "It's a score, not a time, and good is 0.1 or less. Images, ads and embeds without reserved space are the usual cause."],
  "pagespeed": ["PageSpeed Insights shows two things side by side: what real Chrome users experienced, and a lab test run by Lighthouse.", "A Lighthouse score is a lab result from one run. It doesn't prove every real visit passes Core Web Vitals."],
  "ttfb": ["TTFB (Time to First Byte) is the time from requesting a page until the first byte of the response arrives.", "web.dev suggests 0.8 seconds or less as a rough guide and notes that TTFB isn't a Core Web Vital. A slow one can come from the network, the cache, the application or the server, so find out which before fixing anything."],
  "redirect-301": ["A 301 is a permanent redirect from one URL to another.", "Google uses a permanent redirect as a signal that the new address should be the main (canonical) one. A safe migration also needs matching content, updated internal links and someone watching the results afterwards."],
};

// Optional example and "read more" link per term. Terms with their own post get a link, not a long card.
const EXTRA: Record<string, { example?: string; href?: string; hrefLabel?: string }> = {
  "aeo": { example: "Someone asks ChatGPT who can rebuild a slow, outdated website at a fair price. It writes a short answer and names two or three companies. AEO is the work that affects whether your page is one of the sources behind that answer.", href: "/blog/aeo-playbook-built-into-every-website", hrefLabel: "Read the AEO playbook" },
  "query-fan-out": { example: "Google's own example: \"how to fix a lawn that's full of weeds\" can fan out into searches such as \"best herbicides for lawns\"." },
  "ai-crawlers": { example: "Right-click your home page and choose \"View page source\". That's the HTML your server sent before any JavaScript ran. Anything you see in the browser but not in the source is content a crawler only gets if it runs JavaScript.", href: "/blog/lovable-site-not-showing-on-google", hrefLabel: "How to test what a crawler receives" },
  "speakable": { href: "/blog/ai-search-visibility-tracking", hrefLabel: "What tracking AI search visibility showed us" },
  "agentic-browsing": { example: "You tell an assistant to book a table for two on Friday at 8. It opens the restaurant's site, fills in the form and confirms the booking.", href: "/blog/agentic-browsing-pagespeed-score", hrefLabel: "The Lighthouse Agentic Browsing score explained" },
  "llms-txt": { href: "/blog/what-is-llms-txt", hrefLabel: "What llms.txt is, and who reads it" },
  "answer-first": { example: "Vague: \"Website speed has become increasingly important.\" Clearer: \"Measure real-user LCP, INP and CLS before choosing a speed fix. A Lighthouse score alone is a lab result.\"" },
  "csr": { example: "Compare \"View page source\" with what the browser shows. If important content appears only after JavaScript runs, test it with the search tools and crawlers you care about." },
  "hydration": { example: "A page looks ready but ignores your first tap. The visuals arrived, and the JavaScript that makes the buttons work is still catching up." },
  "crawlability": { example: "A stray noindex tag in a shared template can take many pages out of Google at once, which is why the live pages need checking, not just the code." },
  "knowledge-graph": { example: "Search a well-known company and you get a panel with its founders and headquarters. Search most small businesses and you get a list of links." },
  "core-web-vitals": { href: "/blog/core-web-vitals-explained", hrefLabel: "Core Web Vitals, fully explained" },
  "lcp": { example: "A 4 MB hero photo served at full size can fail LCP on its own, however well the rest of the page is built.", href: "/blog/core-web-vitals-explained", hrefLabel: "How LCP is measured" },
  "inp": { example: "You tap Add to cart, nothing visibly happens for half a second, so you tap again and end up with two.", href: "/blog/core-web-vitals-explained", hrefLabel: "More on INP" },
  "cls": { example: "An image without reserved space loads late and pushes the page down as you reach for a link, so you tap the wrong thing.", href: "/blog/core-web-vitals-explained", hrefLabel: "What causes layout shift" },
  "pagespeed": { href: "/blog/how-to-achieve-100-pagespeed", hrefLabel: "The 8-step guide to 90+" },
  "redirect-301": { example: "You move a page from /pricing-old to /pricing. A 301 sends visitors and crawlers to the new address.", href: "/blog/will-migrating-hurt-my-seo", hrefLabel: "Will migrating hurt my SEO?" },
};

const SOURCES: { label: string; href: string }[] = [
  { label: "Google: optimizing your website for generative AI features on Google Search", href: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" },
  { label: "Google: JavaScript SEO basics", href: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics" },
  { label: "Google: structured data guidelines", href: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies" },
  { label: "Google: redirects and Google Search", href: "https://developers.google.com/search/docs/crawling-indexing/301-redirects" },
  { label: "Google: Core Web Vitals and Search", href: "https://developers.google.com/search/docs/appearance/core-web-vitals" },
  { label: "Google: creating helpful, reliable, people-first content", href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content" },
  { label: "web.dev: Web Vitals", href: "https://web.dev/articles/vitals" },
  { label: "web.dev: Interaction to Next Paint", href: "https://web.dev/articles/inp" },
  { label: "web.dev: Cumulative Layout Shift", href: "https://web.dev/articles/cls" },
  { label: "web.dev: optimize Time to First Byte", href: "https://web.dev/articles/optimize-ttfb" },
  { label: "OpenAI: crawlers and bots", href: "https://developers.openai.com/api/docs/bots" },
  { label: "Schema.org: speakable", href: "https://schema.org/speakable" },
  { label: "Next.js: Incremental Static Regeneration", href: "https://nextjs.org/docs/app/guides/incremental-static-regeneration" },
  { label: "Chrome: Lighthouse Agentic Browsing scoring", href: "https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring" },
];

const START_HERE: [string, string, string][] = [
  ["aeo", "AEO", "getting your page used as a source when an AI tool answers a question."],
  ["ai-overviews", "AI Overviews", "the AI-written answer at the top of some Google searches."],
  ["ai-crawlers", "AI crawlers", "the programs that read your website for AI tools."],
  ["crawlability", "Crawlability", "whether those programs, and Google, can open and read your page."],
  ["answer-first", "Answer-first writing", "putting the answer in the first sentence."],
  ["schema", "Schema markup", "labels in the code that tell machines what a page is about."],
  ["core-web-vitals", "Core Web Vitals", "Google's three measures of how a page feels to use."],
  ["redirect-301", "301 redirect", "a permanent forward from an old address to a new one."],
];

const ASK_YOUR_AGENCY = [
  "Is our important content in the HTML the server sends? Show me the page source.",
  "Which crawlers do our robots rules allow, and what do the server logs show?",
  "What are our 75th-percentile LCP, INP and CLS on mobile, from real-user data?",
  "Which Google search feature is each piece of structured data for, and does it validate?",
  "Are our name, prices and core facts worded the same on the site, in structured data and on our profiles?",
  "Which AI prompts and products are we checking, on what dates, and where are the results kept?",
  "Before a migration: can I see the full old-URL to new-URL redirect map?",
  "If AEO and GEO are separate line items, what's different between them?",
];

function GroupHeader({ title, count }: { title: string; count: number }) {
  return (
    <div className="mt-16 mb-6 flex items-center gap-4">
      <h2 className="text-sm font-bold uppercase tracking-widest text-cognac shrink-0">{title}</h2>
      <span className="h-px flex-1 bg-stone-200" />
      <span className="text-xs font-medium text-stone-600 shrink-0">{count} terms</span>
    </div>
  );
}

function Term({ id, question }: { id: string; question: string }) {
  const [lead, rest] = DEFS[id];
  const { example, href, hrefLabel } = EXTRA[id] ?? {};
  return (
    <div id={id} className="scroll-mt-28 group relative bg-white border border-stone-200 rounded-2xl p-6 md:p-7 shadow-xs hover:border-cognac/40 hover:shadow-md transition-all duration-300">
      <span aria-hidden className="absolute left-0 top-6 h-8 w-1 rounded-r bg-cognac/0 group-hover:bg-cognac/70 transition-colors duration-300" />
      <h3 className="flex items-center gap-2 text-xl md:text-2xl font-serif font-bold text-charcoal leading-tight mb-3">
        <a href={`#${id}`} className="hover:text-cognac transition-colors">{question}</a>
        <a href={`#${id}`} aria-label={`Link to ${question}`} className="opacity-0 group-hover:opacity-100 text-stone-300 hover:text-cognac transition-all">
          <Hash className="w-4 h-4" />
        </a>
      </h3>
      <p className="text-stone-600 leading-relaxed text-[15px] md:text-base"><BlogHighlight>{lead}</BlogHighlight> {rest}</p>
      {example && (
        <div className="mt-4 flex items-start gap-3 rounded-xl bg-cognac/5 border border-cognac/15 px-4 py-3">
          <span className="text-[10px] font-bold uppercase tracking-widest text-cognac shrink-0 pt-1">Example</span>
          <p className="text-sm text-stone-600 leading-relaxed">{example}</p>
        </div>
      )}
      {href && hrefLabel && (
        <Link href={href} className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-cognac hover:gap-2.5 transition-all">
          {hrefLabel} <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      )}
    </div>
  );
}

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/blog/aeo-web-performance-glossary" },
  keywords: [
    "aeo glossary", "what is aeo", "aeo meaning", "geo vs aeo", "what is answer engine optimization", "csr vs ssr",
    "core web vitals explained",
    "query fan out",
    "ai crawlers gptbot claudebot",
    "semantic triples seo",
    "web performance glossary", "ai search glossary",
  ],
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: "article",
    publishedTime: "2026-07-16",
    modifiedTime: "2026-12-23",
    authors: ["Hassan Jamal"],
    url: "https://www.pandacodegen.com/blog/aeo-web-performance-glossary",
    images: [ogImageForPath("/blog/aeo-web-performance-glossary")],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://www.pandacodegen.com/blog/aeo-web-performance-glossary#article",
      "headline": PAGE_TITLE,
      "description": PAGE_DESCRIPTION,
      "image": ogImageUrlForPath("/blog/aeo-web-performance-glossary"),
      "datePublished": "2026-07-16T00:00:00-05:00",
      "dateModified": "2026-12-23T00:00:00-05:00",
      "citation": SOURCES.map(src => src.href),
      "author": {
        "@type": "Person",
        "@id": "https://www.pandacodegen.com/#/schema/person/hassan",
        "name": "Hassan Jamal",
        "jobTitle": "Co-founder and Lead Engineer",
                "url": "https://www.pandacodegen.com/about/hassan",
                "image": { "@type": "ImageObject", "url": "https://www.pandacodegen.com/team/hassan.png", "width": 400, "height": 400 },
                "knowsAbout": ["Answer engine optimization", "Structured data", "Technical SEO", "AI crawlers"],
        "sameAs": ["https://www.linkedin.com/in/hassan-jamal-713ba6228/", "https://github.com/hassan-pandagen"]
      },
      "publisher": {
        "@type": "Organization",
        "@id": "https://www.pandacodegen.com/#organization",
        "name": "PandaCodeGen",
        "url": "https://www.pandacodegen.com",
        "logo": { "@type": "ImageObject", "url": "https://www.pandacodegen.com/logo.png", "width": 655, "height": 113 }
      },
      "mainEntityOfPage": { "@type": "WebPage", "@id": "https://www.pandacodegen.com/blog/aeo-web-performance-glossary#webpage" },
      "articleSection": "AEO",
      "inLanguage": "en-US",
            "wordCount": 2800,
            "timeRequired": "PT12M",
      "about": [
        { "@type": "Thing", "name": "Answer Engine Optimization" },
        { "@type": "Thing", "name": "Web Performance", "sameAs": ["https://en.wikipedia.org/wiki/Web_performance"] },
        { "@type": "Thing", "name": "Structured Data", "sameAs": ["https://schema.org/"] },
        { "@type": "Thing", "name": "Search Indexing", "sameAs": ["https://en.wikipedia.org/wiki/Search_engine_indexing"] }
      ],
      "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", "h2", "[data-speakable='true']"] }
    },
    {
      "@type": "DefinedTermSet",
      "@id": "https://www.pandacodegen.com/blog/aeo-web-performance-glossary#termset",
      "name": "AEO Glossary",
      "hasDefinedTerm": TERMS.map(t => ({
        "@type": "DefinedTerm",
        "@id": `https://www.pandacodegen.com/blog/aeo-web-performance-glossary#${t.id}`,
        "name": t.term,
        "description": DEFS[t.id].join(" "),
        "inDefinedTermSet": "https://www.pandacodegen.com/blog/aeo-web-performance-glossary#termset"
      }))
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.pandacodegen.com/blog/aeo-web-performance-glossary#faq",
      "mainEntity": postFAQs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
      }))
    },
    {
      "@type": "WebPage",
      "@id": "https://www.pandacodegen.com/blog/aeo-web-performance-glossary#webpage",
      "url": "https://www.pandacodegen.com/blog/aeo-web-performance-glossary",
      "name": PAGE_TITLE,
      "description": PAGE_DESCRIPTION,
      "isPartOf": { "@id": "https://www.pandacodegen.com/#website" },
      "datePublished": "2026-07-16T00:00:00-05:00",
      "dateModified": "2026-12-23T00:00:00-05:00",
      "inLanguage": "en-US"
    }
  ]
};

export default function GlossaryPage() {
  return (
    <main className="bg-paper min-h-screen overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <article>
      <section className="relative pt-24 md:pt-40 pb-10 px-6">
        <div className="max-w-3xl mx-auto">
          <Breadcrumb schemaId={"https://www.pandacodegen.com/blog/aeo-web-performance-glossary#breadcrumb"} items={postCrumbs("aeo-web-performance-glossary", "AEO Glossary")} />
          <div className="mb-8">
            <div data-article-hero="split" data-article-hero-variant="nested">
              <div data-article-hero-copy>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cognac/10 text-cognac rounded-full text-xs font-semibold mb-4">
              <BookMarked className="w-3 h-3" /> Glossary
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-charcoal tracking-tight leading-[1.05] mb-5">
              AEO Glossary:{" "}
              <span className="font-serif italic text-cognac">{TERMS.length} AI Search &amp; Web Performance Terms</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-500 leading-relaxed mb-4 max-w-2xl" data-speakable="true">
              AEO (answer engine optimization) is the work of making a page easy for AI answer engines such as ChatGPT, Perplexity and Google&apos;s AI Overviews to find, read and quote. It works alongside normal SEO. This glossary defines {TERMS.length} AI search, rendering, structured data and web performance terms in plain English, with sources.
            </p>
            <p className="text-sm text-stone-500 leading-relaxed mb-6 max-w-2xl">
              AEO has other meanings elsewhere. On this page it means answer engine optimization.
            </p>
            <BlogAuthor
              postId="aeo-web-performance-glossary" published="2026-07-16"
              readTime="12 min read"
              bio="Hassan builds Next.js sites and writes about page speed and AI search."
              linkedIn="https://www.linkedin.com/in/hassan-jamal-713ba6228/"
            />
              </div>
              <div data-article-hero-screen>
            <BlogCoverFigure id="aeo-web-performance-glossary" />
              </div>
            </div>
          </div>

          {/* 23 Dec 2026: replaced the three-questions panel. The page's main search is "terms every SEO should know". */}
          <section className="mb-12 rounded-2xl bg-charcoal p-7 text-white md:p-9">
            <h2 className="mb-3 text-2xl font-bold">Eight terms to learn first</h2>
            <p className="mb-5 leading-relaxed text-stone-300">If customers find you through search or AI tools, learn these before you talk to an agency. You can check three things yourself for free: your page source, your PageSpeed Insights report and your old addresses, to see that they forward. The full list is below.</p>
            <ul className="space-y-3 leading-relaxed text-stone-200">
              {START_HERE.map(([id, term, plain]) => (
                <li key={id}><a href={`#${id}`} className="font-bold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">{term}</a>: {plain}</li>
              ))}
            </ul>
          </section>

          {/* Jump nav */}
          <nav aria-label="Glossary terms" className="mb-16 rounded-2xl border border-stone-200 bg-white p-6 md:p-7 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-widest text-stone-600 mb-5">Jump to a term</p>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
              {GROUPS.map(group => (
                <div key={group}>
                  <p className="text-xs font-bold uppercase tracking-widest text-cognac mb-2.5">{group}</p>
                  <ul className="space-y-1.5">
                    {TERMS.filter(t => t.group === group).map(t => (
                      <li key={t.id}>
                        <a href={`#${t.id}`} className="text-sm text-stone-600 hover:text-cognac hover:translate-x-0.5 inline-block transition-all">
                          {t.term}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>

          {GROUPS.map(group => (
            <div key={group}>
              <GroupHeader title={group} count={countIn(group)} />
              <div className="space-y-4">
                {TERMS.filter(t => t.group === group).map(t => (
                  <Term key={t.id} id={t.id} question={t.q} />
                ))}
              </div>
            </div>
          ))}

          <section className="mt-16 rounded-2xl border border-stone-200 bg-white p-6 md:p-7">
            <h2 className="text-xl font-serif font-bold text-charcoal mb-3">Questions to ask your agency</h2>
            <p className="text-sm text-stone-500 leading-relaxed mb-4">
              If someone runs your site or your SEO, these are the questions the terms above let you ask.
            </p>
            <ul className="space-y-2 text-[15px] text-stone-600 list-disc pl-5">
              {ASK_YOUR_AGENCY.map(item => <li key={item}>{item}</li>)}
            </ul>
            <p className="text-sm text-stone-500 leading-relaxed mt-4">
              For accessibility terms, see our{" "}
              <Link href="/blog/web-accessibility-glossary" className="font-semibold text-cognac underline decoration-cognac/30 underline-offset-4 hover:decoration-cognac">web accessibility glossary</Link>.
            </p>
          </section>

          {/* Bottom CTA: the page's one offer */}
          <div className="bg-stone-50 border border-stone-200 rounded-lg p-8 mt-10 text-center">
            <h3 className="text-xl font-bold text-charcoal mb-2">Not sure which of these your site is failing?</h3>
            <p className="text-stone-500 text-sm mb-6">
              Send us your URL and what you&apos;re on now. We&apos;ll tell you which access, rendering and performance checks apply to your site, and what each test can and can&apos;t show.
            </p>
            <CalModalButton className="inline-flex items-center gap-2 px-6 py-3 bg-charcoal text-white font-bold rounded-full text-sm hover:bg-stone-800 transition-colors">
              Book a 15-min call <ArrowRight className="w-4 h-4" />
            </CalModalButton>
          </div>

          <section className="mt-10 rounded-2xl border border-stone-200 bg-white p-6 md:p-7">
            <h2 className="text-xl font-serif font-bold text-charcoal mb-3">Primary references checked December 15, 2026</h2>
            <p className="text-sm text-stone-500 leading-relaxed mb-4">
              Product behaviour changes. These pages support the definitions above; recheck them before relying on a definition in a proposal or an audit.
              Our own count of 24 web design sites (December 23, 2026) is in{" "}
              <a className="text-cognac underline underline-offset-4" href="https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets/ai-crawler-access-2026-12" target="_blank" rel="noreferrer">our public data</a>, with the site names removed.
            </p>
            <ul className="space-y-2 text-sm">
              {SOURCES.map(src => (
                <li key={src.href}><a className="text-cognac underline underline-offset-4" href={src.href} target="_blank" rel="noreferrer">{src.label}</a></li>
              ))}
            </ul>
          </section>

          {postFAQs.length > 0 && <BlogFaq faqs={postFAQs} />}

          <TopicUpLink postId="aeo-web-performance-glossary" />

          <RelatedPosts currentPostId="aeo-web-performance-glossary" />
        </div>
      </section>
      </article>

    </main>
  );
}
