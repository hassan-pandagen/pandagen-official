import Link from "next/link";
import { MIGRATION_PROJECT_DETAILS } from "@/data/migration-projects";
import { CLIENT_REVIEWS } from "@/data/reviews";
import s from "@/components/redesign/CommercialPreview.module.css";
import v from "./ServicesPreview.module.css";

export default function MedicalServiceProof() {
  const project = MIGRATION_PROJECT_DETAILS.aStepAboveMedical;
  const review = CLIENT_REVIEWS.find(item => item.id === "a-step-above-medical-trustpilot");
  if (!review) throw new Error("Missing ASAM Trustpilot review");
  return <section aria-labelledby="medical-client-proof" className={`${s.section} ${s.sectionAlt}`}>
    <div className={s.wrap}>
      <p className={s.eyebrow}>Independent client / Medical training school</p>
      <div className={v.medicalProof}>
        <div>
          <h2 id="medical-client-proof" className={v.storyTitle}>A website connected to the work behind it.</h2>
          <p>A Step Above Medical needed students to book and pay online, and staff to manage classes, messages and certificates in one place. We rebuilt its WordPress site and connected the staff portal.</p>
          <p className={v.caveat}>This is medical training work. It is not a patient-record system or a clinical compliance case study.</p>
          <Link href="/work/a-step-above-medical" className={s.textLink}>See the system and results</Link>
        </div>
        <div>
          <figure className={v.medicalQuote}>
            <blockquote>&ldquo;{review.snippet}&rdquo;</blockquote>
            <figcaption>{review.name}<br /><a href={review.href} target="_blank" rel="noopener noreferrer" className={s.textLink}>Trustpilot review / {review.date}</a></figcaption>
          </figure>
          <details className={v.medicalMethod}>
            <summary>Booking results, dates and what changed</summary>
            <p>{project.firstMonthResult}</p>
            <p>{project.adBudgetNote} The comparison does not isolate the website&apos;s effect from other changes.</p>
          </details>
          <Link href="/services/training-business-websites" className={s.textLink}>Run a training school? Explore booking systems</Link>
        </div>
      </div>
    </div>
  </section>;
}
