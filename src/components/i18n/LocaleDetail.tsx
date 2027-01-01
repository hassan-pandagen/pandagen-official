import type { Metadata } from "next";
import Link from "next/link";
import { alternatesFor, localeContentDates, localeTags, routes, urlFor, type DetailPage } from "@/lib/i18n/config";
import { details } from "@/lib/i18n/details";
import { getDictionary, type TranslatedLocale } from "@/lib/i18n/dictionaries";
import { ogImageForPath } from "@/lib/seo/og";
import { LocaleFooter, LocaleHeader } from "./LocalePage";

// All six French and German articles went up on the same day.
const PUBLISHED = "2026-12-23";

export function detailMetadata(locale: TranslatedLocale, page: DetailPage): Metadata {
  const { title, description } = details[locale][page];
  return {
    title: { absolute: `${title} | PandaCodeGen` },
    description,
    alternates: alternatesFor(page, locale),
    openGraph: {
      title,
      description,
      siteName: "PandaCodeGen",
      type: page === "training" ? "website" : "article",
      locale: localeTags[locale].replace("-", "_"),
      url: urlFor(page, locale),
      images: [ogImageForPath(routes[page].en)],
    },
  };
}

export default function LocaleDetail({ locale, page }: { locale: TranslatedLocale; page: DetailPage }) {
  const dict = getDictionary(locale);
  const { title, description, sections, related, source } = details[locale][page];
  const schema = {
    "@context": "https://schema.org",
    "@type": page === "training" ? "Service" : "Article",
    name: title,
    description,
    url: urlFor(page, locale),
    ...(page === "training"
      ? { provider: { "@type": "Organization", name: "PandaCodeGen", url: urlFor("home", locale) } }
      : { headline: title, datePublished: PUBLISHED, dateModified: localeContentDates[page], inLanguage: localeTags[locale], author: { "@type": "Organization", name: "PandaCodeGen", url: urlFor("about", locale) } }),
  };

  return (
    <main className="bg-paper text-charcoal">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LocaleHeader locale={locale} dict={dict} />
      <article className="mx-auto max-w-3xl px-6 py-12 md:py-20">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-6 text-xl leading-8 text-stone-700">{description}</p>
        {sections.map(({ heading, body, checks }) => (
          <section className="mt-10" key={heading}>
            <h2 className="text-2xl font-bold">{heading}</h2>
            <p className="mt-3 text-lg leading-8 text-stone-700">{body}</p>
            {checks && (
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-stone-700">
                {checks.map(item => <li key={item}>{item}</li>)}
              </ul>
            )}
          </section>
        ))}
        <div className="mt-10 grid justify-items-start gap-5 border-t border-stone-300 pt-7 font-semibold text-cognac underline underline-offset-4">
          {source && <a href={source.href}>{source.label}</a>}
          <Link href={routes[related][locale]}>{details[locale][related].title}</Link>
          <Link href={routes.contact[locale]}>{dict.common.ctaPrimary}</Link>
        </div>
      </article>
      <LocaleFooter locale={locale} dict={dict} page={page} />
    </main>
  );
}
