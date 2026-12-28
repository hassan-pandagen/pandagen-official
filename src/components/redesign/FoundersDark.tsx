import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DISPLAY, MONO, T } from "@/components/redesign/tokens";

// ─────────────────────────────────────────────────────────────────────────────
// Founders, on dark. Redesign candidate, 24 Sep 2026. The names carry the
// scale; portraits stay secondary to the founders' roles and project evidence.
// ─────────────────────────────────────────────────────────────────────────────

const founders = [
  {
    first: "Hassan",
    last: "Jamal",
    title: "Co-founder & Lead Engineer",
    image: "/team/hassan.png",
    bio: "Your point of contact for the scope, development, testing and handover.",
    tags: ["WordPress Migrations", "E-Commerce Builds", "Speed Optimization", "Custom Platforms"],
    about: "/about/hassan",
    linkedin: "https://www.linkedin.com/in/hassan-jamal-713ba6228/",
    github: "https://github.com/hassan-pandagen",
  },
  {
    first: "Imran Raza",
    last: "Ladhani",
    title: "Co-founder & Head of Marketing",
    image: "/team/imran.png",
    bio: "Your point of contact for positioning, messaging and the journey from a first visit to an enquiry or booking.",
    tags: ["Positioning", "Customer Journeys", "Ecommerce", "Marketing Strategy"],
    about: "/about/imran",
    linkedin: "https://www.linkedin.com/in/imran-raza-ladhani/",
    github: null as string | null,
  },
];

export default function FoundersDark() {
  return (
    <section aria-labelledby="founders-title" className="px-6 py-10 md:px-10 md:py-14" style={{ backgroundColor: T.dark, color: T.onDark }}>
      <div className="mx-auto max-w-[1440px]">
        <h2 id="founders-title" style={{ fontFamily: DISPLAY, fontSize: "clamp(2.4rem, 4vw, 4rem)", lineHeight: 1.05 }}>Work directly with the founders.</h2>
        <ul className="mt-7 grid gap-6 md:grid-cols-2">
          {founders.map((f) => (
            <li key={f.last} className="border p-5 md:p-7" style={{ borderColor: T.onDarkRule, backgroundColor: "oklch(23% 0.008 55)" }}>
              <div className="flex items-center gap-5">
                <Image src={f.image} alt={`${f.first} ${f.last}`} width={96} height={96} className="h-24 w-24 shrink-0 object-cover" />
                <div><p className="text-xs uppercase tracking-wider" style={{ fontFamily: MONO, color: T.onDarkQuiet }}>{f.title}</p>
                  <h3 className="mt-2 text-2xl font-semibold">{`${f.first} ${f.last}`}</h3></div>
              </div>
              <p className="mt-5 max-w-[38rem] text-base leading-relaxed" style={{ color: T.onDarkQuiet }}>{f.bio}</p>
              <div className="mt-4 flex flex-wrap gap-5 text-sm">
                <Link href={f.about} className="underline underline-offset-4">Meet {f.first.split(" ")[0]}</Link>
                <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only">{` for ${f.first} (opens in a new tab)`}</span></a>
                {f.github && <a href={f.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4">GitHub <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only">{` for ${f.first} (opens in a new tab)`}</span></a>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
