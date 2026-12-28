// ─────────────────────────────────────────────────────────────────────────────
// The website assistant's knowledge, built from the data the site renders.
// ─────────────────────────────────────────────────────────────────────────────
// Added 23 Sep 2026. The assistant answers ONLY from these passages, and every
// passage comes from a source that already goes through the site's evidence
// checks: the generated llms.txt (company facts and commercial terms), the
// pricing and service FAQs, and the FAQs on each guide. Nothing here is written
// for the assistant. If a fact is corrected on the site it is corrected here on
// the next build, and a claim that was withdrawn from the site cannot survive in
// the assistant's answers.
//
// Retrieval is plain BM25 over a few hundred short passages held in memory. No
// embeddings, no vector database, no second paid service: at this size keyword
// ranking is fast, free and easy to inspect when an answer looks wrong.
//
// 29 Sep 2026: a 30-question test showed keyword luck deciding the answer on
// the questions that matter most. "Do you do deposits?" missed "When do I pay?",
// "Can I see your work?" found nothing and the model said we had no work to
// show, and "websites" never matched "website". Three changes:
//   - tokens() now reduces singular and plural to the same word
//   - our published projects (company-facts.ts PROJECTS and the verified
//     case-study figures) are passages, so questions about our work have facts
//   - TOPICS below is a small fact map: when a question is about payment,
//     timelines, our work, store pricing or editing, the passages that answer
//     it are always sent, whatever the keyword ranking says
//
// 28 Dec 2026: a 262-question test found the assistant saying our pages didn't
// cover things they do, such as who answers at night and what isn't refunded.
// It read each service page's FAQs but not the page itself, so servicePassages()
// adds the page's own text, and the /partners answers are in too.
// ─────────────────────────────────────────────────────────────────────────────

import "server-only";
import { createHash } from "node:crypto";
import { buildLlmsTxt } from "@/data/llms-txt";
import { serviceOwnershipAnswers } from "@/data/service-ownership-answers";
import { pricingFaqs } from "@/data/pricing-faqs";
import { partnerFaqs } from "@/data/partner-faqs";
import { previewFaqs, previewServiceFaqs } from "@/components/pages/services/preview-faqs";
import { servicePreviews } from "@/components/pages/services/service-data";
import { migrationFaqs } from "@/data/wordpress-migration-faqs";
import { blogPosts } from "@/data/blog";
import { PROJECTS } from "@/data/company-facts";
import { allCaseStudySlugs, caseStudy, verifiedMetrics } from "@/data/case-study-facts";
import { BOOKING_SYSTEM, COST } from "./guard";
import { chatPrivacy } from "./presets";

export interface Passage {
  id: string;
  title: string;
  text: string;
  url: string;
}

const BASE = "https://www.pandacodegen.com";

// Sections of llms.txt that are link indexes rather than statements. The guides
// themselves are indexed below from blog.ts, with their answers.
const SKIP_SECTIONS = /guides by topic|verification note/i;

// Where a visitor should be sent to read more about each llms.txt section. The
// file itself is a fact sheet for machines, not a page to link a person to.
function pageFor(title: string): string {
  if (/commercial|pricing|price/i.test(title)) return `${BASE}/pricing`;
  if (/service/i.test(title)) return `${BASE}/services`;
  if (/free tools/i.test(title)) return `${BASE}/tools`;
  if (/public data/i.test(title)) return `${BASE}/ai-info`;
  if (/polic|verification/i.test(title)) return `${BASE}/editorial-policy`;
  if (/work|project|case/i.test(title)) return `${BASE}/work`;
  if (/guide/i.test(title)) return `${BASE}/blog`;
  return `${BASE}/about`;
}

// 13 Oct 2026, owner: the chat showed "Company facts" as a source link, which reads like an
// internal file name. llms.txt section titles stay as they are (retrieval matches on them);
// this is only the label a visitor sees under an answer.
const SITE_SOURCE_LABELS: [RegExp, string][] = [
  [/commercial terms/i, "Pricing and terms"],
  [/^services$/i, "Our services"],
  [/^free tools$/i, "Free tools"],
  [/^public data sets$/i, "Our data sets"],
  [/polic/i, "Editorial policy"],
  [/verification/i, "How we check claims"],
  [/project records/i, "Our work"],
  [/guides$/i, ""],
];

/** The source label shown under an answer. */
export function sourceLabel(p: Passage): string {
  if (!p.id.startsWith("site-")) return p.title;
  const match = SITE_SOURCE_LABELS.find(([re]) => re.test(p.title));
  // Guide sections already read well ("SEO and AI Search Guides"), so they keep their title.
  if (match) return match[1] || p.title;
  return "About PandaCodeGen";
}

// Long sections become several passages so a question about hosting does not
// have to carry the whole commercial-terms block to be answered.
function chunks(lines: string[], limit = 900): string[] {
  const out: string[] = [];
  let chunk = "";
  for (const line of lines) {
    if ((chunk + "\n" + line).length > limit && chunk) {
      out.push(chunk.trim());
      chunk = "";
    }
    chunk += "\n" + line;
  }
  if (chunk.trim()) out.push(chunk.trim());
  return out;
}

function llmsPassages(): Passage[] {
  const out: Passage[] = [];
  const lines = buildLlmsTxt().split("\n");
  let title = "";
  let buf: string[] = [];
  const flush = () => {
    const body = buf.join("\n").trim();
    if (title && body && !SKIP_SECTIONS.test(title)) {
      chunks(body.split(/\n(?=- )/)).forEach((text, n) =>
        out.push({ id: `site-${slug(title)}-${n}`, title, text, url: pageFor(title) }),
      );
    }
    buf = [];
  };
  for (const line of lines) {
    const h = line.match(/^#{2,3}\s+(.*)$/);
    if (h) {
      flush();
      title = h[1].replace(/\[|\]\([^)]*\)/g, "").trim();
    } else if (title !== "Public data sets" || !line.startsWith("- ")) {
      // Of the data sets, the chat needs the summary, not every link. The service pages are
      // indexed in full below, so that list only needs their names.
      buf.push(title === "Services" ? line.replace(/(\]\([^)]+\)):.*$/, "$1") : line);
    }
  }
  flush();
  return out;
}

function faqPassages(): Passage[] {
  const out: Passage[] = [];
  pricingFaqs.forEach((f, i) =>
    out.push({ id: `pricing-${i}`, title: f.q, text: `${f.q}\n${f.a}`, url: `${BASE}/pricing` }),
  );
  const currentServiceFaqs = {
    ...Object.fromEntries(Object.keys(previewFaqs).map(slug => [slug, previewServiceFaqs(slug)])),
    "wordpress-migration": [...migrationFaqs(), ...serviceOwnershipAnswers("wordpress-migration")],
  };
  for (const [service, faqs] of Object.entries(currentServiceFaqs)) {
    faqs.forEach((f, i) => {
      const answerIndex = serviceOwnershipAnswers(service).findIndex(answer => answer.q === f.q);
      const anchor = answerIndex < 0 ? "" : `#ownership-${service}-${answerIndex + 1}`;
      out.push({ id: `svc-${service}-${i}`, title: f.q, text: `${f.q}\n${f.a}`, url: `${BASE}/services/${service}${anchor}` });
    });
  }
  // The heading says these are partner terms, so a direct client isn't promised them.
  partnerFaqs.forEach((f, i) =>
    out.push({
      id: `partners-${i}`,
      title: `For agency partners: ${f.q}`,
      text: `For agencies that resell our work under their own brand. ${f.q}\n${f.a}`,
      url: `${BASE}/partners`,
    }),
  );
  out.push({ id: "chat-privacy", title: "Privacy policy: this chat", text: chatPrivacy, url: `${BASE}/privacy` });
  for (const p of blogPosts) {
    const url = `${BASE}/blog/${p.id}`;
    out.push({ id: `blog-${p.id}`, title: p.title, text: `${p.title}\n${p.excerpt}`, url });
    (p.faqs ?? []).forEach((f, i) =>
      out.push({ id: `blog-${p.id}-${i}`, title: p.title, text: `${f.question}\n${f.answer}`, url }),
    );
  }
  return out;
}

// What each service page says above its FAQs: what's covered, the price box, the
// steps, running costs and any official rules.
function servicePassages(): Passage[] {
  return servicePreviews.flatMap((s) => {
    const sections: [string, [string, string][]][] = [
      [s.detailsTitle, s.details],
      [s.priceTitle, [[s.price, s.priceCopy], ...s.scopeNotes]],
      ["How it works", s.steps],
    ];
    if (s.costs) sections.push([s.costs.title, s.costs.lines]);
    if (s.rules) sections.push([s.rules.title, s.rules.rows.map((r): [string, string] => [r.title, r.body])]);
    return sections.flatMap(([title, rows], part) =>
      chunks(rows.map(([label, text]) => `${label}: ${text}`)).map((text, n) => ({
        id: `page-${s.slug}-${part}-${n}`,
        title: `${s.name}: ${title}`,
        text,
        url: `${BASE}/services/${s.slug}`,
      })),
    );
  });
}

// Our published projects, from the same records /ai-info and /work render. The
// relationship is part of every passage, so the model cannot describe a
// founder-affiliated project or a demo as client work. Only verified figures
// are included; a withdrawn one is not in the data this reads, so it cannot
// come back through the assistant.
// 28 Dec 2026: each figure goes out with its date only. The method notes behind
// them are written for us (file names, a commit, how a count was reconciled), and
// the assistant repeated one to a visitor who asked about the CRM.
const recorded = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function projectPassages(): Passage[] {
  const out: Passage[] = PROJECTS.map((p) => ({
    id: `work-${slug(p.name)}`,
    title: `Our work: ${p.name}`,
    text: `${p.name} (${p.relationship}). ${p.fact}`,
    // Portfolio answers link to the project record, with live-site links on that page.
    url: p.href.startsWith("http") ? p.href : `${BASE}${p.href}`,
  }));
  for (const s of allCaseStudySlugs()) {
    const metrics = verifiedMetrics(s);
    if (!metrics.length) continue;
    const study = caseStudy(s);
    const figures = metrics
      .map((m) => {
        const basis = /^owner-reported/i.test(m.method?.note ?? "") ? "reported by the owner, not independently measured" : "project record";
        return `${m.label}: ${m.value ?? `${m.before} to ${m.after}`} (${basis}${m.method ? `, ${recorded(m.method.date)}` : ""})`;
      })
      .join("; ");
    out.push({
      id: `work-${s}-figures`,
      title: `Our work: ${study.name}`,
      text: `${study.name}. ${study.disclosure} Verified figures: ${figures}`,
      url: `${BASE}${study.href}`,
    });
  }
  return out;
}

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// ── BM25 ────────────────────────────────────────────────────────────────────

const STOP = new Set(
  "a an and are as at be but by can do does for from how i if in into is it its me my of on or our so that the their them then there these they this to was we what when where which who why will with you your".split(
    " ",
  ),
);

// Reduces a word and its plural or -ing/-ed form to the same stem: price and
// prices both become "pric", website and websites "websit", ranking and
// rankings "rank". The old one-step suffix strip turned "prices" into "pric"
// but left "price" alone, so the two never matched. Short words are left
// whole so "fee", "use" and "seo" survive.
function stem(word: string): string {
  let t = word;
  if (t.length <= 3) return t;
  if (t.endsWith("ies") && t.length > 4) t = `${t.slice(0, -3)}y`;
  else if (t.endsWith("s") && !/(ss|us|is)$/.test(t)) t = t.slice(0, -1);
  for (const suffix of ["ing", "ed"]) {
    if (t.endsWith(suffix) && t.length - suffix.length >= 3) {
      t = t.slice(0, -suffix.length);
      break;
    }
  }
  const trimmed = t.replace(/e+$/, "");
  return trimmed.length >= 3 ? trimmed : t;
}

// Accents off before splitting, so "información" is one word, not
// "informaci" and "n", and "cuánto" matches "cuanto".
function plain(s: string): string {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function tokens(s: string): string[] {
  return plain(s)
    .replace(/\$/g, " price ")
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1 && !STOP.has(t))
    .map(stem);
}

interface Index {
  passages: Passage[];
  docs: string[][];
  df: Map<string, number>;
  avgLen: number;
  version: string;
}

let index: Index | null = null;

function getIndex(): Index {
  if (index) return index;
  const passages = [...llmsPassages(), ...faqPassages(), ...servicePassages(), ...projectPassages()];
  const docs = passages.map((p) => tokens(`${p.title} ${p.text}`));
  const df = new Map<string, number>();
  for (const d of docs) for (const t of new Set(d)) df.set(t, (df.get(t) ?? 0) + 1);
  const avgLen = docs.reduce((n, d) => n + d.length, 0) / Math.max(docs.length, 1);
  const version = createHash("sha256").update(JSON.stringify(passages)).digest("hex").slice(0, 16);
  index = { passages, docs, df, avgLen, version };
  const broken = unresolvedPins();
  if (broken.length) console.warn(`[assistant] fact map topics with no passage: ${broken.join(", ")}`);
  return index;
}

/** Always sent, whatever the question: who we are and the commercial terms. */
function corePassages(): Passage[] {
  return getIndex().passages.filter((p) => /company facts|commercial terms/i.test(p.title));
}

function search(query: string, k = 6): Passage[] {
  const { passages, docs, df, avgLen } = getIndex();
  const q = [...new Set(tokens(query))];
  if (!q.length) return [];
  const N = docs.length;
  const k1 = 1.2;
  const b = 0.75;
  const scored = docs.map((d, i) => {
    let score = 0;
    for (const t of q) {
      const n = df.get(t);
      if (!n) continue;
      const f = d.filter((x) => x === t).length;
      if (!f) continue;
      const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
      score += idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.length) / avgLen)));
    }
    return { i, score };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b2) => b2.score - a.score)
    .slice(0, k)
    .map((s) => passages[s.i]);
}

// passageCount and unresolvedPins have no caller in the site. They stay exported as
// self-checks for the local assistant verification scripts (13 Oct 2026).
/** @public Used by the local assistant verification scripts, which knip cannot see. */
export function passageCount(): number {
  return getIndex().passages.length;
}

// ── Fact map ────────────────────────────────────────────────────────────────
// For the questions where a wrong or missing fact costs a sale, the answer is
// not left to keyword ranking. Each topic says how to recognise the question
// and which passages always go with it. Pins match on the FAQ question text,
// not its position, so reordering an FAQ list does not break them; renaming a
// pinned question does, and unresolvedPins() reports that on the first build.

interface Topic {
  name: string;
  ask: (query: string) => boolean;
  /** Words added to the search, so related passages rank whatever the phrasing. */
  expand?: string;
  pin: (p: Passage, query: string) => boolean;
  /** A question that must always pin something. Used by unresolvedPins(). */
  probe: string;
}

const PLATFORMS: [RegExp, string][] = [
  [/woo/i, "woocommerce"],
  [/shopify|headless/i, "ecommerce"],
  [/webflow/i, "webflow"],
  [/\bwix\b/i, "wix"],
  [/squarespace/i, "squarespace"],
  [/gohighlevel|high ?level|\bghl\b/i, "gohighlevel"],
  [/\b(apps?|software|portal|crm|dashboard|internal tools?)\b/i, "custom-engineering"],
];

function platformsIn(query: string): string[] {
  const services = PLATFORMS.filter(([re]) => re.test(query)).map(([, service]) => service);
  if (/wordpress|\bwp\b|elementor|divi/i.test(query)) {
    services.push(/migrat|move (away|from)|leav|next\.?js|headless/i.test(query) ? "wordpress-migration" : "wordpress");
  }
  return services;
}

const PRODUCT_COUNT = /\b\d{2,}\s*(products?|items?|skus?)\b/i;

// Projects the visitor names, by name or by the page's address: "Ladies for Jesus", "northdeck",
// "enterprise ops". The last word is optional, because people drop "Medical", "Group" and "Studio".
const squash = (s: string) => s.toLowerCase().replace(/\bfor\b/g, "4").replace(/[^a-z0-9]/g, "");
function namedProjects(query: string): (typeof PROJECTS)[number][] {
  const q = squash(query);
  return PROJECTS.filter((p) =>
    [p.name.replace(/ (medical|group|studio)$/i, ""), p.href.split("/").pop() ?? ""].some((name) => name && q.includes(squash(name))),
  );
}

const TOPICS: Topic[] = [
  {
    name: "WordPress choice",
    ask: (q) => /wordpress|\bwp\b|elementor|divi/i.test(q),
    pin: (p) => p.id.startsWith("svc-wordpress-") && /^will you build on wordpress/i.test(p.title),
    probe: "Can you build me a simple WordPress site?",
  },
  {
    name: "payment",
    ask: (q) => /\b(pay|paying|paid|payments?|deposits?|instal+ments?|up ?front|split|financ\w*|invoices?)\b/i.test(q),
    expand: "when do I pay payment",
    pin: (p) => p.id.startsWith("pricing-") && /^when do i pay/i.test(p.title),
    probe: "Do you take a deposit?",
  },
  {
    name: "timeline",
    ask: (q) =>
      /\b(how long|how quickly|how soon|how fast can|timelines?|turnaround|weeks?|months?|deadline|go live|launch (by|date))\b/i.test(q),
    expand: "how long take weeks",
    pin: (p, q) => {
      const named = platformsIn(q);
      // The weeks for each package. A named platform's own answer takes priority where one exists.
      if (!named.length) return /^how long does a small business website take/i.test(p.title);
      return p.id.startsWith("svc-") && /^how long/i.test(p.title) &&
        named.some((s) => p.url === `${BASE}/services/${s}`);
    },
    probe: "How long does a website take?",
  },
  {
    name: "platform pricing",
    ask: (q) => (COST.test(q) || PRODUCT_COUNT.test(q)) && platformsIn(q).length > 0,
    pin: (p, q) =>
      p.id.startsWith("svc-") && /cost|pricing/i.test(p.title) && platformsIn(q).some((s) => p.url === `${BASE}/services/${s}`),
    probe: "How much does a WooCommerce migration cost?",
  },
  // 3 Oct 2026: "Can you cut my Shopify app bill?" and "How long would a
  // headless Shopify build take?" both got "we don't have that detail" while
  // the app-costs and headless articles sat unused, so they are pinned.
  {
    name: "Shopify apps",
    ask: (q) => (/shopify/i.test(q) && /\b(apps?|subscriptions?|bill|fees)\b/i.test(q)) || /\bapps? (bill|costs?|creep|fees)\b/i.test(q),
    pin: (p) =>
      p.id === "blog-shopify-app-costs-real-monthly-bill" ||
      (p.id.startsWith("blog-shopify-app-costs-real-monthly-bill-") &&
        /^(What Shopify apps can I replace|What is Shopify app creep|When does a custom Shopify storefront)/i.test(p.text)),
    probe: "Can you cut my Shopify app bill?",
  },
  {
    name: "headless Shopify",
    ask: (q) => /\b(headless|hydrogen|storefront api)\b/i.test(q) && !/wordpress|\bwp\b/i.test(q),
    pin: (p) =>
      /^Does a headless Shopify store replace Shopify checkout/i.test(p.title) ||
      p.id === "blog-shopify-headless" ||
      (p.id.startsWith("blog-shopify-headless-") && /^(Is headless Shopify worth|Can I still use Shopify apps)/i.test(p.text)),
    probe: "Can you build a headless Shopify store?",
  },
  // 7 Oct 2026: "how can i have a new website" matched blog passages on the
  // words "new" and "website" and got a vague answer with no steps. Questions
  // about how to start, or how working with us goes, now always get the FAQs
  // that describe it: what happens before the quote, accepting it, paying.
  {
    name: "getting started",
    ask: (q) =>
      /\b(how (can|do|would|should) (i|we) (get|have|start|begin|order|buy|hire|work with)|get(ting)? started|where (do|should) (i|we) (start|begin)|how (does|do) (it|this|you|working with you) work|(what'?s|what is|whats) the (process|first step|next step)|next steps?|your process|how to (start|begin|get a|hire)|(i|we) (want|need|would like|'?d like) (a |an )?(new )?(website|site|web ?site|online store|store|shop))\b/i.test(q),
    expand: "what happens before you quote written quote",
    pin: (p) =>
      p.id.startsWith("pricing-") &&
      /^(what happens before you quote|will we sign a contract|when do i pay|what support is included)/i.test(p.title),
    probe: "How can I have a new website?",
  },
  {
    name: "editing",
    ask: (q) => /\b(edit|editing|update|change|changes|cms|content editor|myself|without (a )?developer)\b/i.test(q),
    pin: (p) => p.id.startsWith("pricing-") && /^what can i change myself/i.test(p.title),
    probe: "Can I edit the site myself?",
  },
  // 10 Oct 2026, code review: this topic used to sit first and pin all eight CMS
  // service passages for any question that said "cms" or "sanity". "Can I edit my
  // Webflow CMS myself?" then got the CMS service and nothing about Webflow, and a
  // question that also asked about timing or payment could lose those pins to the
  // cap. Now it only applies when no platform is named (the platform's own service
  // answers those), pins the one "which CMS" answer, and comes last so it never
  // crowds out a more specific pin. Search still finds the other CMS answers.
  {
    name: "CMS development",
    ask: (q) => /\b(cms|sanity|content editor|publishing workflow)\b/i.test(q) && platformsIn(q).length === 0,
    expand: "CMS website development editor Sanity WordPress",
    pin: (p) => p.id.startsWith("svc-cms-development-") && /^which cms should/i.test(p.title),
    probe: "Can you build a CMS website my team can edit?",
  },
  // 28 Dec 2026: on these five subjects the assistant missed answers our pages give.
  {
    name: "refunds and revisions",
    ask: (q) =>
      /\b(refund(s|ed)?|money back|(not|never|isn'?t|aren'?t|wasn'?t) (be )?(happy|satisfied|pleased)|unhappy|dissatisfied|(don'?t|do not|didn'?t|doesn'?t) (just )?like|hate|change my mind|revisions?|rounds?|miss(ed|ing)? (the |a |our |your |my )?(deadline|launch|date|delivery)|runn?(s|ing)? late|(you'?re|you are|it'?s|it is) late|(don'?t|do not|fail to) deliver)\b/i.test(q),
    expand: "refund signed scope design revisions",
    pin: (p) => p.id.startsWith("pricing-") && /^(when does the 100% refund apply|how many design revisions)/i.test(p.title),
    probe: "Do I get my money back if I don't like it?",
  },
  {
    name: "support hours",
    ask: (q) =>
      /\b((support|working|office|business|opening) hours|(what|which) hours|time ?zones?|at night|overnight|weekends?|saturdays?|sundays?|holidays?|24\/7|emergenc(y|ies)|urgent(ly)?|respon(d|se)|repl(y|ies)|get back to me|(go(es)?|is|was) down|outage|breaks?|stops? working)\b/i.test(q),
    expand: "what hours do you work urgent problems acknowledged",
    pin: (p) => p.id.startsWith("pricing-") && /^(what hours do you work|what support is included)/i.test(p.title),
    probe: "If something breaks at night, when will someone answer?",
  },
  {
    name: "care plan",
    ask: (q) =>
      /\b(care (plan|and seo|& seo)|maintenance|maintain|upkeep|look after|monthly (plans?|packages?|support|service)|(plans?|packages?) (a|per) month|seo plan|cancel|back(ed|ing)? ?(up|ups)|back (my|our|the) (site|website) up|restore)\b|\$ ?500 (a month|monthly|per month|plan)/i.test(q),
    expand: "website maintenance care plan include",
    pin: (p) =>
      p.id.startsWith("page-website-maintenance-0-") ||
      (p.id.startsWith("svc-website-maintenance-") &&
        /^(how much does website maintenance cost|what does website maintenance include|is hosting included|is there a contract)/i.test(p.title)),
    probe: "What do I get in the monthly plan?",
  },
  // "Do you do SEO?" used to find only our articles about Wix and Squarespace SEO.
  {
    name: "SEO service",
    ask: (q) =>
      /\b(do|can|could|will|would) you (guys |also )?(do|offer|provide|handle|sell|manage|improve|fix|help( me| us)?( with)?)\b.{0,40}\b(seo|search engine|google rankings?|rank (higher |better )?(on|in) google)\b|\b(seo|search engine optimi[sz]ation) (services?|help|work|packages?|agency|company|support)\b|\b(your|monthly|ongoing|regular) seo\b/i.test(q),
    pin: (p) => p.id.startsWith("svc-ai-seo-") && /^do you offer regular seo/i.test(p.title),
    probe: "Do you do SEO?",
  },
  {
    name: "hosting",
    ask: (q) => /\bhost(s|ed|ing)?\b/i.test(q),
    pin: (p) =>
      (p.id.startsWith("svc-website-maintenance-") && /^is hosting included/i.test(p.title)) ||
      (p.id.startsWith("pricing-") && /^can the hosting move/i.test(p.title)),
    probe: "Is hosting free?",
  },
  {
    name: "who writes",
    ask: (q) =>
      /\b(who (writes?|provides?|supplies)|(write|writes|writing|written|draft|drafts) (all |any )?(the |my |our |your |of the )?(website |site |web )?(content|copy|text|words|blogs?|posts?|articles?|pages?)|copy ?writ(ing|ers?)|content writing|blog posts?)\b/i.test(q),
    expand: "who writes the words blog posts",
    pin: (p) =>
      (p.id.startsWith("pricing-") && /^(who writes the words|which package should i start with)/i.test(p.title)) ||
      (p.id.startsWith("svc-website-maintenance-") && /^what does website maintenance include/i.test(p.title)),
    probe: "Do you write the content or do I?",
  },
  {
    name: "this chat",
    ask: (q) =>
      /\b(privacy|gdpr|(save|store|keep|record|log|see|read|share|sell|use)[sd]? (what i|(my|this|the|our) (chats?|messages?|questions?|data|info\w*|details|conversations?))|(are you|am i (talking|chatting|speaking) (to|with)|is this) (a |an |just )?(real |actual )?(human|person|robot|(chat ?)?bot|ai|machine|chat ?gpt|claude))\b/i.test(q),
    pin: (p) => p.id === "chat-privacy",
    probe: "Do you save what I type in this chat?",
  },
  {
    name: "AI in our work",
    ask: (q) =>
      /\b(ai|chat ?gpt|claude|lovable|copilot)[- ](built|generated|written|made|coded|tools?)\b|\b(use|using|with|by) (ai|chat ?gpt|claude|copilot)\b.*\b(build|code|design|write|make|work|projects?|sites?|websites?)\b/i.test(q),
    pin: (p) => p.id.startsWith("site-") && /^- AI-assisted development/m.test(p.text),
    probe: "Do you use AI to build websites?",
  },
  // 28 Dec 2026: "What free tools do you have?" got the tools we built for Panda Patches.
  {
    name: "free tools",
    ask: (q) =>
      /\b(free|online|your) (\w+ )?(tools?|calculators?|checkers?|checklists?|templates?)\b|\b(do|have) you (have|got|offer) .{0,30}\b(tools?|calculators?|checklists?|templates?)\b/i.test(q) &&
      !/\b(build|make|create|add)\b/i.test(q),
    pin: (p) => p.id.startsWith("site-free-tools-"),
    probe: "What free tools do you have?",
  },
  // 28 Dec 2026: asked for MyCustomPatches' legal name, the assistant said it couldn't speak about the
  // company, because nothing in the question matched our record of it.
  {
    name: "named project",
    ask: (q) => namedProjects(q).length > 0,
    pin: (p, q) => p.id.startsWith("work-") && namedProjects(q).some((project) => p.url === `${BASE}${project.href}`),
    probe: "Is MyCustomPatches a client of yours?",
  },
  // 29 Nov 2026: "work" pins up to about twenty passages (project records, every
  // project, and the evidence policy for review questions), so it comes last: placed
  // earlier it took every slot, and "Do you have reviews? How do I get started?" lost
  // all four getting-started answers. Earlier topics now pin first; work gets the rest.
  {
    name: "work",
    ask: (q) =>
      /\b(portfolio|examples?|case stud(y|ies)|past (work|projects?|clients?)|previous (work|projects?|clients?)|your (work|projects?|clients?)|work (you'?ve|you have)? ?done|(sites?|websites?|stores?) you('ve| have)? built|who have you (built|worked)|show me|samples?|references?|testimonials?|reviews?)\b/i.test(
        q,
      ) ||
      // "Do you have an ecommerce client I can talk to?" (3 Oct 2026 persona test)
      /\b((\w+ )?clients? (i|we) (can|could) (talk|speak)|(talk|speak) (to|with) (a |an |one of )?(your )?(\w+ )?(clients?|customers?)|(do you have|have you had) (any |an? )?(\w+ )?clients?)\b/i.test(q),
    pin: (p, q) =>
      /^project records$/i.test(p.title) ||
      p.id.startsWith("work-") ||
      (/review|testimonial/i.test(q) && /^evidence policy$/i.test(p.title)),
    probe: "Can I see your portfolio?",
  },
];

// The cap stops a question that touches every topic from crowding out the keyword
// results. 29 Nov 2026: raised from 14 to 24 (about 15,000 characters, still well
// inside the prompt), because "Can I see your portfolio?" alone pins the project-record
// chunks plus every PROJECTS entry and its figures, which no longer fit in 14.
// The cap still has to grow with the PROJECTS list.
const MAX_PINNED = 24;

export interface Retrieval {
  passages: Passage[];
  topics: string[];
}

// Every passage is English, but visitors on /fr and /de, and Spanish speakers,
// ask in their own language. A handful of words carry the intent of most
// questions, so they are given English equivalents before the fact map and the
// search run. The model still answers in the visitor's language.
const IN_ENGLISH: [RegExp, string][] = [
  [/\b(cuanto cuesta|cuesta|precios?|costos?|coste|combien|coute|prix|tarifs?|kostet|kosten|preise?)\b/, "how much cost price"],
  [/\b(cuanto tiempo|tarda|semanas|combien de temps|delais?|semaines|wie lange|dauert|wochen)\b/, "how long weeks"],
  [/\b(tienda|boutique|laden|onlineshop)\b/, "online store"],
  [/\b(sitio|pagina web|site web|webseite)\b/, "website"],
  [/\b(modificar|editar|cambiar|modifier|changer|bearbeiten|andern|aendern)\b/, "edit change myself"],
  [/\b(pagos?|pagar|deposito|anticipo|paiements?|payer|acompte|zahlung|anzahlung|bezahlen)\b/, "pay payment deposit"],
  [/\b(migracion|migrar|migrer|umzug|migrieren|migration von)\b/, "migration move"],
  [/\b(portafolio|proyectos|trabajos|realisations|projets|referenzen|projekte)\b/, "portfolio examples your work"],
  // 28 Dec 2026
  [/\b(cobran?|gratis|gratuit[aeo]?s?|facturez|kostenlos|berechnen)\b/, "charge free price"],
  [/\b(reservas?|citas?|reservations?|rendez-vous|buchung(en)?|termine?)\b/, "online booking"],
  [/\b(reembolsos?|devolucion|remboursements?|rembourse[rz]?|ruckerstattung|geld zuruck)\b/, "refund money back"],
  [/\b(mantenimiento|entretien|wartung)\b/, "maintenance"],
  [/\b(horarios?|horaires|arbeitszeiten)\b/, "what hours do you work"],
  [/\b(fin(es)? de semana|week-ends?|wochenenden?|urgences?|urgencias?|notf[a]lle?|erreichbar|joignables?)\b/, "weekend urgent support hours"],
  [/\b(alojamiento|hebergement|hebergez)\b/, "hosting"],
  [/\b(cancelar|annuler|resilier|kundigen)\b/, "cancel monthly plan"],
  [/\b(referencement|posicionamiento|suchmaschinenoptimierung|(hacen|haceis|ofrecen|ofreceis|(faites|proposez)[- ]vous( du| le)?|(macht|bietet) ihr|(machen|bieten) sie) seo)\b/, "seo services"],
];

/**
 * May this answer name a price? Yes when the visitor asks about cost, or asks for a booking
 * system, in English, Spanish, French or German.
 */
export function mayQuotePrices(message: string): boolean {
  const query = withEnglish(message);
  return COST.test(query) || BOOKING_SYSTEM.test(query);
}

function withEnglish(query: string): string {
  const q = plain(query);
  const hints = IN_ENGLISH.filter(([re]) => re.test(q)).map(([, en]) => en);
  return hints.length ? `${query} ${hints.join(" ")}` : query;
}

/** Core passages, then the fact map's pins, then the best keyword matches. */
export function retrieve(question: string, k = 8): Retrieval {
  const { passages } = getIndex();
  const query = withEnglish(question);
  const topics = TOPICS.filter((t) => t.ask(query));
  const pinned = topics.flatMap((t) => passages.filter((p) => t.pin(p, query))).slice(0, MAX_PINNED);
  const expanded = [query, ...topics.map((t) => t.expand ?? "")].join(" ");
  const seen = new Set<string>();
  const out: Passage[] = [];
  for (const p of [...corePassages(), ...pinned, ...search(expanded, k)]) {
    if (seen.has(p.id)) continue;
    seen.add(p.id);
    out.push(p);
  }
  return { passages: out, topics: topics.map((t) => t.name) };
}

/** Topics whose probe question pins nothing: usually a renamed FAQ question. */
export function unresolvedPins(): string[] {
  if (!index) return [];
  const { passages } = index;
  return TOPICS.filter((t) => !t.ask(t.probe) || !passages.some((p) => t.pin(p, t.probe))).map((t) => t.name);
}
