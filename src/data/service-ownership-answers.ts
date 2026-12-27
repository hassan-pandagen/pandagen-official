/**
 * Buyer questions found in external search results and public support discussions.
 * Qualitative intent, not keyword-volume data. Reviewed 9 October 2026.
 * Visible service answers, FAQ schema and assistant knowledge share this source.
 */
import { SERVICE_PORTABILITY } from "./platform-portability";

export interface OwnershipAnswer {
  q: string;
  a: string;
  sources: readonly { label: string; href: string }[];
}
interface ServiceOwnership {
  heading: string;
  intro: string;
  answers: readonly OwnershipAnswer[];
}
const company = { label: "Our handover terms", href: "/ai-info/pricing-and-guarantees" };
const wpMove = { label: "WordPress migration guide", href: "https://developer.wordpress.org/advanced-administration/upgrade/migrating/" };
const wpExport = { label: "WordPress content export", href: "https://wordpress.org/documentation/article/tools-export-screen/" };
const shopify = { label: "Shopify backup and copying guide", href: "https://help.shopify.com/en/manual/shopify-admin/duplicate-store" };
const wooExport = { label: "WooCommerce customer and order export", href: "https://woocommerce.com/document/ordercustomer-csv-export/" };
const sanity = { label: "Sanity content export", href: "https://www.sanity.io/docs/content-lake/exporting-data" };
const webflow = { label: "Webflow code export", href: "https://help.webflow.com/hc/en-us/articles/33961386739347-How-do-I-export-my-Webflow-site-code" };
const wix = { label: "Wix website export limits", href: "https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere" };

export const SERVICE_OWNERSHIP: Record<string, ServiceOwnership> = {
  wordpress: {
    heading: "What do you own with a WordPress website?",
    intro: "A self-hosted WordPress website can move to another host, including its files and database. WordPress.com has different export and plan limits. A content download is not a complete working website: check the design, photos, plugins and accounts as well. The comparison below separates those parts.",
    answers: [
      { q: "Can I move my WordPress website to another host?", a: "Yes. A self-hosted WordPress site can move to another host by copying its files and database and updating the settings. Downloading only pages and posts leaves the theme, plugins and other site files behind. WordPress.com is a separate hosted service, so the available backup and moving tools depend on its plan.", sources: [wpMove, { label: "WordPress.com export options", href: "https://wordpress.com/support/export-an-entire-website-with-a-plugin/" }] },
      { q: "What do I receive when my WordPress website is finished?", a: "PandaCodeGen hands over the code and design files created for your project, written instructions and control of the production accounts. We also demonstrate the editing tasks agreed in your scope. A support plan is optional. Paid themes, plugins and hosting keep their own terms and costs, which your proposal identifies.", sources: [company] },
    ],
  },
  "wordpress-migration": {
    heading: "What can you keep when you move from WordPress?",
    intro: "You can keep your pages, posts, photos and web address. The design, the forms and whatever your plugins do have to be rebuilt or replaced. The table shows what WordPress lets you download and what needs work.",
    answers: [
      { q: "Can I keep my pages and blog posts when I leave WordPress?", a: "Yes. WordPress can put your pages, posts and comments into one file for importing elsewhere. Your design, plugins and uploaded photos aren't in that file, so we move the photos separately and agree what replaces each plugin. You check the moved content before launch.", sources: [wpExport, wpMove] },
      { q: "Will I lose my Google rankings if I move from WordPress to Next.js?", a: "Rankings can move up and down while Google works through the change, and nobody can promise yours won't. We list your old addresses, redirect each one that changes, and carry over titles, descriptions, canonical tags, posts and internal links. Google asks for redirects to stay in place for at least a year, so they do, and we check Search Console after launch.", sources: [{ label: "Google website move guidance", href: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" }] },
    ],
  },
  ecommerce: {
    heading: "What can you keep when you rebuild your online store?",
    intro: "An online store has more to move than its design. Products, customers, past orders and discounts each export differently. You can also keep Shopify or WooCommerce and change only the website your shoppers see. The table comes from both companies' own help pages.",
    answers: [
      { q: "Can I keep Shopify or WooCommerce and change my website?", a: "Yes. We can build a new website for shoppers while Shopify or WooCommerce keeps running products, payments and orders behind it. We check your checkout, apps and editing needs first. You carry on paying for that platform's plan, licences and usage.", sources: [{ label: "How headless commerce works", href: "/blog/what-is-headless-commerce" }] },
      { q: "Can I move my customers and past orders to a new store?", a: "Usually, with some work. Shopify's file import doesn't take past orders, so they come in through its Admin API or a migration app, named in your quote. WooCommerce needs a separate extension for full customer and order exports. We agree how far back to go, check a sample against the old store, and switch off staff order emails during the import so your team isn't flooded with old orders.", sources: [shopify, wooExport] },
    ],
  },
  woocommerce: {
    heading: "What can you keep when you move a WooCommerce store?",
    intro: "Moving a store to another host and rebuilding it on another system are two different jobs. A move copies all the files and the database. A rebuild works from product downloads and separate customer and order records. The table compares each part.",
    answers: [
      { q: "Can I move my WooCommerce store to another hosting company?", a: "Yes. The WordPress files and the database both have to be copied, because a product spreadsheet on its own isn't a backup of the store. Checkout, payment settings, plugins and the web address need testing before customers see the new copy. Paid plugin licences and the hosting plan need checking too.", sources: [wpMove] },
      { q: "Can I take my products, customers and orders out of WooCommerce?", a: "Yes. WooCommerce downloads products as a spreadsheet. Customer and order reports download too, but full records need a separate export extension. Stores set up before October 2023 may keep orders in WooCommerce's older storage, so check which one yours uses. If you're changing systems, test a few records in the new store before moving everything.", sources: [{ label: "WooCommerce product export", href: "https://woocommerce.com/document/product-csv-importer-exporter/" }, wooExport] },
    ],
  },
  wix: {
    heading: "What can you take when you leave Wix?",
    intro: "Leaving Wix usually means rebuilding the website, because Wix does not offer a complete site download that runs on another host. Some business records and uploaded files can be downloaded separately. Your website address is another account to check. The table separates the design, content and records you may want to keep.",
    answers: [
      { q: "Can I move my Wix website to another platform?", a: "A Wix website cannot be downloaded as a complete working site for another host. Moving away means rebuilding the design and checking how to recover each type of content. Some Wix records have download tools, but those downloads do not recreate the website. Keep the Wix account active until the agreed content and files are safely copied.", sources: [wix] },
      { q: "Can I keep my website address if I leave Wix?", a: "Yes, if you control the domain and keep it registered. Wix says a domain registered with Wix can point to another website, or move to another registrar when transfer rules allow. Moving the registration is different from rebuilding the site. Check business email settings as part of the change, before cancelling services.", sources: [{ label: "Using a Wix domain elsewhere", href: "https://www.wix.com/blog/wix-domain-with-another-website" }, { label: "Wix domain transfer rules", href: "https://support.wix.com/en/article/transferring-your-wix-domain-away-from-wix-2477749" }] },
    ],
  },
  squarespace: {
    heading: "What can you take when you leave Squarespace?",
    intro: "Squarespace lets you download some website content, but the download does not include the design or every page type. Photos, products and order records need their own checks. Moving to a new platform is therefore a content move and a rebuild, rather than a complete copy of the existing website.",
    answers: [
      { q: "Can I move my Squarespace website to another platform?", a: "Squarespace can export some content in a file intended for WordPress, but it does not export the website design, styling or every page type. Store information uses separate downloads. A move to another platform therefore needs a rebuild and a content check, rather than treating the export as a finished website.", sources: [{ label: "Squarespace website export", href: "https://support.squarespace.com/hc/en-us/articles/206566687-Export-your-site-content" }] },
      { q: "Can I keep my blog posts and pictures when I leave Squarespace?", a: "Squarespace's website export includes one blog and supported text and image blocks, with limits on what it carries. Images still need checking and some files may need downloading separately. Before cancelling Squarespace, compare the copied pages and files with the live site so missing content can be recovered while access is available.", sources: [{ label: "Squarespace content export limits", href: "https://support.squarespace.com/hc/en-us/articles/206566687-Export-your-site-content" }] },
    ],
  },
  webflow: {
    heading: "What can you take when you leave Webflow?",
    intro: "On a paid Workspace plan you can download a Webflow site's code, but it doesn't carry every working feature. Blog content, store records and forms each need their own plan. Webflow's Enterprise custom hosting is a different option: the site runs elsewhere and stays connected to Webflow.",
    answers: [
      { q: "Can I host my Webflow website somewhere else?", a: "Yes, in one of three ways. A paid Workspace plan lets you download the code for another host, with limits on content and working features. Enterprise custom hosting runs the site elsewhere and keeps a connection to Webflow. A rebuild replaces the editor, forms and store as well. The right one depends on what your business needs to keep.", sources: [webflow, { label: "Webflow Enterprise custom hosting", href: "https://help.webflow.com/hc/en-us/articles/46223183211155-Webflow-custom-hosting-overview" }] },
      { q: "Will my Webflow blog, forms and store still work after a code export?", a: "Not on their own. Webflow's ordinary code export leaves out its content editor and its store, and forms need a new way to send messages. Your content downloads separately. Plan and test a replacement for each before you switch hosting. Enterprise custom hosting works differently.", sources: [webflow] },
    ],
  },
  gohighlevel: {
    heading: "What can you keep when you change your GoHighLevel website?",
    intro: "You can change the website and keep the CRM. Your contacts, pipelines and calendars stay in GoHighLevel, and we connect the new site to them. HighLevel doesn't support exporting a website to another platform, so the pages have to be rebuilt.",
    answers: [
      { q: "Can I keep GoHighLevel as my CRM and rebuild my website?", a: "Yes. We build a custom website and connect it to the forms, calendars and pipelines you want to keep. The proposal names each connection, and we test them before launch. Your GoHighLevel subscription carries on, and rebuilding the website doesn't move or copy your CRM automations.", sources: [{ label: "Keep GoHighLevel and replace the website", href: "/blog/gohighlevel-keep-crm-replace-website" }] },
      { q: "Can I export my GoHighLevel website and edit it elsewhere?", a: "No. HighLevel's help center says there's no supported way to export a website for editing on another platform. Copying a page from the browser can guide a rebuild, but it isn't an editable copy of the site. We rebuild the pages in code you own and keep the text and images you want. Business records download separately, so save them before you close the account.", sources: [{ label: "HighLevel website export limits", href: "https://help.gohighlevel.com/support/solutions/articles/155000007342-can-highlevel-websites-be-exported-" }] },
    ],
  },
  "cms-development": {
    heading: "What do you keep with a website you can edit?",
    intro: "You keep the code we write, your Sanity project with its content, the domain, written instructions and a walkthrough. Hosting is in your name too, unless you take it with our care plan. Content in Sanity can be downloaded, though another editor may need it converted first.",
    answers: [
      { q: "Can I update my website without calling a developer?", a: "Yes, for everything in your editor: words, photos, prices, posts and new pages of the kinds we build. We show you how before launch and leave written instructions. A new design, feature or kind of page is still development work, and we quote it before starting. The handover notes say which is which.", sources: [{ label: "Our editing and training commitments", href: "/ai-info" }, company] },
      { q: "Can I take my content with me if I change website editors?", a: "Yes. Sanity lets you download your content along with the images and files you uploaded. A different editor may need it converted before importing. You also keep the site's code and notes, so another developer can see how it was built.", sources: [sanity, company] },
    ],
  },
  "backend-development": {
    heading: "What do you keep after a backend build?",
    intro: "You keep the database, the accounts and the code we write, with notes on how it all runs. If you ever change providers, the database is only one part of the move. Uploaded files, logins and connected services each need their own plan.",
    answers: [
      { q: "Can I take my business data with me if I change providers?", a: "Yes. On Supabase you can export your database records. A database backup doesn't include uploaded files, so those need their own copy, and the app and its connections have to be checked at the new provider. You also keep the project code and documentation.", sources: [{ label: "Supabase backup scope", href: "https://supabase.com/docs/guides/platform/backups" }, company] },
      { q: "Can another developer manage the backend after you build it?", a: "Yes. They get the code we wrote, the documentation and access to the live accounts, which is what they need to take it over. If we host it, we move the hosting to an account in your name when you ask or when our work ends. Provider plans and outside licences carry on under their own terms.", sources: [company] },
    ],
  },
  "custom-engineering": {
    heading: "What do you own after a custom software project?",
    intro: "You get the code and design files we create for your project, the documentation and control of the live accounts. That's the same for a portal, a dashboard or a web application. Outside software and services keep their own licence terms.",
    answers: [
      { q: "Do I get the source code for my custom software?", a: "Yes. Our published handover terms include the project code and design files we create for you, the documentation and control of the live accounts. You keep your own copy if you take a care plan. Outside software keeps its own licence, so getting the project files doesn't make you the owner of every tool inside it.", sources: [company] },
      { q: "Will my application stop working if I end your support plan?", a: "No, it keeps running. You'll need someone to look after hosting, renew the outside services it uses and install updates. If we host it, we move the hosting to an account in your name when you ask or when our work ends. The handover notes list what needs attention.", sources: [company] },
    ],
  },
  "ai-seo": {
    heading: "What do you keep when AI SEO work ends?",
    intro: "Monthly AI SEO work with PandaCodeGen is optional. If you end it, the page changes stay on your website, the site keeps running, and you keep the files and reports we made. Your proposal names the pages and changes in the monthly scope.",
    answers: [
      { q: "Do I keep the website changes if I stop monthly SEO work?", a: "Yes. The changes stay on your website, and you keep the project files and documentation you've paid for. Hosting and other providers are separate bills that carry on. Your written proposal says what the monthly service delivers.", sources: [company] },
      { q: "Does adding FAQs or AI markup guarantee that AI will cite my website?", a: "No. Google says structured data isn't required for its AI answers, and there's no special markup to add. What helps is a useful page with clear answers and accurate sources. Google and the other AI companies decide which pages to use, so we can improve yours and measure what shows, but we can't promise citations or rankings.", sources: [{ label: "Google's guide to AI features", href: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" }] },
    ],
  },
};

// 10 Oct 2026, code review: these answers are shown by OwnershipCompare, which a
// service page renders only when SERVICE_PORTABILITY has an entry for it. The FAQ
// schema, the assistant and the migration page all read them through
// serviceOwnershipAnswers(), so it returns them only where the section is on the
// page, and the build fails if an entry here has no section to appear in. That
// keeps the structured data from ever listing a question the page does not show.
for (const slug of Object.keys(SERVICE_OWNERSHIP)) {
  if (!(slug in SERVICE_PORTABILITY)) {
    throw new Error(`SERVICE_OWNERSHIP["${slug}"] has no SERVICE_PORTABILITY entry, so its answers would appear in FAQ schema but not on the page.`);
  }
}

export function serviceOwnershipAnswers(slug: string): readonly OwnershipAnswer[] {
  if (!(slug in SERVICE_PORTABILITY)) return [];
  return SERVICE_OWNERSHIP[slug]?.answers ?? [];
}
