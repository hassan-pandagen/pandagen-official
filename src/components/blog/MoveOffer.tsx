import Link from "next/link";
import WrittenCheckButton from "@/components/ui/WrittenCheckButton";

// 22 Nov 2026: the posts that bring most of our search traffic are about slow or
// breaking platforms, and their readers are the migration buyers. This puts the
// offer and the free written check in front of them. Facts match company-facts.ts.
// 30 Nov 2026: headline no longer says "without losing pages or links" (a promise we
// can't prove); it states the process. The refund line matches the terms page.
export default function MoveOffer({ platform }: { platform: string }) {
  return (
    <aside aria-label="Planning a move" className="my-10 rounded-xl border border-stone-300 bg-stone-50 p-6 md:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cognac">Planning a move</p>
      <h2 className="mt-2 text-2xl font-bold text-charcoal">Moving off {platform}? Every page is listed and every old URL redirected.</h2>
      <p className="mt-3 text-stone-700 leading-relaxed">
        Send us your site address. We’ll show you which pages to keep, where old links should go and how we’ll test them. A small site move starts at $1,500. You get a fixed price in writing before we start and a full refund if we don’t deliver the agreed work.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-5">
        <WrittenCheckButton location="blog_move_offer" className="inline-flex min-h-12 items-center bg-[#1C1917] px-6 py-3 text-[15px] font-medium text-white">
          Get your free written check
        </WrittenCheckButton>
        <Link href="/services/wordpress-migration" className="font-semibold text-cognac underline underline-offset-4">How a move works</Link>
      </div>
    </aside>
  );
}
