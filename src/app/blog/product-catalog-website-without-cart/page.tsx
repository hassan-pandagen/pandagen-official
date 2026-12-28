import Image from "next/image";
import Link from "next/link";
import StackGuide, { GuideTable, stackGuideMetadata } from "@/components/blog/StackGuide";

const id = "product-catalog-website-without-cart";
export const metadata = stackGuideMetadata(id);

export default function Page() {
  return <StackGuide id={id}>
    <p><strong>Yes, a product catalog website can work without a cart. Give each product its own page, and replace the buy button with a quote form that already has the product filled in.</strong> It suits custom work, where you have to see the artwork, size or quantity before you can set a price. The customer sends the details, and you reply with a written price for that job. We built <Link href="/work/emblematic-studio">Emblematic Studio</Link> this way, with 22 custom products.</p>
    <p>For a few products, use a website builder or a WooCommerce plugin. Choose a custom site when customers must upload files or answer questions that are special to your trade.</p>
    <h2>What&apos;s the best way to build a catalog site with quotes?</h2>
    <GuideTable caption="Four ways to build a product catalog without checkout" headers={["Way to build it", "Choose it when", "Watch out for"]} rows={[
      ["Website builder with a form on each product page", "You have a few products and will run it yourself", "You may have to add each product to the form by hand"],
      [<><a key="yith" href="https://wordpress.org/plugins/yith-woocommerce-request-a-quote/" target="_blank" rel="noopener noreferrer">WooCommerce with a quote plugin</a></>, "You already use WordPress. The free YITH plugin can hide prices and cart buttons and email you the request", "It's another plugin to keep updated"],
      ["Custom site", "The quote needs file uploads or your own questions, or you want pages designed around the products", "It costs more at the start"],
      ["Online store", "You can set the price without looking at the job, or you need stock and shipping", "You pay for a checkout you may not use"],
    ]} />
    <p>Our websites start at $1,500, which covers a simple catalog of up to 50 products. Sites of 8 to 20 pages, or 51 to 500 products, start at $3,500, and more than 500 products start at $5,000. See <Link href="/pricing">our prices</Link>.</p>
    <h3>Is a free WooCommerce quote plugin enough?</h3>
    <p>For simple requests, often yes. We read the public descriptions of ten quote plugins on WordPress.org on 23 December 2026. Five say the free version can hide prices, one keeps that for its paid version, and four don&apos;t say. Only one lists file sharing in its free version. The plugins and what we read are in <a href="https://github.com/hassan-pandagen/pandagen-official/tree/main/docs/research/datasets/wordpress-quote-plugins-2026-12" target="_blank" rel="noopener noreferrer">our public data</a>. So if customers need to send artwork, test that before you choose a plugin.</p>
    <h2>Do you need a quote form or a cart?</h2>
    <p>Use a quote form when a person has to look at the job before you can set a price. Use a cart when you can set the price without looking. You can also do both: sell standard items through checkout, and take quotes for custom ones.</p>
    <p>Different prices don&apos;t rule out a cart. A store can charge more for a larger size, for example with a <a href="https://woocommerce.com/document/variable-product/">WooCommerce product that has size or colour options</a>.</p>
    <h2>What should the quote form ask?</h2>
    <p>Ask for the product, the size, the quantity, any artwork and how to reach the customer. Skip anything you don&apos;t need to set a price. Emblematic Studio&apos;s form asks for:</p>
    <ul>
      <li>the product, already filled in from the page the visitor came from</li>
      <li>size, quantity and backing (how the item fixes to a garment or surface)</li>
      <li>artwork, if they have it</li>
      <li>name, company, phone and email</li>
    </ul>
    <p>The form checks the file&apos;s type and size and emails everything to the studio. The website checks the artwork and passes it on by email. It doesn&apos;t keep a copy. Tell people when they&apos;ll hear back and whether you have a minimum order, and send a test request yourself every month. If more than one person answers requests, log each one in a shared list or CRM with a name beside it, so none sits in an inbox.</p>
    <figure><Image src="/work/emblematic-studio-quote-form.png" alt="The Emblematic Studio quote form: a short request for product, size, quantity and backing, followed by name, company, phone and email fields" width={1440} height={900} sizes="(min-width: 1000px) 960px, 100vw" /><figcaption>The quote form on Emblematic Studio, an independent client project.</figcaption></figure>
    <h2>How do you keep a catalog easy to update?</h2>
    <p>Keep one master list of products, and have every page and menu use it. On Emblematic Studio, one list of 22 products feeds the menus, the catalog page, the quote form and the sitemap, so nobody can update one and forget another.</p>
    <p>Write each product&apos;s materials, sizes and uses as text on its page, not only inside a photo or PDF, and say what the price depends on. Shoppers get an answer before they ask, and search engines and AI assistants can read it.</p>
    <p>If your staff change products often, keep that list in an editing screen such as Sanity, so they can update it without a developer. If products change a few times a year, a developer can keep the list in the site&apos;s code. When you stop selling something, send visitors from its old page to a similar product.</p>
    <p>We build catalog sites through our <Link href="/services/custom-engineering">custom website service</Link>. If your staff will edit the products, see our <Link href="/services/cms-development">Sanity CMS service</Link>, and if you need payment, stock or shipping, now or later, see <Link href="/services/ecommerce">online stores</Link>. Not sure which way fits? <Link href="/contact">Send us your product list</Link> and we&apos;ll tell you.</p>
    <h2>For developers: a free working example</h2>
    <p>You can skip this part if you&apos;re the owner: it&apos;s for whoever builds your site. The example isn&apos;t Emblematic Studio&apos;s code and holds no client data. It&apos;s four made-up products and a script that checks them, then builds the menu links, quote options and sitemap from that one list.</p>
    <ul><li><a href="/resources/product-catalog-example/catalog.mjs" download>Download catalog.mjs</a>: the sample products, the checks and the outputs.</li><li><a href="/resources/product-catalog-example/catalog.test.mjs" download>Download catalog.test.mjs</a>: tests for hidden products, duplicate addresses and broken links between products.</li><li><a href="/resources/product-catalog-example/LICENSE.txt" download>MIT license</a>: you can change and share the example freely.</li></ul>
    <p>Save both JavaScript files in one folder. With Node.js 22 or later installed, run:</p>
    <pre><code>{"node catalog.mjs\nnode --test catalog.test.mjs"}</code></pre>
    <p>The first command prints the menu links, quote options and sitemap. It doesn&apos;t write any files or connect to the internet. The second runs the tests.</p>
    <h2>What one product record looks like</h2>
    <pre><code>{'{\n  slug: "woven-labels",\n  name: "Woven labels",\n  published: true,\n  quoteable: true,\n  related: ["printed-labels"]\n}'}</code></pre>
    <GuideTable caption="What the example builds from its four sample products" headers={["Output", "Result", "Rule"]} rows={[
      ["Product pages", "3 page addresses", "Published products only."],
      ["Menu links", "3 links", "The same published products."],
      ["Quote form options", "2 options", "Published products that take quote requests. One of the three doesn't."],
      ["Sitemap", "3 URLs", "Full product URLs on your domain."],
      ["The unpublished prototype", "Left out everywhere", "Links to it from other products drop out too."],
    ]} />
    <p>The script stops with an error if two products share a slug or a related product doesn&apos;t exist, so the mistake shows up before the site is built, not after a customer finds it.</p>
    <h2>Try breaking it</h2>
    <p>Copy the first product and paste it again without changing its slug: the script reports a duplicate. Change a related slug to one that doesn&apos;t exist: it reports the missing product. Set a product&apos;s published flag to false: its page address, menu link, quote option and incoming related links all drop out together.</p>
    <p>The flag can&apos;t hide a page that&apos;s already live by itself. Your website has to apply the same rule when it serves pages, and an old product page should forward to a similar product or say the product is no longer sold. Leaving a page out of the sitemap doesn&apos;t take it out of Google either. Google explains <a href="https://developers.google.com/search/docs/crawling-indexing/remove-information" target="_blank" rel="noopener noreferrer">how to remove a page</a>.</p>
  </StackGuide>;
}
