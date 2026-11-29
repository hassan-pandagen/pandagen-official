import type { PageSpeedResult } from './pagespeed';
import { fetchPublicText } from './publicFetch';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface DeepCheckResult {
  id: string;
  name: string;
  score: number;
  status: 'pass' | 'warn' | 'fail';
  findings: string[];
  fix: string;
  applicable?: boolean;
}

export interface DeepChecksResult {
  checks: DeepCheckResult[];
  overallScore: number;
  htmlFetched: boolean;
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function status(score: number): 'pass' | 'warn' | 'fail' {
  if (score >= 90) return 'pass';
  if (score >= 50) return 'warn';
  return 'fail';
}

function clamp(n: number): number {
  return Math.max(0, Math.min(100, Math.round(n)));
}

async function safeFetch(
  url: string,
  maxBytes: number
): Promise<{ ok: boolean; text: string; headers: Headers }> {
  try {
    const response = await fetchPublicText(url, {
      timeoutMs: 8_000,
      maxBytes,
      maxRedirects: 3,
      allowedContentTypes: ['text/', 'application/xhtml+xml', 'application/xml'],
    });
    return { ok: response.ok, text: response.text, headers: response.headers };
  } catch {
    return { ok: false, text: '', headers: new Headers() };
  }
}

/* ------------------------------------------------------------------ */
/*  Reading tags without slow patterns                                 */
/* ------------------------------------------------------------------ */
// 29 Nov 2026: the audit reads any page a visitor names, up to 1.5 MB. Patterns such
// as /<link[^>]*rel=...[^>]*href=/ backtrack on broken HTML: 33 KB of unclosed
// <link rel="canonical" tags took 12 s and blocked the server instance. These helpers
// walk the HTML with indexOf instead, so time grows with page size, whatever it holds.

interface ScannedTag {
  /** Text between the tag name and its closing ">". */
  attrs: string;
  /** Element content, for scanElements only. */
  inner: string;
  /** Where the opening "<" is, and where the element ends. */
  at: number;
  end: number;
}

const MAX_ATTRS = 4_000;

/** Position of the next case-insensitive match of a fixed string, or -1. */
function findFrom(html: string, pattern: RegExp, from: number): number {
  pattern.lastIndex = from;
  return pattern.exec(html)?.index ?? -1;
}

function scanTags(html: string, name: string, withInner: boolean): ScannedTag[] {
  // Searched case-insensitively in the original text: a toLowerCase() copy can be a
  // different length (some Unicode letters lowercase to two characters), and its
  // positions then point at the wrong place in the original.
  const openPattern = new RegExp(`<${name}`, 'gi');
  const closePattern = new RegExp(`</${name}`, 'gi');
  const openLength = name.length + 1;
  const closeLength = name.length + 2;
  const found: ScannedTag[] = [];
  // Next ">" and next closing tag, reused while still ahead, so each part of the
  // page is searched once however many unclosed tags it contains.
  let gt = -1;
  let closeAt = -1;
  let i = 0;
  while ((i = findFrom(html, openPattern, i)) !== -1) {
    const next = html[i + openLength];
    if (next !== undefined && !/[\s/>]/.test(next)) {
      i += openLength;
      continue;
    }
    if (gt < i) gt = html.indexOf('>', i);
    if (gt === -1) break;
    const attrs = html.slice(i + openLength, gt);
    if (!withInner) {
      if (attrs.length <= MAX_ATTRS) found.push({ attrs, inner: '', at: i, end: gt + 1 });
      i = gt + 1;
      continue;
    }
    if (closeAt < gt) closeAt = findFrom(html, closePattern, gt);
    if (closeAt === -1) break;
    if (attrs.length <= MAX_ATTRS) {
      found.push({ attrs, inner: html.slice(gt + 1, closeAt), at: i, end: closeAt + closeLength });
    }
    i = closeAt + closeLength;
  }
  return found;
}

/** Attribute text of every <name ...> tag. */
function openTags(html: string, name: string): string[] {
  return scanTags(html, name, false).map((tag) => tag.attrs);
}

/** Every <name ...>...</name> element. */
function scanElements(html: string, name: string): ScannedTag[] {
  return scanTags(html, name, true);
}

/** Tags removed; `<[^<>]*>` stops at the next "<", so it can't backtrack across the page. */
function stripTags(text: string): string {
  return text.replace(/<[^<>]*>/g, '');
}

/** The page without script, style, template and noscript elements. */
function withoutHiddenElements(html: string): string {
  let textOnly = html;
  for (const hidden of ['script', 'style', 'template', 'noscript']) {
    let kept = '';
    let from = 0;
    for (const tag of scanElements(textOnly, hidden)) {
      if (tag.at < from) continue;
      kept += textOnly.slice(from, tag.at) + ' ';
      // The scan ends at "</name"; skip the rest of that closing tag too.
      const gt = textOnly.indexOf('>', tag.end);
      from = gt === -1 ? textOnly.length : gt + 1;
    }
    textOnly = kept + textOnly.slice(from);
  }
  return textOnly;
}

function jsonLdBlocks(html: string): string[] {
  return scanElements(html, 'script')
    .filter((tag) => /\btype\s*=\s*["']application\/ld\+json["']/i.test(tag.attrs))
    .map((tag) => tag.inner);
}

/* extract all heading tags from HTML */
function extractHeadings(html: string): { level: number; text: string }[] {
  const found: { level: number; text: string; at: number }[] = [];
  for (let level = 1; level <= 6; level++) {
    for (const tag of scanElements(html, `h${level}`)) {
      found.push({ level, text: stripTags(tag.inner).trim(), at: tag.at });
    }
  }
  return found.sort((a, b) => a.at - b.at).map(({ level, text }) => ({ level, text }));
}

/* ------------------------------------------------------------------ */
/*  Individual checks                                                  */
/* ------------------------------------------------------------------ */

function checkVisualHierarchy(html: string): DeepCheckResult {
  const id = 'visual-hierarchy';
  const name = 'Heading signals';
  const findings: string[] = [];
  let score = 100;

  const headings = extractHeadings(html);
  const h1s = headings.filter(h => h.level === 1);

  if (h1s.length === 0) {
    findings.push('No H1 tag found');
    score -= 40;
  } else if (h1s.length === 1) {
    findings.push(`H1: "${h1s[0].text.substring(0, 80)}"`);
  } else {
    findings.push(`Multiple H1 tags found (${h1s.length}). Should have exactly 1.`);
    score -= 25;
  }

  // Check heading order (no skipped levels)
  let prevLevel = 0;
  let skippedLevels = false;
  for (const h of headings) {
    if (h.level > prevLevel + 1 && prevLevel > 0) {
      skippedLevels = true;
      findings.push(`Skipped heading level: H${prevLevel} to H${h.level}`);
      score -= 10;
    }
    prevLevel = h.level;
  }
  if (!skippedLevels && headings.length > 0) {
    findings.push('Heading levels follow correct order');
  }

  // Check for font size classes indicating hierarchy
  const hasTailwindText = /text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)/.test(html);
  const hasFontClasses = /font-(thin|light|normal|medium|semibold|bold|extrabold|black)/.test(html);
  if (hasTailwindText || hasFontClasses) {
    findings.push('Font hierarchy classes detected');
  }

  const totalHeadings = headings.length;
  if (totalHeadings === 0) {
    findings.push('No headings found at all');
    score -= 20;
  } else {
    findings.push(`${totalHeadings} heading tags found`);
  }

  score = clamp(score);
  return { id, name, score, status: status(score), findings, fix: h1s.length !== 1 ? 'Ensure exactly one H1 tag per page and maintain proper heading hierarchy.' : 'Heading structure looks good. Consider reviewing visual weight of text elements.' };
}

function checkMobileFirstUX(html: string, pageSpeed: PageSpeedResult | null): DeepCheckResult {
  const id = 'mobile-first-ux';
  const name = 'Mobile markup signals';
  const findings: string[] = [];
  let score = 100;

  // Viewport meta
  const metaTags = openTags(html, 'meta');
  const hasViewport = metaTags.some((tag) => /name=["']viewport["']/i.test(tag));
  if (hasViewport) {
    findings.push('Viewport meta tag present');
  } else {
    findings.push('Missing viewport meta tag');
    score -= 30;
  }

  // Fixed width inline styles that may cause horizontal scroll
  const fixedWidthMatches = html.match(/style=["'][^"']{0,1000}?(?<![-\w])width\s*:\s*\d{4,}px/gi) || [];
  if (fixedWidthMatches.length > 0) {
    findings.push(`${fixedWidthMatches.length} inline style(s) with large fixed widths detected`);
    score -= fixedWidthMatches.length * 10;
  } else {
    findings.push('No large fixed-width inline styles found');
  }

  // Check for responsive meta
  const hasResponsive = metaTags.some((tag) => /content=["'][^"']*width\s*=\s*device-width/i.test(tag));
  if (hasResponsive) {
    findings.push('Responsive width=device-width set');
  } else if (hasViewport) {
    findings.push('Viewport tag missing width=device-width');
    score -= 15;
  }

  // Leverage PageSpeed performance as a mobile proxy. When PageSpeed did not
  // answer there is no measurement, so this sub-check is skipped outright: it
  // neither adds nor removes points and it prints no number. The markup-based
  // sub-checks above are unaffected and keep their existing weights.
  const performanceScore = pageSpeed?.performanceScore ?? null;
  if (performanceScore === null) {
    findings.push('Mobile performance score unavailable, so this sub-check was skipped');
  } else if (performanceScore < 50) {
    findings.push(`Mobile performance score is low (${performanceScore}/100)`);
    score -= 15;
  } else {
    findings.push(`Mobile performance score: ${performanceScore}/100`);
  }

  score = clamp(score);
  return { id, name, score, status: status(score), findings, fix: !hasViewport ? 'Add <meta name="viewport" content="width=device-width, initial-scale=1"> to your page head.' : 'Review tap target sizes and eliminate horizontal scroll on mobile.' };
}

function checkCTAPlacement(html: string): DeepCheckResult {
  const id = 'cta-placement';
  const name = 'Contact and action-link signals';
  const findings: string[] = [];
  let score = 60; // baseline

  const bodyTag = scanTags(html, 'body', false)[0];
  let bodyEnd = -1;
  for (let at = findFrom(html, /<\/body/gi, 0); at !== -1; at = findFrom(html, /<\/body/gi, at + 1)) bodyEnd = at;
  const body = bodyTag && bodyEnd > bodyTag.end ? html.slice(bodyTag.end, bodyEnd) : html;
  const halfPoint = Math.floor(body.length / 2);
  const firstHalf = body.substring(0, halfPoint);

  const ctaKeywords = /\b(buy|get started|start|contact|book|schedule|free|try|sign\s*up|subscribe|download|order|request|call\s+now|get\s+a?\s*quote|learn\s+more|shop\s+now)\b/gi;

  // Buttons and links: their text, in the first half and on the whole page
  const actionTexts = (part: string) =>
    [...scanElements(part, 'button'), ...scanElements(part, 'a')].map((tag) => stripTags(tag.inner).trim());
  const isCta = (text: string) => {
    ctaKeywords.lastIndex = 0;
    return ctaKeywords.test(text);
  };
  const firstHalfActions = actionTexts(firstHalf);
  const totalButtons = firstHalfActions.length;
  const ctaCount = firstHalfActions.filter(isCta).length;
  const fullPageCTAs = actionTexts(body).filter(isCta).length;

  if (ctaCount > 0) {
    findings.push(`${ctaCount} CTA element(s) found in the first half of the HTML (not a viewport measurement)`);
    score += ctaCount * 10;
  } else {
    findings.push('No clear CTA keywords found in first half of page');
    score -= 20;
  }

  findings.push(`${fullPageCTAs} total CTA element(s) found on page`);

  if (fullPageCTAs === 0) {
    findings.push('No call-to-action elements detected');
    score -= 20;
  }

  if (totalButtons > 0) {
    findings.push(`${totalButtons} interactive elements (buttons/links) in first half`);
  }

  score = clamp(score);
  return { id, name, score, status: status(score), findings, fix: ctaCount === 0 ? 'Review whether visitors can find the next step. This English keyword check cannot measure visible placement or test a button.' : 'Action words were detected in the HTML. Check visibility, keyboard access and behavior in a browser.' };
}

function checkHeadingStructure(html: string): DeepCheckResult {
  const id = 'heading-structure';
  const name = 'Heading Structure';
  const findings: string[] = [];
  let score = 100;

  const headings = extractHeadings(html);
  const h1s = headings.filter(h => h.level === 1);

  if (h1s.length === 0) {
    findings.push('Missing H1 tag');
    score -= 30;
  } else if (h1s.length === 1) {
    findings.push(`H1 present: "${h1s[0].text.substring(0, 60)}"`);
  } else {
    findings.push(`${h1s.length} H1 tags found (should be 1)`);
    score -= 20;
  }

  // Nesting order
  let prevLevel = 0;
  let nestingErrors = 0;
  for (const h of headings) {
    if (h.level > prevLevel + 1 && prevLevel > 0) {
      nestingErrors++;
    }
    prevLevel = h.level;
  }

  if (nestingErrors > 0) {
    findings.push(`${nestingErrors} heading nesting error(s) found (skipped levels)`);
    score -= nestingErrors * 10;
  } else if (headings.length > 0) {
    findings.push('Heading nesting is correct (no skipped levels)');
  }

  // Heading distribution
  for (let level = 2; level <= 6; level++) {
    const count = headings.filter(h => h.level === level).length;
    if (count > 0) {
      findings.push(`H${level}: ${count} tag(s)`);
    }
  }

  // Reasonable heading count
  const total = headings.length;
  if (total === 0) {
    findings.push('Page has no headings at all');
    score -= 20;
  } else if (total > 30) {
    findings.push(`Excessive headings (${total}). Consider consolidating.`);
    score -= 10;
  } else {
    findings.push(`${total} total headings (reasonable count)`);
  }

  score = clamp(score);
  return { id, name, score, status: status(score), findings, fix: nestingErrors > 0 ? 'Fix heading hierarchy. Ensure headings go H1 > H2 > H3 without skipping levels.' : 'Heading structure is well organized.' };
}

function checkStructuredData(html: string): DeepCheckResult {
  const id = 'structured-data';
  const name = 'Structured Data';
  const findings: string[] = [];
  let score = 0;

  const schemas: string[] = [];

  for (const block of jsonLdBlocks(html)) {
    try {
      const parsed = JSON.parse(block.trim());

      const extractTypes = (obj: any): void => {
        if (Array.isArray(obj)) {
          obj.forEach(extractTypes);
          return;
        }
        if (obj && typeof obj === 'object') {
          if (obj['@type']) {
            const types = Array.isArray(obj['@type']) ? obj['@type'] : [obj['@type']];
            schemas.push(...types);
          }
          if (obj['@graph'] && Array.isArray(obj['@graph'])) {
            obj['@graph'].forEach(extractTypes);
          }
        }
      };

      extractTypes(parsed);
    } catch {
      findings.push('Invalid JSON-LD block detected');
    }
  }

  const uniqueSchemas = [...new Set(schemas)];

  if (uniqueSchemas.length === 0) {
    findings.push('No structured data (JSON-LD) found');
    score = 10;
  } else {
    findings.push(`Schema types found: ${uniqueSchemas.join(', ')}`);
    score = 40;

    const hasOrg = uniqueSchemas.some(s => /organization/i.test(s));
    const hasWebPage = uniqueSchemas.some(s => /webpage/i.test(s));
    const hasContent = uniqueSchemas.some(s => /article|product|faqpage|howto|localbusiness|service|event|recipe|breadcrumblist/i.test(s));

    if (hasOrg) { score += 20; findings.push('Organization schema present'); }
    else { findings.push('Missing Organization schema'); }

    if (hasWebPage) { score += 15; findings.push('WebPage schema present'); }
    else { findings.push('Missing WebPage schema'); }

    if (hasContent) { score += 25; findings.push('Content-type schema present'); }
    else { findings.push('No content-type schema (Article, Product, FAQ, etc.)'); }
  }

  score = clamp(score);
  return { id, name, score, status: status(score), findings, fix: uniqueSchemas.length === 0 ? 'Add JSON-LD structured data with Organization, WebPage, and a content-type schema.' : 'Expand structured data coverage. Aim for Organization + WebPage + content type.' };
}

/**
 * True when robots.txt blocks every crawler: the "User-agent: *" group says
 * "Disallow: /" without "Allow: /". A "Disallow: /" aimed at one bot (GPTBot, say)
 * does not count. Shared by the crawl-budget and AI checks (29 Nov 2026), which
 * used to disagree: crawl budget flagged any "Disallow: /" line at all.
 */
function robotsBlocksEveryone(robotsTxt: string): boolean {
  let appliesToWildcard = false;
  let directivesStarted = false;
  let disallowAll = false;
  let allowAll = false;

  const groupBlocksAll = () => appliesToWildcard && disallowAll && !allowAll;

  for (const rawLine of robotsTxt.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, '').trim();
    if (!line) continue;

    const separator = line.indexOf(':');
    if (separator < 0) continue;
    const field = line.slice(0, separator).trim().toLowerCase();
    const value = line.slice(separator + 1).trim();

    if (field === 'user-agent') {
      if (directivesStarted) {
        if (groupBlocksAll()) return true;
        appliesToWildcard = false;
        directivesStarted = false;
        disallowAll = false;
        allowAll = false;
      }
      if (value === '*') appliesToWildcard = true;
      continue;
    }

    directivesStarted = true;
    if (!appliesToWildcard) continue;
    if (field === 'disallow' && value === '/') disallowAll = true;
    if (field === 'allow' && value === '/') allowAll = true;
  }

  return groupBlocksAll();
}

function checkCrawlBudget(html: string, robotsTxt: string, robotsOk: boolean): DeepCheckResult {
  const id = 'crawl-budget';
  const name = 'Crawl Budget';
  const findings: string[] = [];
  let score = 60;

  // robots.txt
  if (robotsOk && robotsTxt.length > 0) {
    findings.push('robots.txt found');
    score += 10;

    const hasSitemap = /sitemap:/i.test(robotsTxt);
    if (hasSitemap) {
      findings.push('Sitemap reference in robots.txt');
      score += 10;
    } else {
      findings.push('No sitemap reference in robots.txt');
      score -= 5;
    }

    if (robotsBlocksEveryone(robotsTxt)) {
      findings.push('WARNING: robots.txt blocks all crawling (Disallow: /)');
      score -= 40;
    }

    const disallowCount = (robotsTxt.match(/^disallow:/gim) || []).length;
    if (disallowCount > 20) {
      findings.push(`Excessive Disallow rules (${disallowCount}). May waste crawl budget.`);
      score -= 10;
    }
  } else {
    findings.push('robots.txt not found or inaccessible');
    score -= 10;
  }

  // Canonical tag
  const linkTags = openTags(html, 'link');
  const canonicalHref = linkTags
    .find((tag) => /rel=["']canonical["']/i.test(tag))
    ?.match(/href=["']([^"']+)["']/i)?.[1];
  if (canonicalHref) {
    findings.push(`Canonical URL set: ${canonicalHref.substring(0, 80)}`);
    score += 10;
  } else {
    findings.push('No canonical tag found');
    score -= 10;
  }

  // Meta refresh redirects
  const metaRefresh = openTags(html, 'meta').some((tag) => /http-equiv=["']refresh["']/i.test(tag));
  if (metaRefresh) {
    findings.push('Meta refresh redirect detected (bad for crawl budget)');
    score -= 15;
  }

  score = clamp(score);
  return { id, name, score, status: status(score), findings, fix: score < 70 ? 'Ensure robots.txt exists with a sitemap reference, and add canonical tags to all pages.' : 'Crawl budget optimization looks reasonable.' };
}

function checkIndexingSpeed(html: string, robotsTxt: string, robotsOk: boolean, sitemapOk: boolean, sitemapText: string): DeepCheckResult {
  const id = 'indexing-speed';
  const name = 'Indexing Readiness';
  const findings: string[] = [];
  let score = 60;

  // Meta robots
  const metaRobots = openTags(html, 'meta')
    .find((tag) => /name=["']robots["']/i.test(tag))
    ?.match(/content=["']([^"']+)["']/i);
  if (metaRobots) {
    const content = metaRobots[1].toLowerCase();
    if (content.includes('noindex')) {
      findings.push('Page has noindex meta tag. It will NOT be indexed.');
      score -= 40;
    } else {
      findings.push(`Meta robots: ${content}`);
      score += 5;
    }
  } else {
    findings.push('No meta robots tag (defaults to index, follow)');
    score += 5;
  }

  // Canonical
  const hasCanonical = openTags(html, 'link').some((tag) => /rel=["']canonical["']/i.test(tag));
  if (hasCanonical) {
    findings.push('Canonical tag present');
    score += 10;
  } else {
    findings.push('Missing canonical tag');
    score -= 5;
  }

  // Sitemap
  if (sitemapOk && sitemapText.length > 0) {
    const isXml = /<\?xml|<urlset|<sitemapindex/i.test(sitemapText);
    if (isXml) {
      findings.push('sitemap.xml found and appears to be valid XML');
      score += 15;
      const urlCount = (sitemapText.match(/<loc>/gi) || []).length;
      if (urlCount > 0) {
        findings.push(`Sitemap contains ${urlCount} URL(s)`);
      }
    } else {
      findings.push('sitemap.xml found but does not appear to be valid XML');
      score += 5;
    }
  } else {
    findings.push('sitemap.xml not found or inaccessible');
    score -= 10;
  }

  // Sitemap reference in robots.txt
  if (robotsOk && /sitemap:/i.test(robotsTxt)) {
    findings.push('Sitemap referenced in robots.txt');
    score += 5;
  }

  score = clamp(score);
  return { id, name, score, status: status(score), findings, fix: score < 70 ? 'Ensure sitemap.xml exists with valid XML, add a canonical tag, and review whether any noindex directive is intentional before changing it.' : 'Indexing signals look good.' };
}

function checkTrustSignals(html: string, url: string): DeepCheckResult {
  const id = 'trust-signals';
  const name = 'Public Accountability Signals';
  const findings: string[] = [];
  let score = 0;

  // SSL
  if (url.startsWith('https://')) {
    findings.push('SSL (HTTPS) active');
    score += 25;
  } else {
    findings.push('Site not using HTTPS');
  }

  // Privacy policy
  const hasPrivacy = /privacy[\s-]*policy/i.test(html) || /href=["'][^"']{0,500}?privacy/i.test(html);
  if (hasPrivacy) { findings.push('Privacy policy link found (presence only; content not legally verified)'); score += 20; }
  else { findings.push('No privacy policy link detected'); }

  // Terms
  const hasTerms = /terms[\s-]*(of|&amp;|and)?\s*(service|use|conditions)/i.test(html) || /href=["'][^"']{0,500}?terms/i.test(html);
  if (hasTerms) { findings.push('Terms link found (presence only; content not legally verified)'); score += 15; }
  else { findings.push('No terms of service link detected'); }

  // Contact info
  // 29 Nov 2026: read as visible text, without scripts, styles and attributes, where ids and timestamps (1732838400)
  // looked like phone numbers, and image names (logo@2x.png) are not email addresses.
  const contactHtml = stripTags(withoutHiddenElements(html));
  const hasPhone = /(\+?1?[\s.-]?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4})/i.test(contactHtml) || /tel:/i.test(html);
  const hasEmail = [...contactHtml.matchAll(/[a-zA-Z0-9._%+-]{1,64}@[a-zA-Z0-9.-]{1,253}\.[a-zA-Z]{2,24}/g)]
    .some(([address]) => !/\.(?:png|jpe?g|gif|webp|svg|avif|ico)$/i.test(address)) || /mailto:/i.test(html);
  if (hasPhone) findings.push('Phone number found');
  if (hasEmail) findings.push('Email address found');
  if (hasPhone || hasEmail) score += 15;
  if (!hasPhone && !hasEmail) { findings.push('No contact info (phone/email) detected'); }

  // Social media links
  const socialPatterns = /facebook\.com|twitter\.com|x\.com|linkedin\.com|instagram\.com|youtube\.com|tiktok\.com/gi;
  const socialMatches = html.match(socialPatterns) || [];
  const uniqueSocials = [...new Set(socialMatches.map(s => s.toLowerCase()))];
  if (uniqueSocials.length > 0) {
    findings.push(`${uniqueSocials.length} social media link(s) found`);
    findings.push('Social-link presence does not verify ownership or endorsement');
  } else {
    findings.push('No social media links detected');
  }

  const hasAbout = /href=["'][^"']{0,500}?(about|company|team)/i.test(html);
  if (hasAbout) {
    findings.push('About/company information link found (identity not independently verified)');
    score += 15;
  } else {
    findings.push('No about/company information link detected');
  }

  const hasEvidencePolicy = /editorial[\s-]*policy|evidence[\s-]*(standard|method)|methodology|corrections/i.test(html);
  if (hasEvidencePolicy) {
    findings.push('Evidence, methodology, editorial, or corrections language found');
    score += 10;
  } else {
    findings.push('No evidence or editorial-method link detected');
  }

  // Presence is informational only. Automated text matching cannot authenticate
  // a testimonial, badge, relationship, rating, permission, or outcome.
  const hasTestimonials = /testimonial|review|rating|star[s]?[\s-]*rating|client[\s-]*say/i.test(html);
  if (hasTestimonials) findings.push('Testimonials/reviews language detected; authenticity and permission were not verified');

  // Trust badges
  const hasTrustBadges = /bbb|better\s*business|trust[\s-]*pilot|trustpilot|norton|mcafee|ssl[\s-]*badge|secure[\s-]*checkout|verified/i.test(html);
  if (hasTrustBadges) findings.push('Trust-badge language detected; authenticity and current status were not verified');

  score = clamp(score);
  return { id, name, score, status: status(score), findings, fix: score < 70 ? 'Publish accurate privacy/terms/contact/company information and an evidence or corrections method. Verify ownership and permission outside this automated check.' : 'Core accountability links were detected; their accuracy still requires human verification.' };
}

function checkSecurityHeaders(headers: Headers): DeepCheckResult {
  const id = 'security-headers';
  const name = 'Security Headers';
  const findings: string[] = [];
  let score = 0;

  const requiredHeaders: { name: string; weight: number }[] = [
    { name: 'strict-transport-security', weight: 20 },
    { name: 'x-content-type-options', weight: 15 },
    { name: 'x-frame-options', weight: 15 },
    { name: 'content-security-policy', weight: 20 },
    { name: 'referrer-policy', weight: 15 },
    { name: 'permissions-policy', weight: 15 },
  ];

  let present = 0;
  for (const h of requiredHeaders) {
    const value = headers.get(h.name);
    if (value) {
      findings.push(`${h.name}: present`);
      score += h.weight;
      present++;
    } else {
      findings.push(`${h.name}: MISSING`);
    }
  }

  findings.unshift(`${present}/${requiredHeaders.length} security headers present`);

  score = clamp(score);
  return { id, name, score, status: status(score), findings, fix: present < 4 ? `Add missing security headers. Priority: ${requiredHeaders.filter(h => !headers.get(h.name)).map(h => h.name).slice(0, 3).join(', ')}.` : 'Security headers are well configured.' };
}

function checkMobileCheckout(html: string): DeepCheckResult {
  const id = 'mobile-checkout';
  const name = 'Checkout Markup Indicators';
  const findings: string[] = [];
  let score = 80;

  // Detect e-commerce by STRUCTURE, not by mere word mentions. An agency site that
  // writes about Shopify/WooCommerce is not a store. Require real storefront signals:
  // a cart/checkout link or button, Product/Offer schema, or an add-to-cart control.
  const hasCartLink = /href=["'][^"']{0,500}?\/(cart|checkout|basket)\b/i.test(html);
  // 22 Nov 2026: our own homepage was flagged as a store because a blog title read
  // "Add to Cart" and a services list read "WooCommerce". Both signals now need markup:
  // the words inside a button or link, and the platform inside an asset URL.
  const hasAddToCart = /<(button|a)\b[^>]{0,2000}>\s*(?:<[^<>]{0,500}>\s*){0,10}add[\s-]*to[\s-]*(cart|bag|basket)|value=["']add[\s-]*to[\s-]*(cart|bag|basket)|class=["'][^"']{0,500}?(add-to-cart|product-form)/i.test(html);
  const hasProductSchema = /"@type"\s*:\s*"(Product|Offer|AggregateOffer)"/i.test(html);
  const hasStorePlatform = /(src|href)=["'][^"']{0,500}?(cdn\.shopify\.com|shopify\.com\/s\/|wp-content\/plugins\/woocommerce|cdn\.bigcommerce|squarespace[^"']{0,200}commerce)/i.test(html);
  const ecomSignals = [hasCartLink, hasAddToCart, hasProductSchema, hasStorePlatform].filter(Boolean).length;
  const isEcommerce = ecomSignals >= 1;

  if (isEcommerce) {
    findings.push('E-commerce indicators detected');
    score = 50;

    // Payment badges
    const hasPaymentBadges = /visa|mastercard|paypal|stripe|apple\s*pay|google\s*pay|payment[\s-]*method/i.test(html);
    if (hasPaymentBadges) { findings.push('Payment method indicators found'); score += 15; }
    else { findings.push('No payment method badges detected'); }

    // Form optimization
    const hasAutocomplete = /autocomplete=/i.test(html);
    if (hasAutocomplete) { findings.push('Form autocomplete attributes found'); score += 10; }
    else { findings.push('No autocomplete attributes on forms'); }

    // Guest checkout
    const hasGuestCheckout = /guest[\s-]*checkout|no[\s-]*account[\s-]*needed|checkout[\s-]*as[\s-]*guest/i.test(html);
    if (hasGuestCheckout) { findings.push('Guest checkout option detected'); score += 10; }
    else { findings.push('No guest checkout indicators found'); }

    // Secure checkout
    const hasSecureCheckout = /secure[\s-]*checkout|ssl|encrypted/i.test(html);
    if (hasSecureCheckout) { findings.push('Secure checkout messaging found'); score += 10; }

  } else {
    findings.push('No storefront indicators detected; checkout-specific scoring is not applicable and is excluded from the overall snapshot');
    return {
      id,
      name,
      score: 100,
      status: 'pass',
      findings,
      fix: 'Not applicable to the inspected page.',
      applicable: false,
    };
  }

  score = clamp(score);
  return { id, name, score, status: status(score), findings, fix: isEcommerce ? 'Add explicit payment-method, autocomplete, guest-checkout, and transport-security indicators where applicable, then verify the live mobile flow manually.' : 'No checkout-specific action is required for this page.' };
}

export function checkSearchAndAIFoundations(
  html: string,
  robotsTxt: string,
  robotsOk: boolean,
  llmsTxtOk: boolean,
  aiTxtOk: boolean
): DeepCheckResult {
  const id = 'ai-readiness';
  const name = 'Search & AI Foundations';
  const findings: string[] = [];
  let score = 0;

  // 1. Retrieval, crawl and index controls (45 points).
  // This is deliberately provider-neutral: a named crawler allowlist is not a
  // universal visibility signal, while a wildcard block affects ordinary access.
  const htmlAvailable = html.trim().length > 0;
  if (htmlAvailable) {
    findings.push('HTML document retrieved for inspection');
    score += 10;
  } else {
    findings.push('HTML document could not be inspected');
  }

  const wildcardRobotsBlocksAll = robotsBlocksEveryone(robotsTxt);

  if (robotsOk && wildcardRobotsBlocksAll) {
    findings.push('robots.txt contains a wildcard Disallow: / rule');
  } else if (robotsOk) {
    findings.push('No site-wide wildcard crawl block found in robots.txt');
    score += 20;
  } else {
    findings.push('robots.txt was unavailable, so crawl policy could not be fully verified');
    score += 10;
  }

  const metaTags = openTags(html, 'meta');
  const hasNoindex = metaTags.some((tag) =>
    /\bname\s*=\s*["']robots["']/i.test(tag)
      && /\bcontent\s*=\s*["'][^"']*\bnoindex\b/i.test(tag)
  );
  if (htmlAvailable && !hasNoindex) {
    findings.push('No general noindex directive detected');
    score += 10;
  } else if (hasNoindex) {
    findings.push('Page has a general noindex directive');
  }

  const hasCanonical = openTags(html, 'link').some((tag) => /\brel\s*=\s*["'][^"']*\bcanonical\b/i.test(tag));
  if (hasCanonical) {
    findings.push('Canonical link present');
    score += 5;
  } else if (htmlAvailable) {
    findings.push('Canonical link missing');
  }

  // 2. Extractable on-page content (30 points).
  const titleText = stripTags(scanElements(html, 'title')[0]?.inner ?? '').trim();
  if (titleText) {
    findings.push('Descriptive page title available');
    score += 5;
  } else if (htmlAvailable) {
    findings.push('Page title missing or empty');
  }

  const descriptionTag = metaTags.find((tag) => /\bname\s*=\s*["']description["']/i.test(tag));
  const metaDescription = descriptionTag?.match(/\bcontent\s*=\s*["']([^"']*)["']/i)?.[1].trim() || '';
  if (metaDescription) {
    findings.push('Meta description available');
    score += 5;
  } else if (htmlAvailable) {
    findings.push('Meta description missing or empty');
  }

  const h1Count = extractHeadings(html).filter((heading) => heading.level === 1).length;
  if (h1Count === 1) {
    findings.push('One clear H1 found');
    score += 5;
  } else if (h1Count > 1) {
    findings.push(`${h1Count} H1 elements found; the primary topic is ambiguous`);
    score += 2;
  } else if (htmlAvailable) {
    findings.push('No H1 found');
  }

  const visibleText = withoutHiddenElements(html)
    .replace(/<[^<>]*>/g, ' ')
    .replace(/&(?:[a-z]+|#\d+|#x[\da-f]+);/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const wordCount = visibleText ? visibleText.split(/\s+/).length : 0;
  if (wordCount >= 250) {
    findings.push(`${wordCount} words of extractable visible text`);
    score += 10;
  } else if (wordCount >= 100) {
    findings.push(`${wordCount} words of extractable visible text (limited depth)`);
    score += 7;
  } else if (wordCount >= 30) {
    findings.push(`${wordCount} words of extractable visible text (thin)`);
    score += 3;
  } else if (htmlAvailable) {
    findings.push(`Only ${wordCount} words of extractable visible text`);
  }

  const hasSemanticMain = /<(main|article)\b/i.test(html);
  if (hasSemanticMain) {
    findings.push('Semantic main/article content landmark found');
    score += 5;
  } else if (htmlAvailable) {
    findings.push('No main or article content landmark found');
  }

  // 3. Identity and provenance evidence (25 points).
  let rawSchemaBlob = '';
  let validSchemaBlob = '';
  let invalidSchemaCount = 0;
  for (const block of jsonLdBlocks(html)) {
    rawSchemaBlob += block;
    try {
      validSchemaBlob += JSON.stringify(JSON.parse(block.trim()));
    } catch {
      invalidSchemaCount++;
    }
  }

  const hasParseableEntity = /"@type"\s*:\s*"(?:Organization|Person|LocalBusiness|Corporation)"/i.test(validSchemaBlob);
  if (hasParseableEntity) {
    findings.push('Parseable organization/person identity markup found; factual accuracy is not verified');
    score += 10;
  } else {
    findings.push('No parseable organization/person identity markup found');
  }
  if (invalidSchemaCount > 0) {
    findings.push(`${invalidSchemaCount} invalid JSON-LD block${invalidSchemaCount === 1 ? '' : 's'} detected`);
  }

  const hasAccountabilityLink = /href=["'][^"']{0,500}?\/(?:about|contact)(?:[\/?#"']|$)/i.test(html);
  if (hasAccountabilityLink) {
    findings.push('Visible About or Contact path found');
    score += 5;
  } else if (htmlAvailable) {
    findings.push('No visible About or Contact path found');
  }

  const hasPolicyLink = /href=["'][^"']{0,500}?\/(?:privacy|terms)(?:[\/?#"']|$)/i.test(html);
  if (hasPolicyLink) {
    findings.push('Visible privacy or terms path found');
    score += 5;
  } else if (htmlAvailable) {
    findings.push('No visible privacy or terms path found');
  }

  const hasProvenance = metaTags.some((tag) => /\bname\s*=\s*["']author["']/i.test(tag))
    || openTags(html, 'a').some((tag) => /\brel\s*=\s*["'][^"']*\bauthor\b/i.test(tag))
    || /<(?:address|cite)\b/i.test(html)
    || openTags(html, 'time').some((tag) => /\bdatetime\s*=/i.test(tag))
    || /"(?:datePublished|dateModified|author)"\s*:/i.test(validSchemaBlob);
  if (hasProvenance) {
    findings.push('Authorship, date, or citation provenance marker found; factual accuracy is not verified');
    score += 5;
  } else if (htmlAvailable) {
    findings.push('No authorship, date, or citation provenance marker found');
  }

  // Experimental or provider-specific signals below are reported for context
  // only. They never add points or imply discovery, citation, or eligibility.
  const aiHubPattern = /href=["'][^"']{0,500}?\/(ai-info|ai-faq|llms?|for-ai|ai-overview|knowledge-base)\b/i;
  const mentionsAiHub = aiHubPattern.test(html);
  if (mentionsAiHub) {
    findings.push('Informational only: an AI-focused resource path is linked; its label/path has no score impact');
  }

  const hasFaqMarkup = /"@type"\s*:\s*"(?:FAQPage|Question)"/i.test(rawSchemaBlob);
  if (hasFaqMarkup) {
    findings.push('Informational only: FAQ/Question markup detected; it has no score impact or general citation guarantee');
  }

  if (/speakable/i.test(rawSchemaBlob)) {
    findings.push('Informational only: speakable markup detected; support is platform- and use-case-specific');
  }

  const discoveryFiles = [llmsTxtOk && 'llms.txt', aiTxtOk && 'ai.txt'].filter(Boolean) as string[];
  findings.push(
    discoveryFiles.length > 0
      ? `Informational only: ${discoveryFiles.join(' and ')} detected; these files have no score impact or eligibility guarantee`
      : 'Informational only: no llms.txt or ai.txt detected; their absence has no score impact'
  );

  const namedCrawlerRules = (robotsTxt.match(/^[ \t]*user-agent[ \t]*:[ \t]*[^\r\n#]+/gim) || [])
    .map((line) => line.slice(line.indexOf(':') + 1).trim())
    .filter((agent) => agent !== '*');
  if (namedCrawlerRules.length > 0) {
    findings.push(`Informational only: ${namedCrawlerRules.length} named crawler directive${namedCrawlerRules.length === 1 ? '' : 's'} detected; provider-specific rules have no score impact`);
  }

  if (wildcardRobotsBlocksAll || hasNoindex) {
    score = Math.min(score, 40);
    findings.push('Score capped at 40 because a general crawl or index control blocks discovery');
  }

  score = clamp(score);
  const fix = score < 70
    ? 'Improve the verifiable foundations: allow general crawling, remove unintended noindex directives, add a canonical, expose substantial semantic HTML, and provide clear identity, policy, and provenance signals. Experimental files and markup do not change this score.'
    : 'Review the listed crawlability, indexability, content, and evidence findings. This score does not predict inclusion, citations, or recommendations in any AI system.';
  return { id, name, score, status: status(score), findings, fix };
}

/* ------------------------------------------------------------------ */
/*  Main orchestrator                                                  */
/* ------------------------------------------------------------------ */

/** Everything the eleven checks need, once the network work is done. */
export interface DeepCheckSources {
  url: string;
  html: string;
  htmlOk: boolean;
  headers: Headers;
  robotsText: string;
  robotsOk: boolean;
  sitemapText: string;
  sitemapOk: boolean;
  llmsOk: boolean;
  aiTxtOk: boolean;
}

/**
 * The network half of the deep checks. It depends on nothing but the URL, so
 * the caller can start it at the same moment as the PageSpeed request instead
 * of waiting for that result first.
 */
export async function fetchDeepCheckSources(url: string): Promise<DeepCheckSources> {
  const urlObj = new URL(url);
  const origin = urlObj.origin;

  // Fetch all external resources in parallel
  const [htmlRes, robotsRes, sitemapRes, llmsRes, aiTxtRes] = await Promise.allSettled([
    safeFetch(url, 1_500_000),
    safeFetch(`${origin}/robots.txt`, 256_000),
    safeFetch(`${origin}/sitemap.xml`, 1_000_000),
    safeFetch(`${origin}/llms.txt`, 512_000),
    safeFetch(`${origin}/ai.txt`, 256_000),
  ]);

  const htmlData = htmlRes.status === 'fulfilled' ? htmlRes.value : { ok: false, text: '', headers: new Headers() };
  const robotsData = robotsRes.status === 'fulfilled' ? robotsRes.value : { ok: false, text: '', headers: new Headers() };
  const sitemapData = sitemapRes.status === 'fulfilled' ? sitemapRes.value : { ok: false, text: '', headers: new Headers() };
  const llmsData = llmsRes.status === 'fulfilled' ? llmsRes.value : { ok: false, text: '', headers: new Headers() };
  const aiTxtData = aiTxtRes.status === 'fulfilled' ? aiTxtRes.value : { ok: false, text: '', headers: new Headers() };

  return {
    url,
    html: htmlData.text,
    htmlOk: htmlData.ok,
    headers: htmlData.headers,
    robotsText: robotsData.text,
    robotsOk: robotsData.ok,
    sitemapText: sitemapData.text,
    sitemapOk: sitemapData.ok,
    llmsOk: llmsData.ok,
    aiTxtOk: aiTxtData.ok,
  };
}

/**
 * The pure half: runs the eleven checks over already-fetched sources. A null
 * `pageSpeedData` means PageSpeed did not answer; only checkMobileFirstUX
 * consults it, and it skips its performance sub-check in that case.
 */
export function evaluateDeepChecks(
  sources: DeepCheckSources,
  pageSpeedData: PageSpeedResult | null
): DeepChecksResult {
  const { url, headers } = sources;
  const robotsData = { text: sources.robotsText, ok: sources.robotsOk };
  const sitemapData = { text: sources.sitemapText, ok: sources.sitemapOk };
  const llmsData = { ok: sources.llmsOk };
  const aiTxtData = { ok: sources.aiTxtOk };

  const html = sources.html;
  const htmlFetched = sources.htmlOk && html.length > 0;

  // Run all 11 checks, each wrapped in try/catch
  const checks: DeepCheckResult[] = [];

  const runners: Array<() => DeepCheckResult> = [
    () => checkVisualHierarchy(html),
    () => checkMobileFirstUX(html, pageSpeedData),
    () => checkCTAPlacement(html),
    () => checkHeadingStructure(html),
    () => checkStructuredData(html),
    () => checkCrawlBudget(html, robotsData.text, robotsData.ok),
    () => checkIndexingSpeed(html, robotsData.text, robotsData.ok, sitemapData.ok, sitemapData.text),
    () => checkTrustSignals(html, url),
    () => checkSecurityHeaders(headers),
    () => checkMobileCheckout(html),
    () => checkSearchAndAIFoundations(html, robotsData.text, robotsData.ok, llmsData.ok, aiTxtData.ok),
  ];

  for (const runner of runners) {
    try {
      checks.push(runner());
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      checks.push({
        id: 'error',
        name: 'Check Failed',
        score: 0,
        status: 'fail',
        findings: [`Error running check: ${errorMsg}`],
        fix: 'This check encountered an error. Try running the audit again.',
      });
    }
  }

  const scoredChecks = checks.filter((check) => check.applicable !== false);
  const overallScore = scoredChecks.length > 0
    ? Math.round(scoredChecks.reduce((sum, c) => sum + c.score, 0) / scoredChecks.length)
    : 0;

  return { checks, overallScore, htmlFetched };
}

/**
 * Sequential convenience wrapper. The analyze route deliberately does not use
 * this: it calls fetchDeepCheckSources concurrently with the PageSpeed request
 * and then evaluateDeepChecks, so the two network phases overlap.
 */
export async function runDeepChecks(
  url: string,
  pageSpeedData: PageSpeedResult | null
): Promise<DeepChecksResult> {
  return evaluateDeepChecks(await fetchDeepCheckSources(url), pageSpeedData);
}
