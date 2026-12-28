import Link from "next/link";
import { DISPLAY, T } from "./tokens";

const COVER = "/work/pandacodegen-reel-poster.webp";

// 27 Dec 2026, owner's decision: the 60-second work reel takes the place of the project
// slideshow in the hero. Only the cover image loads until someone presses play. The reel has
// music and no voice, so the line under it names the projects for anyone who can't see the
// video or doesn't play it, and links to each one.
//
// 28 Dec 2026, owner's decision: no caption file, because nobody speaks in it. "What the video
// shows" gives the pictures and the words on screen to anyone who can't see them (WCAG 2.2,
// 1.2.3). Change it together with the video.
function Project({ href, children }: { href: string; children: string }) {
  return <Link href={href} prefetch={false} className="underline decoration-black/30 underline-offset-4 hover:decoration-current">{children}</Link>;
}

export default function HomeReel() {
  return (
    <div>
      {/* On a desktop the cover is the biggest thing on the first screen, so ask for it early. On phones it sits lower down. */}
      <link rel="preload" href={COVER} as="image" media="(min-width: 1024px)" fetchPriority="high" />
      <video
        controls
        playsInline
        preload="none"
        poster={COVER}
        width={1280}
        height={720}
        className="block h-auto w-full rounded-[4px]"
        style={{ backgroundColor: T.dark, border: "6px solid " + T.dark, boxShadow: "0 24px 50px -24px rgba(28,25,23,0.55)" }}
        aria-label="PandaCodeGen work reel, 60 seconds, music only"
      >
        <source src="/work/pandacodegen-reel-720.mp4" type="video/mp4" />
      </video>
      <h2 className="mt-4 text-[26px] leading-[1.15] md:text-[30px]" style={{ fontFamily: DISPLAY, color: T.ink }}>See what we&apos;ve built</h2>
      <p className="mt-2 text-[15px] leading-[1.6]" style={{ color: T.body }}>
        60 seconds, music only: <Project href="/work/northdeck-group">NorthDeck Group</Project>,{" "}
        <Project href="/work/emblematic-studio">Emblematic Studio</Project>, <Project href="/work/ladies-4-jesus">Ladies 4 Jesus</Project>,{" "}
        <Project href="/work/mycustompatches">MyCustomPatches</Project>, <Project href="/work/panda-patches">Panda Patches</Project> (our own store),{" "}
        <Project href="/work/saforne">Saforne</Project> (a store in preview) and <Project href="/work/a-step-above-medical">A Step Above Medical</Project>.
      </p>
      <details className="mt-2 text-[15px] leading-[1.6]" style={{ color: T.body }}>
        <summary className="cursor-pointer py-1 underline decoration-black/30 underline-offset-4 hover:decoration-current">What the video shows</summary>
        <p className="mt-2">
          It opens on our name and the words &ldquo;You built the business. We build the rest.&rdquo; NorthDeck Group&apos;s
          security cameras come first, then its website. Emblematic Studio&apos;s logo is stitched in red thread, and Ladies 4 Jesus
          appears over a sunset. MyCustomPatches&apos; patches lead to its website and the line &ldquo;about 22 days to rebuild a
          ten-year-old store.&rdquo; The Panda Patches logo and a hoodie and bag from Saforne follow.
        </p>
        <p className="mt-2">
          A Step Above Medical gets the longest part: its logo, its website, and a class list filling up. The numbers on screen are
          170 emails its system sent students in the first 30 days, and online bookings, 7 in the 30 days before launch and 37 in the
          30 days after, with a note that its Google Ads spend also rose by about 27%. Last come our own order system and the words
          &ldquo;The next one is yours.&rdquo;
        </p>
      </details>
    </div>
  );
}
