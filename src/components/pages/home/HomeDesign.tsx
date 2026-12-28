import HeadingEmphasis from "@/components/redesign/HeadingEmphasis";
import PriceAmount from "@/components/redesign/PriceAmount";
import Image from "next/image";
import Link from "next/link";
import PreviewShell from "@/components/redesign/PreviewShell";
import { CAL_BOOKING_URL } from "@/lib/booking";
import actions from "@/components/redesign/SalesActions.module.css";
import SystemProof from "@/components/redesign/SystemProof";
import { QuotedIn } from "@/components/redesign/QuotedIn";
import AsamCompactProof from "@/components/redesign/AsamCompactProof";
import { monthly, monthlyAiAverage } from "@/data/ai-referral-facts";
import { HOME_HEADLINE, HOME_INTRO } from "@/data/home-content";
import PaperShader from "@/components/visual/PaperShader";
import SelectedWork from "@/components/redesign/SelectedWork";
import HomeReel from "@/components/redesign/HomeReel";
import HowWeWork from "@/components/redesign/HowWeWork";
import ServicesGroups from "@/components/redesign/ServicesGroups";
import SlidingActions, { SlidingLabel } from "@/components/ui/SlidingActions";
import WrittenCheckButton from "@/components/ui/WrittenCheckButton";
import ProofSection from "@/components/redesign/ProofSection";
import FeaturesTrio from "@/components/redesign/FeaturesTrio";
import PricingFinder from "@/components/redesign/PricingFinder";
// The shared founder section uses the same selective italic/cognac heading accent.
import FoundersDark from "@/components/redesign/FoundersDark";
import FaqOpen from "@/components/redesign/FaqOpen";
import { T } from "@/components/redesign/tokens";

// The homepage design; src/app/page.tsx renders it. Built 23 Sep 2026 as the
// /preview/hero draft beside the old homepage, and moved here on 8 Oct 2026 when
// the /preview routes were removed.
//
// The H1 words and separate custom-build/WordPress price line are preserved.
// The owner approved the shorter explanation below on 10 October 2026. The
// opening pairs founder/work actions with the 60-second work reel, which took the place
// of a project slideshow on 27 December 2026.


const INK = T.ink;
const BODY = T.body;
// The two small lines under the buttons. A step darker than T.quiet: on phones the still
// background picture goes down to rgb(205,203,198) behind them, where T.quiet measured 4.17:1.
// This one measures 5.19:1 there (28 Dec 2026).
const QUIET = "oklch(42% 0.0102 84.6)";
const ACCENT = T.accentText; // text links: 7.78:1 on paper
const usdWhole = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;



// Fine grain, baked from the original SVG by scripts/generate-hero-grain.mjs.
// Tiling the image avoids SVG turbulence calculations during mobile paint.
const grain = 'url("/textures/hero-grain.webp")';

export default async function HeroPreview({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const condensed = (await searchParams).font !== "zodiak";
  const heroVars = condensed
    ? { "--hero-size": "clamp(2.25rem, 7.15vw, 7.25rem)", "--hero-lh": "0.96", "--hero-ls": "-0.01em" }
    : { "--hero-size": "clamp(2.125rem, 5.8vw, 6rem)", "--hero-lh": "1.02", "--hero-ls": "-0.03em" };
  return (
    <PreviewShell condensed={condensed}>
      <div className="relative overflow-hidden" style={heroVars as React.CSSProperties}>
        {/* Paper and light: a warm wash from the top left, a soft fold of shadow
            across the right, and grain over both. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: [
              "radial-gradient(120% 90% at 8% 0%, rgba(250,249,246,0.9) 0%, rgba(250,249,246,0) 55%)",
              "radial-gradient(70% 60% at 92% 40%, rgba(120,114,104,0.12) 0%, rgba(120,114,104,0) 70%)",
              "linear-gradient(115deg, rgba(0,0,0,0) 48%, rgba(90,85,78,0.06) 62%, rgba(0,0,0,0) 76%)",
            ].join(","),
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-multiply"
          style={{ backgroundImage: grain }}
        />
        {/* The shader is opaque and draws its own grain, so it covers the
            gradient and the SVG grain above once WebGL is ready. Those two are
            what shows before the first frame and if WebGL is unavailable. The
            SVG grain must stay UNDER the canvas: on top it darkened the shader's
            tones by a few percent and pushed the rail's grey text to 4.53:1. */}
        <PaperShader className="pointer-events-none absolute inset-0 h-full w-full" />
        {/* Fade the moving background into flat paper so the next section starts
            without a seam. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
          style={{ background: `linear-gradient(to bottom, rgba(235,233,228,0), ${T.paper})` }}
        />

      <section className="relative">
        <div className="relative mx-auto max-w-[1600px] px-6 pb-6 pt-6 md:px-10 md:pb-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] lg:gap-12 xl:gap-16">
            <div className="min-w-0">
              {/* 14 Nov 2026, Imran's brief: the lead moves from websites to websites and
                  business systems, with A Step Above Medical as the proof. The small-website
                  offer stays, as the second option (the price line below the buttons).
                  27 Dec 2026, owner: the video starts beside "your website". On a desktop the
                  first line runs over the top of the video's column. The second line stays in
                  its own column, so with enlarged text it wraps and never goes under the video. */}
              <h1
                className="hero-h1 mb-7 md:mb-8 lg:-mr-10 xl:-mr-14"
                style={{ fontFamily: "var(--display), Georgia, serif", fontWeight: condensed ? 400 : 700, color: INK, fontSize: "var(--hero-size)", lineHeight: "var(--hero-lh)", letterSpacing: "var(--hero-ls)" }}
              >
                {/* 21 Nov 2026, Imran's decision: "The system behind your website" leads, with
                    AI search as the second line (the paragraph below). */}
                <span className="block text-balance lg:whitespace-nowrap">{HOME_HEADLINE[0]}</span>{" "}
                <span className="block">
                  <HeadingEmphasis text={HOME_HEADLINE[1]} phrase="your website" />
                </span>
              </h1>
              <p className="max-w-[34rem] text-[18px] leading-[1.55] md:text-[20px]" style={{ color: BODY }}>
                {HOME_INTRO}
              </p>
              <SlidingActions variant="fill" className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-9">
                {/* 22 Nov 2026, journey review: the free written check is the main step for every
                    kind of buyer; the training system stays one click away as a text link below. */}
                <WrittenCheckButton
                  location="home_hero"
                  className="cta-solid inline-flex items-center justify-center gap-3 bg-[#1C1917] px-6 py-4 text-[16px] font-medium text-white"
                >
                  <SlidingLabel>Get your free written check</SlidingLabel>
                </WrittenCheckButton>
                <a
                  href={CAL_BOOKING_URL}
                  className={`${actions.button} press-feedback inline-flex items-center justify-center gap-3 border border-charcoal px-6 py-4 text-[16px] font-medium text-charcoal`}
                >
                  <span className="flex -space-x-2" aria-hidden="true">
                    <Image src="/team/hassan.png" alt="" width={28} height={28} className="h-7 w-7 shrink-0 rounded-full object-cover ring-2 ring-[#EBE9E4]" />
                    <Image src="/team/imran.png" alt="" width={28} height={28} className="h-7 w-7 shrink-0 rounded-full object-cover ring-2 ring-[#EBE9E4]" />
                  </span>
                  <SlidingLabel>Book a 15-minute call</SlidingLabel>
                </a>
              </SlidingActions>
              <p className="mt-6 text-[14px]" style={{ color: QUIET }}>
                Fixed price in writing · Pay in stages · US Eastern hours · No mandatory retainer
              </p>
              <p className="mt-3 text-[14px]" style={{ color: QUIET }}>
                <span className="block">Website and business systems from <PriceAmount value="$10,000" />, paid 30 / 40 / 30.</span>
                <span className="block">Custom websites from <PriceAmount value="$1,500" />, paid 30 / 70.</span>
              </p>

            </div>

            <div className="min-w-0 lg:pt-[calc(var(--hero-size)*var(--hero-lh)+1rem)]">
              <HomeReel />
              <AsamCompactProof />
            </div>
          </div>
        </div>
      </section>

      </div>

      {/* 14 Nov 2026, Imran's brief: the A Step Above proof sits directly under the
          hero, and the automation section follows it. */}
      {/* 21 Nov 2026, Imran's decisions: proof, summary, checklist, terms, prices, then
          the wider proof and reference sections. OneTeam left the homepage (the package
          says the same; its links are in WorkIndex and SystemProof) and ProcessSplit too
          (a short version is the "How it runs" row in HowWeWork). QuotedIn moved down
          to sit with the proof. */}
      {/* 10 Dec 2026, Hassan's decision: the Quoted in strip returns, below the first screen. */}
      <QuotedIn detailed />
      <SystemProof />
      {/* 22 Nov 2026, journey review: services moved from screen 14 to third, as one compact
          block; reviews moved up to follow the checklist. */}
      <ServicesGroups />
      <SelectedWork />
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-8 md:px-10">
              <p className="max-w-[48rem] text-[14px] leading-[1.6]" style={{ color: BODY }}>
                Panda Patches, our co-founder Imran’s store, averaged {usdWhole(monthlyAiAverage)} a month in revenue attributed to
                ChatGPT, Claude, Perplexity and other AI assistants from {monthly.averageLabel}, with no ad spend on
                those referrals.{" "}
                <Link href="/blog/ai-referral-revenue-2026" className="underline underline-offset-4" style={{ color: ACCENT }}>
                  How we measured it
                </Link>
              </p>
      </div>
      {/* 26 Oct 2026, owner-approved wording. "Services you hire us to deliver" keeps the
          promise to the scope bought: it doesn't say every plan covers every service. */}
      <FeaturesTrio />
      <ProofSection />
      <PricingFinder />
      <FoundersDark />
      <HowWeWork />
      <FaqOpen />
    </PreviewShell>
  );
}
