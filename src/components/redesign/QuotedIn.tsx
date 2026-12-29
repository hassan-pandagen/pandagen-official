import Link from "next/link";
import { editorialCoverage } from "@/data/editorial-coverage";

export function QuotedIn({ detailed = false }: { detailed?: boolean }) {
  const items = editorialCoverage.filter(item => item.id !== "womans-world");
  if (detailed) {
    // Homepage version: the three newest, with outlet, date and the real headline, plus the disclosure line.
    return (
      <aside aria-labelledby="home-quoted-in" className="mx-auto max-w-[1520px] px-6 py-10 md:px-10">
        <div className="border-t-4 border-cognac bg-paper px-5 py-6 sm:px-8 md:py-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 id="home-quoted-in" className="text-4xl leading-none uppercase md:text-5xl">Quoted in</h2>
            <Link href="/about/hassan#hassan-press" className="font-sans text-sm font-semibold text-cognac underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">See all</Link>
          </div>
          <ul className="mt-6 grid divide-y divide-black/15 border-y border-black/20 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {items.slice(0, 3).map(item => (
              <li key={item.id} className="py-5 lg:px-6 lg:first:pl-0 lg:last:pr-0">
                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-sans">
                  <span className="text-sm font-bold text-cognac">{item.publication}</span>
                  <time className="text-xs" dateTime={item.published}>{item.dateLabel}</time>
                </p>
                <a href={item.url} className="mt-2 block w-fit text-balance font-serif text-2xl leading-tight underline decoration-black/30 decoration-1 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4">{item.title}</a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed">Hassan answered questions from these publications, and they published his answers. All mentions were unpaid.</p>
          <p className="mt-6 border-t border-black/20 pt-5 text-base leading-relaxed">
            <strong>Interviewed by Goodfirms.</strong> Hassan talks about building custom software, automating daily operations and helping small businesses grow.{" "}
            <a href="https://www.goodfirms.co/company/panda-code-gen#interview" className="font-semibold text-cognac underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4">Read the interview</a>
          </p>
        </div>
      </aside>
    );
  }
  return (
    <aside aria-label="Quoted in" className="mx-auto max-w-[1520px] px-6 md:px-10">
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-3 border-y border-black/15 py-4">
        <p className="text-xs font-bold uppercase tracking-widest">Quoted in</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold">
          {items.map(item => (
            <li key={item.id}>
              <a href={item.url} className="underline decoration-black/30 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4">{item.publication}</a>
            </li>
          ))}
        </ul>
        <Link href="/about/hassan#hassan-press" className="text-sm text-cognac underline underline-offset-4 md:ml-auto">Read the contributions</Link>
      </div>
    </aside>
  );
}

export function EditorialCoverageList() {
  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2">
      {editorialCoverage.map(item => (
        <li key={item.id} className="border border-black/15 p-5 sm:[&:first-child:nth-last-child(odd)]:col-span-2">
          <p className="text-sm font-semibold">{item.publication} <span aria-hidden="true">&middot;</span> <time dateTime={item.published}>{item.dateLabel}</time></p>
          <a href={item.url} className="mt-2 block font-serif text-xl text-cognac underline underline-offset-4">{item.title}</a>
          <p className="mt-3 text-sm leading-relaxed">{item.topic}</p>
          {item.guide && <Link href={item.guide} className="mt-3 inline-block text-sm font-semibold underline underline-offset-4">Read Hassan&apos;s practical guide <span className="sr-only">for {item.publication}</span></Link>}
        </li>
      ))}
    </ul>
  );
}
