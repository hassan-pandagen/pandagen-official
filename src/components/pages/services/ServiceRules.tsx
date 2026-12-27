import HeadingEmphasis from "@/components/redesign/HeadingEmphasis";
import Link from "next/link";
import { DISPLAY, T } from "@/components/redesign/tokens";
import type { ServiceRulesContent } from "./service-data";

/** What official rules ask of this kind of business, with the source beside each one (27 Dec 2026). */
export default function ServiceRules({ rules }: { rules: ServiceRulesContent }) {
  return <section id={rules.id ?? "rules"} aria-labelledby="rules-title" className="px-6 py-8 md:px-10 md:py-20" style={{ backgroundColor: T.paperHi }}>
    <div className="mx-auto max-w-[1250px]">
      <div className="grid gap-4 md:grid-cols-2 md:gap-12">
        <h2 id="rules-title" style={{ fontFamily: DISPLAY, fontSize: "clamp(2rem, 3.5vw, 3.5rem)", lineHeight: 1.15, color: T.ink, textWrap: "balance" }}><HeadingEmphasis text={rules.title} /></h2>
        <p className="text-[16px] leading-[1.65] md:self-end" style={{ color: T.body }}>{rules.intro}</p>
      </div>
      <div className="mt-6 border-t md:mt-8" style={{ borderColor: T.rule }}>
        {rules.rows.map(({ title, body, sources }) => <div key={title} className="grid gap-2 border-b py-5 md:grid-cols-[1fr_2fr] md:gap-12 md:py-6" style={{ borderColor: T.rule }}>
          <h3 className="text-[18px] font-semibold leading-snug" style={{ color: T.ink }}>{title}</h3>
          <div className="text-[16px] leading-[1.65]" style={{ color: T.body }}>
            <p>{body}</p>
            <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[14px]">{sources.map(({ label, href }) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4" style={{ color: T.accentText }}>{label}<span className="sr-only"> (opens in a new tab)</span></a>)}</p>
          </div>
        </div>)}
      </div>
      <p className="mt-5 max-w-[55rem] text-[15px] leading-[1.65] md:mt-6" style={{ color: T.body }}>{rules.note}{rules.data && <>{" "}<a href={rules.data.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4" style={{ color: T.accentText }}>{rules.data.label}<span className="sr-only"> (opens in a new tab)</span></a></>}</p>
      {rules.link && <p className="mt-4 text-[16px]"><Link href={rules.link.href} className="font-semibold underline underline-offset-4" style={{ color: T.accentText }}>{rules.link.label}</Link></p>}
    </div>
  </section>;
}
