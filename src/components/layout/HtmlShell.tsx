"use client";

import { usePathname } from "next/navigation";
import { localeFromPathname, type Locale } from "@/lib/i18n/config";

const SKIP: Record<Locale, string> = {
  en: "Skip to main content",
  fr: "Aller au contenu principal",
  de: "Zum Hauptinhalt springen",
};

/** Puts the cursor on <main>, so a screen reader says where it landed. The tabindex goes again when the
    cursor moves on: left there, a click on any text would focus the whole page. */
function skipToMain(event: React.MouseEvent) {
  const main = document.querySelector("main");
  if (!main) return;
  event.preventDefault();
  main.tabIndex = -1;
  main.addEventListener("blur", () => main.removeAttribute("tabindex"), { once: true });
  main.focus({ preventScroll: true });
  main.scrollIntoView({ behavior: "instant" });
}

/**
 * Renders the document shell so that `<html lang>` reflects the active locale
 * in the server-rendered HTML (not only after hydration).
 *
 * `usePathname` is resolved during static rendering, so every prerendered page
 * ships the correct `lang` attribute in its HTML source and the route stays
 * static. Reading the request headers in the root layout would have produced
 * the same value but would have opted every route, including the 77 blog
 * routes, out of static generation.
 */
export default function HtmlShell({
  bodyClassName,
  children,
}: {
  bodyClassName: string;
  children: React.ReactNode;
}) {
  const locale = localeFromPathname(usePathname() ?? "/");

  return (
    <html
      lang={locale}
      prefix="og: https://ogp.me/ns# article: https://ogp.me/ns/article#"
    >
      <body className={bodyClassName} suppressHydrationWarning>
        {/* For keyboard and screen reader users (WCAG 2.4.1). Pressed before the page's scripts have
            loaded, it lands on the empty #main-content that SiteNav and RestyledShell put after the
            header. Until 29 Dec 2026 that id was on a div around the whole page: the link skipped
            nothing, and a click on any text sent the next Tab back to the logo. */}
        <a
          href="#main-content"
          onClick={skipToMain}
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-charcoal focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:font-bold focus:no-underline focus:outline-2 focus:outline-cognac"
        >
          {SKIP[locale]}
        </a>
        {children}
      </body>
    </html>
  );
}
