# PandaCodeGen website

The code behind [pandacodegen.com](https://www.pandacodegen.com), the live website of PandaCodeGen, built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.

PandaCodeGen is a founder-led studio, run by Hassan Jamal and Imran Raza Ladhani. It builds websites and business systems (customer portals, online booking and payments, connected admin workflows), as well as WordPress websites, custom business websites and online stores, and it moves existing sites to a new platform. Search engines decide rankings, not PandaCodeGen.

You can read this code, but it's proprietary: no open-source license is granted.

## Stack

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4 and Framer Motion
- Pagefind static blog search
- Resend transactional email
- Google PageSpeed Insights for the public technical audit
- Optional, consent-gated GA4, Meta Pixel, Microsoft Clarity, Tawk.to, Cal.com, and Vercel Analytics

## Repository map

```text
src/
  app/                    Routes, metadata, policies, services, blog, and APIs
    api/audit/            Website analysis and opaque-token email summary
    api/submit-quote/     Text-only quote request handler
    editorial-policy/     Public evidence and corrections standard
    security/             Public security information
  components/
    audit/                Audit widget, results, and email dialog
    consent/              Granular default-deny consent controls
    layout/               Header and footer
    services/             Shared migration/service components
    ui/                   Forms, dialogs, search, and other primitives
  data/                   Blog and internal topical relationships
  hooks/                  Privacy-safe form funnel instrumentation
  lib/
    audit/                SSRF policy, rate limits, tokens, and audit scoring
    forms/                Quote request validation
  proxy.ts                Response security headers
docs/
  audit-2026-07-20/       Audit, remediation status, and rescoring
  product/                Product plans, strategy, feature specifications, and roadmaps
  research/               Competitive analysis, product audits, and keyword research by date
  operations/             Performance, release, and incident runbooks
```

The `/work` route lists our projects. Client work and founder-owned businesses are labelled separately.

## Local development

Prerequisites: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Copy [`.env.example`](.env.example) and configure the services you intend to use. `PAGESPEED_API_KEY` powers the public audit. Production form and audit routes require the durable Redis REST configuration and `AUDIT_RATE_LIMIT_SECRET`; they fail closed when those controls are unavailable.

The public audit accepts only public HTTP(S) sites on ports 80/443. It validates DNS and the connected peer on every redirect and bounds redirects, time, content type, and bytes. The quote route accepts only a small, allowlisted, text-only multipart body. Public uploads are disabled until an access-controlled quarantine and scanning workflow exists.

## Validation commands

| Command | Purpose |
|---|---|
| `npm run check` | Type-check, lint, and run the security-focused tests |
| `npm run build` | Production build and Pagefind index |
| `npm run audit:dependencies` | Query current npm advisories and fail on high/critical findings |
| `npm run smoke:release -- <origin>` | Check routes, hostile origins, headers, retired endpoints, and 404 behavior |
| `npm run seo:check -- --base-url <origin>` | Crawl the sitemap and enforce structural SEO checks |
| `npm run analyze` | Build with the bundle analyzer |

CI runs the relevant static, test, dependency, and build checks. See [SECURITY.md](SECURITY.md) for vulnerability reporting and [docs/operations/RELEASE_CHECKLIST.md](docs/operations/RELEASE_CHECKLIST.md) for release controls.

## Privacy and measurement

Optional browser vendors are default-denied until the corresponding consent choice is granted. Form progress and abandonment events are aggregate GA4 events emitted only after analytics consent; typed values, names, email addresses, phone numbers, and message content are never sent. See [docs/FORM_FUNNEL_ANALYTICS.md](docs/FORM_FUNNEL_ANALYTICS.md).

Code support and owner intent do not prove production activation. Exact vendor identifiers, denied/granted consent-network behavior, Redis/Resend configuration, and end-to-end lead delivery must be verified against the deployed Vercel project without exposing secrets.

Real-user performance should be evaluated with consented LCP, INP, and CLS distributions alongside controlled lab tests. See [docs/operations/PERFORMANCE_BUDGET.md](docs/operations/PERFORMANCE_BUDGET.md).

## Offer and published package terms

The first step is a free written check or a 15-minute call. Published prices are starting prices. The written quote gives one fixed price, which changes only if the client approves extra work in writing:

- Starter: from **$1,500**, with 15 calendar days of free post-launch support.
- Growth: from **$3,500**, with 30 calendar days of free post-launch support.
- Scale: from **$5,000**, with 30 calendar days of free post-launch support.
- Website with bookings, payments and a customer or staff portal: from **$10,000**.

Support starts on the day the site goes live. The canonical wording is `POST_LAUNCH_SUPPORT` in `src/data/company-facts.ts`.

Pages, features, integrations, and other additions are discussed and documented in written project terms accepted by both parties. For a straightforward project, that record may be a concise quote or order summary explicitly accepted in email or chat; regulated or complex work may use a detailed signed proposal, SOW, or master agreement. The published package defaults are 30% at onboarding and 70% at the agreed delivery milestone, plus 15 calendar days of free post-launch support for Starter or 30 calendar days for Growth and Scale, starting on launch day. A project may use different written terms.

When the accepted project terms include 100% contracted-scope protection, PandaCodeGen refunds the fees paid under that scope if it fails to deliver the promised deliverables. The project terms define the trigger, verification, cure process, and work-product consequences; this is not a preference or change-of-mind guarantee. A refund that is due or approved is started within 4 to 5 business days, while bank or payment-provider settlement may take up to 10-12 business days. The published performance default is a 90+ Lighthouse target on both mobile and desktop for the agreed representative pages, with all three recorded pre-handover runs for each agreed page/profile passing. Only provisions expressly included in the accepted project terms apply to an engagement.

## Company and claims status

PandaCodeGen was founded in February 2026. Hassan Jamal is Co-founder and Lead Engineer; Imran Raza Ladhani is Co-founder and Head of Marketing. Both work remotely from Karachi, Pakistan. The mailing and principal office address is 12250 S Kirkwood Rd, Apt 1128, Stafford, TX 77477, United States; it isn't a staffed office that clients can visit.

PandaCodeGen is the trading name of **Panda Group Ventures LLC**, a Wyoming company formed on 12 August 2026. The legal name is stored once in `src/data/company-facts.ts` and every surface reads from there.

The delivery/acceptance milestone, cancellation and cure process, support start event, and successful-project ownership/licensing timing must be confirmed for each engagement rather than copied from another client. On a full refund, the client keeps its content, data, brand assets, and client-owned accounts, while it receives no right to use unpaid/refunded custom code; PandaCodeGen retains its reusable tools, templates, and pre-existing code. Detailed case-study metrics, cost baselines, testimonial wording, attribution, and permission records also remain pending reconciliation before publication. These unresolved items are tracked in the [claims register](docs/CLAIMS_REGISTER.md) and must be settled in the accepted project terms where applicable.

[docs/audit-2026-07-20/AUDIT_REPORT.md](docs/audit-2026-07-20/AUDIT_REPORT.md) describes the older site as it was in July 2026. Third-party dependencies and assets retain their own license terms.
