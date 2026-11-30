import Link from "next/link";
import FaqRows, { type FaqRow } from "@/components/ui/FaqRows";
import styles from "@/components/ui/FaqRows.module.css";

export default function BlogFaq({
  faqs,
  heading = "Common questions",
  id = "faq-heading",
  guideLink,
  standalone = false,
}: {
  faqs: FaqRow[];
  heading?: string;
  id?: string;
  guideLink?: { href: string; label: string };
  standalone?: boolean;
}) {
  if (faqs.length === 0) return null;

  return (
    <section
      className={standalone ? styles.editorial : `${styles.editorial} ${styles.editorialInArticle}`}
      aria-labelledby={id}
      data-blog-faq
    >
      <div className={styles.editorialIntro}>
        <h2 id={id}>{heading}</h2>
        {guideLink && (
          <Link href={guideLink.href}>
            {guideLink.label} <span aria-hidden="true">↑</span>
          </Link>
        )}
      </div>
      <FaqRows faqs={faqs} showNumbers={false} openFirst />
    </section>
  );
}
