import Link from "next/link";
import { CLIENT_REVIEWS } from "@/data/reviews";
import s from "@/components/redesign/CommercialPreview.module.css";
import v from "./ServicesPreview.module.css";

export default function MedicalServiceProof() {
  const review = CLIENT_REVIEWS.find(item => item.id === "a-step-above-medical-trustpilot");
  if (!review) throw new Error("Missing ASAM Trustpilot review");
  return <section aria-labelledby="medical-client-proof" className={`${s.section} ${s.sectionAlt}`}>
    <div className={s.wrap}>
      <p className={s.eyebrow}>Independent client / Medical training school</p>
      <div className={v.medicalProof}>
        <div>
          <h2 id="medical-client-proof" className={v.storyTitle}>Our medical client: a training school&apos;s website and staff portal.</h2>
          <p>We rebuilt the website for A Step Above Medical, a medical training school, so students pick a class and pay when they book. Before that, staff confirmed places and sent payment links by hand.</p>
          <p>When a student calls about a certificate, staff can open their record to check attendance, payment, signed paperwork and whether the email reached them.</p>
          <Link href="/work/a-step-above-medical" className={s.textLink}>See the system and results</Link>
        </div>
        <div>
          <figure className={v.medicalQuote}>
            <blockquote>&ldquo;{review.snippet}&rdquo;</blockquote>
            <figcaption>{review.name}<br /><a href={review.href} target="_blank" rel="noopener noreferrer" className={s.textLink}>Trustpilot review / {review.date}</a></figcaption>
          </figure>
          <Link href="/services/training-business-websites" className={s.textLink}>Run a training school? Explore booking systems</Link>
        </div>
      </div>
    </div>
  </section>;
}
