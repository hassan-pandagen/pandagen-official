import styles from "./FaqRows.module.css";

// link: optional source link shown after the answer (2 Dec 2026); not part of FAQPage text.
export type FaqRow = { question: string; answer: string; link?: { href: string; text: string } };

/**
 * Native accordion; every answer is rendered in the initial HTML, so crawlers that read
 * the page source (Googlebot, Bingbot, GPTBot, ClaudeBot, PerplexityBot) and the FAQPage
 * data get the full text. Tools that read only rendered text see closed answers as empty.
 * No shared `name`: it made opening one answer close an answer in another list on the
 * same page (code review, 10 Oct 2026). Rows open independently.
 */
export default function FaqRows({
  faqs,
  className = "",
  showNumbers = false,
  openFirst = false,
}: {
  faqs: FaqRow[];
  className?: string;
  showNumbers?: boolean;
  openFirst?: boolean;
}) {
  return (
    <div className={`${styles.list} ${className}`} data-faq-list data-numbered={showNumbers || undefined}>
      {faqs.map((faq, index) => (
        <details key={faq.question} className={styles.row} open={openFirst && index === 0}>
          <summary className={styles.question}>
            {showNumbers && (
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
            <span className={styles.questionText}>
              {faq.question}
            </span>
            <span className={styles.toggle} aria-hidden="true" />
          </summary>
          <div className={styles.answer}>
            {faq.answer}
            {faq.link && <>{" "}<a href={faq.link.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{faq.link.text}</a></>}
          </div>
        </details>
      ))}
    </div>
  );
}
