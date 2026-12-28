import Link from "next/link";
import { T, UI } from "./tokens";

export default function AsamCompactProof() {
  return <aside aria-label="A Step Above Medical results" className="mt-3 border-l-[3px] py-1 pl-4 lg:hidden" style={{ borderColor: T.accent, fontFamily: UI }}>
    <p className="text-base font-semibold leading-snug">“Because of them, our business has increased by six-fold.”</p>
    <p className="mt-1 text-xs">Jaime and Dillon Lynch, A Step Above Medical, video review</p>
    <p className="mt-3 text-2xl font-semibold">7 <span aria-hidden="true">→ </span><span className="sr-only">to </span>37 online bookings</p>
    <p className="mt-1 text-xs leading-relaxed">20 Sep to 19 Oct <span aria-hidden="true">→ </span><span className="sr-only">and then </span>20 Oct to 18 Nov 2026. Two 30-day periods; Google Ads spend rose about 27%.</p>
    <Link href="/work/a-step-above-medical" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">See the results and how we measured them</Link>
  </aside>;
}
