/**
 * Pricing-page FAQs, in the order they render.
 *
 * Single source so the visible text and the FAQPage JSON-LD in page.tsx cannot
 * drift apart. Structured data must mirror text a visitor can actually see; see
 * the history note in components/ui/FAQAccordion.tsx for why that rule exists.
 *
 * The four objection questions (WordPress-faster, busy season, partner or board,
 * should-not-migrate) were added 28 Aug 2026. They answer the standing sales
 * objections on the page rather than only on a call.
 */
import { POST_LAUNCH_SUPPORT, startingPrice } from "./company-facts";
import { buyerQuestion } from "./buyer-questions";

export interface PricingFaq {
  q: string;
  a: string;
}

export const pricingFaqs: PricingFaq[] = [
  buyerQuestion('project-team'),
  buyerQuestion('handover'),
  buyerQuestion('ai-choice'),
  buyerQuestion('hosting-transfer'),
  {
    // Added 10 Sep 2026, after Starter gained the content editor. The homepage
    // answers "do I need a developer every time". This answers the question that
    // follows it, which is the boundary, and the one a buyer is actually burned
    // by later. Search language checked the same day: "every change needs a
    // developer" recurs verbatim across Reddit, LinkedIn and agency posts, and
    // "web dev won't let us make changes, is this normal" is a real thread title.
    // The diagnostic in the last two sentences is adapted from a published test
    // that a buyer can run against their current site before they ever talk to
    // us. It is deliberately useful whether or not they buy.
    //
    // Corrected 11 Sep 2026. The first version opened "You change what the site
    // says. We change what it does." Clean, and wrong in the middle. A client
    // applying a discount, taking a booking or publishing a page is changing
    // what the site does, using functionality already delivered to them. The
    // real line is between operating delivered capability and building new
    // capability, not between words and behaviour. Keep the three levels.
    q: "What can I change myself, and what still needs you?",
    a: "There are three levels, and the middle one is the part people miss. You change what the site says. You also operate what it already does, so if your build includes discounts, bookings or a publishing workflow, running those is yours, not a support ticket. We build what it cannot do yet. In practice you edit the words on any page, swap images, update prices, dates, opening hours, staff and service entries, and add new items to any list the site already has, such as a new service, a new team member or a new blog post. That covers almost everything a business changes month to month. What still comes to us is a new page template, a new feature, or a change to how something works, and each is quoted before it starts. Here is a test you can run on your current site right now, before you speak to anyone: open your admin and count what you can actually edit. If the only thing listed is the blog, the rest of your site is hard coded, and every change that is not a blog post needs a developer.",
  },
  {
    q: "Do you have a minimum project size?",
    a: "No. A small project is welcome. Website builds start at $1,500 for up to 7 pages, on WordPress or custom. Repairs and focused improvements are quoted to their own scope. We agree the included work, price and running costs with you before starting.",
  },
  {
    q: "Which package should I start with?",
    a: "Starter begins at $1,500 for up to 7 pages, and you can edit your own words, images and business details. Growth begins at $3,500 for 8 to 20 pages, or a store with 51 to 500 products, and adds a content model built around your own collections. Scale begins at $5,000 for more than 20 pages, more than 500 products, subscriptions or custom commerce logic, or more than one language. A blog doesn't count as extra pages or change any of these prices. We set it up in your editor, and you write the posts. We usually write a new site's first two ourselves, at no extra cost, so you can see what you'd get each month before you decide on our Website Care & SEO Plan, from $500 a month. If you're moving an old site, its page count sets the package, and forwarding its old links to the right new pages is included. An old blog with hundreds of posts gets its own price in the quote, because we move and check every post. Anything bigger is quoted after a call. A small store is not automatically Scale: up to 50 products starts at Starter. We count products, not their sizes or colors. Pick the closest one. Extra pages or features are priced and written into your quote before anything starts. If none of these match what you have, call +1 (302) 773-8982 or email info@pandacodegen.com and we will quote it.",
  },
  {
    // 28 Dec 2026: goes with the code check and /services/website-takeover.
    q: "What does it cost to take over a website someone else built?",
    a: `It starts with a free written check, whatever state the site is in. If it's live, we quote the fixes from what we find, and we can then look after it on a monthly plan, from $500 a month. If it was never finished, or an AI tool built it, the next step is the code check, a fixed ${startingPrice("Code check")}. You get a written list and a price to finish it, and the ${startingPrice("Code check")} comes off the bill if you hire us for that work within 30 days.`,
  },
  {
    // 28 Dec 2026, owner: the old answer said most projects need no signed contract.
    q: "Will we sign a contract, and do you sign NDAs?",
    a: "Yes to both. Every project starts with a short written quote by email, and we go back and forth until the scope, price and dates are right. A small job can start once you accept the quote. For a bigger project we both sign a contract, which usually includes an NDA (a non-disclosure agreement). We sign an NDA with any client who wants one, so ask if you'd like it in place before you share anything.",
  },
  {
    q: "When do I pay?",
    a: "Websites, chatbots and automated workflows are usually paid 30% to start and 70% when the work is delivered. Business systems, including a CRM or portal on its own, are paid 30 / 40 / 30: 30% to start, 40% when you can review the working system, and the last 30% after a live test. We can agree a different split in writing. You can pay by card through Square, by PayPal, by bank transfer or by check. Your quote also states the currency, any tax, when payments are due, and what happens if the project pauses or is cancelled.",
  },
  {
    q: "Can I pay for my website in monthly installments?",
    a: "Yes, if your quote is $5,000 or more. That includes a CRM or portal on its own. The payment plan is 30% to start, 20% before launch, and the remaining 50% in up to six monthly payments after launch. The total is the same as paying in full: we don't add interest or a fee. If you take our maintenance or SEO plan, the installments can be billed with it. Your site is live and yours to use from launch, and your domain, content and business data stay yours throughout. We hand over the code and the hosting project when the final payment is made. Every amount and due date is written into your proposal before work starts.",
  },
  {
    q: "What if my project is bigger than Scale?",
    a: "Bigger stores, apps, multiple regions or heavy integration work are priced on their own after one call. Your quote names the team, what gets built, what does not, and the dates.",
  },
  {
    q: "What support is included?",
    a: POST_LAUNCH_SUPPORT,
  },
  {
    q: "When does the 100% refund apply?",
    a: "If we fail to deliver what your signed scope promised, you get back 100% of the fees paid under it. Your signed terms say how delivery is checked. It does not apply because you changed your mind, want a new direction, or want work that was never in the quote.",
  },
  {
    q: "Can't we just make our current WordPress site faster instead?",
    a: "Often yes, and sometimes that is the right answer. Caching, image handling and removing unused plugins will make a slow site measurably faster without rebuilding it. What that does not change is the shape of the problem: the same plugin count still needs updating, and the next update can still break checkout. So the question is not whether the site can be made faster, it is whether you want a faster version of the current arrangement or a different arrangement. If your diagnosis lands on one plugin or one slow API call, repair it. We publish guides that talk people out of migrations for exactly this reason.",
  },
  {
    q: "Should we wait until after our busy season?",
    a: "That is usually a priorities question rather than a timing one, and it is worth separating the two. A migration of the size we quote most often is a few weeks of work, and your existing site stays live until cutover, so waiting three months mostly moves the same three weeks later. The costs that continue while you wait are the ones you already pay: the plugin and hosting bills, the maintenance time, and the risk that a plugin update breaks something during your busiest period. If the real constraint is that nobody on your side has capacity to review work, that is a genuine reason to wait and we would rather you said so.",
  },
  {
    q: "How do I justify this to a business partner or my board?",
    a: "Most people in that position need support rather than permission, so tell us what they will want to see and we will put it in the scope document. That is usually three things: what exactly is being delivered and what is excluded, what the acceptance criteria are, and what happens if we fail to deliver them. Because pricing is fixed and the performance target is written in with a defined test method, the document itself answers most internal objections without you having to relay them.",
  },
  {
    q: "What if the honest answer is that we should not migrate?",
    a: "Then we say so, and there is no charge for reaching that conclusion. A migration is worth doing when the platform has become the constraint: the plugin stack is the product, nobody will update anything because something breaks each time, or nobody can say what code runs during a purchase. It is not worth doing because a page is slow, because a single feature is missing, or because custom code sounds better. We would rather lose the project than deliver a rebuild that changes the number without explaining it.",
  },
  {
    q: "How should I compare providers?",
    a: "Look past the headline price. Compare what is actually built, how your links get moved, what has to be working before you sign off, who owns the code, what you still pay monthly, and what happens if something breaks.",
  },
  {
    q: "What determines the quote?",
    a: "How many pages you have, how much of the design is custom, what the site connects to, whether you need accessibility or compliance work, how many people sign off, and your deadline. A new blog doesn't change the price, but moving hundreds of old posts does.",
  },
  {
    q: "What happens before you quote?",
    a: "We look at your current site, what you want it to do, how big it is, what it connects to, your timeline and your budget. Then we write down what we assumed and what we still need to know, before quoting.",
  },
  {
    q: "How is the 90+ performance target checked?",
    a: "Your quote names which pages we test and on what device. Each one has to score 90 or better on Google PageSpeed, three times in a row, before we hand over. That is a test-bench score. It is not a promise about your rankings, your revenue, or what happens after someone adds a new tool to the site.",
  },
  // Added 13 Nov 2026 from the owner's answers, after an assistant eval showed
  // visitors ask these and the site had no answer, so the assistant had to hand
  // every one of them to a founder.
  {
    q: "How many design revisions are included?",
    a: "Three rounds of design revisions. Small layout fixes after launch are included during your post-launch support period; after that, changes are quoted before work starts.",
  },
  {
    q: "Do you build mobile apps for iPhone and Android?",
    a: "Yes. We build iPhone and Android apps with React Native, using one shared codebase and the same accounts and data as your website, and we handle the App Store and Google Play submissions. If you don't need the app stores, an installable web app is a faster, lower-cost option. Tell us what kind of app you have in mind and who will use it, and we'll scope it with you.",
  },
  {
    q: "Can my website work like an app on phones?",
    a: "Yes. We build installable web apps: your site can be added to a phone's home screen and open full-screen like an app, using the same pages and logins, with no app store needed. We built one for Panda Patches, our founder-owned store.",
  },
  {
    q: "Do you build workflow automation?",
    a: "Yes. We connect forms, CRMs, payments, email and internal tools so routine steps run on their own. We can work with tools like Zapier or n8n, but we usually build automation in code, because it runs faster and you aren't paying per task. One automated workflow starts at $800, and a chatbot for your website at $1,500. Either one usually takes 2 weeks from your first payment. If we're waiting for your documents or logins, the 2 weeks pause until they arrive.",
  },
  {
    q: "Do you help with Google Maps and local search?",
    a: "Yes. We set up and improve your Google Business Profile and the local search basics on your website, such as your name, address and phone details, service areas and location pages. Nobody can guarantee a ranking.",
  },
  {
    q: "My WordPress site was hacked. Can you help?",
    a: "Yes. We review the site first, then clean it up, apply security patches and updates, and harden it against the same problem. Because every case is different, we quote after the review.",
  },
  {
    q: "Do you offer discounts for nonprofits?",
    a: "Yes. We offer nonprofit discounts, agreed in your written proposal.",
  },
  {
    q: "What hours do you work?",
    a: "Our team works remotely, and support is available Monday to Friday, 9 a.m. to 5 p.m. Eastern Time. Urgent problems are acknowledged within 1 hour during those hours and within 4 hours at any other time, weekends included. That's how soon we start, and the fix takes as long as the problem needs.",
  },
  {
    // 28 Dec 2026: visitors ask the assistant this. Same terms as the landing page, small-business
    // and redesign pages (audience-services.ts).
    q: "Who writes the words on my website?",
    a: "You do, or we do. We agree which before work starts. If we draft them, we work from your notes, you approve every line before launch, and the writing is quoted separately. Blog posts work the same way: you write them in your editor, or we write 4 a month on the Website Care & SEO Plan and you approve each one.",
  },
];
