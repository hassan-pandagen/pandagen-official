import Image from "next/image";
import Link from "next/link";
import { portfolioProjects } from "@/data/portfolio";
import { DISPLAY, T } from "./tokens";
import ArrowLabel from "@/components/ui/ArrowLabel";

const selected = ["/work/a-step-above-medical", "/work/ladies-4-jesus", "/work/emblematic-studio"];

export default function SelectedWork() {
  return <section aria-labelledby="selected-work-title" className="px-6 pb-12 pt-3 md:px-10 md:pb-16" style={{ background: T.paper }}>
    <div className="mx-auto max-w-[1440px]">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h2 id="selected-work-title" className="text-3xl md:text-4xl" style={{ fontFamily: DISPLAY, color: T.ink }}>Projects to explore.</h2>
        <Link href="/work" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4" style={{ color: T.accentText }}><ArrowLabel>View the full portfolio</ArrowLabel></Link>
      </div>
      <ul className="grid gap-5 md:grid-cols-3">
        {selected.map(href => {
          const project = portfolioProjects.find(item => item.href === href)!;
          return <li key={href} className="min-w-0">
            <Link href={href} className="group block h-full border p-3 focus-visible:outline-2 focus-visible:outline-offset-4" style={{ background: T.paperHi, borderColor: "rgb(28 25 23 / 0.16)", color: T.ink }}>
              <div className="relative aspect-[16/9] overflow-hidden bg-white">
                <Image src={project.image!} alt={`${project.name} website`} fill sizes="(min-width: 768px) 31vw, 90vw" className="object-contain" />
              </div>
              <div className="px-1 pb-2 pt-4">
                <p className="text-xs uppercase tracking-wider" style={{ color: T.quiet }}>{project.relationship}{project.status ? ` / ${project.status}` : ""}</p>
                <h3 className="mt-2 text-xl font-semibold group-hover:underline">{project.name} <span aria-hidden="true">↗</span></h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: T.body }}>{project.label}</p>
              </div>
            </Link>
          </li>;
        })}
      </ul>
    </div>
  </section>;
}
