"use client";

import { useEffect, useId, useRef } from "react";
import { PHONE } from "@/data/company-facts";
import { useLeadFormFunnel } from "@/hooks/useLeadFormFunnel";
import { useSubmission } from "@/hooks/useSubmission";
import { submitQuoteLead } from "@/lib/forms/submitQuoteLead";

const GENERIC_ERROR = `We could not send your request. Please email info@pandacodegen.com or call ${PHONE.display}.`;
const FIELD =
  "mt-1.5 w-full border border-stone-500 bg-white px-3 py-2.5 text-base font-normal text-charcoal outline-hidden transition-colors focus:border-cognac focus:ring-1 focus:ring-cognac";
const LABEL = "block text-sm font-semibold text-charcoal";

/**
 * Short free-audit form for a page an ad points to (26 Dec 2026, Imran's request).
 *
 * `leadLabel` is the first line of the message, so the inbox and the CRM both show which page
 * the lead came from. The CRM accepts a fixed list of lead sources, so this reuses `hero_form`.
 */
export default function FreeAuditForm({ formId, leadLabel }: { formId: string; leadLabel: string }) {
  const submission = useSubmission();
  const isSubmitted = submission.status === "sent";
  const isLoading = submission.status === "sending";
  const formLoadedAtRef = useRef(0);
  const thanksRef = useRef<HTMLParagraphElement>(null);
  const honeypotId = useId();
  const formFunnel = useLeadFormFunnel({ formId, active: !isSubmitted });

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  // On a phone the button sits below the message that replaces the form, so bring it into view.
  useEffect(() => {
    if (isSubmitted) thanksRef.current?.focus();
  }, [isSubmitted]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const attempt = submission.start();
    if (attempt === null) return;
    formFunnel.markSubmitAttempt();

    const answers = new FormData(event.currentTarget);
    if (answers.get("website_url_confirm")) {
      formFunnel.markIgnored();
      submission.succeed(attempt);
      return;
    }

    const formData = new FormData();
    for (const field of ["name", "email", "currentUrl"]) formData.set(field, String(answers.get(field) ?? ""));
    formData.set("details", `${leadLabel}\n\nBusiness: ${answers.get("businessName")}\nGoal: ${answers.get("goal")}`);

    try {
      await submitQuoteLead(formData, {
        source: "hero_form",
        pixel: { content_name: leadLabel, content_category: "Contact Form" },
        ga: { form: formId },
        fallbackError: GENERIC_ERROR,
        formLoadedAt: formLoadedAtRef.current,
      });
      formFunnel.markSubmitted();
      submission.succeed(attempt);
    } catch (error) {
      formFunnel.markSubmitError("network_or_server");
      submission.fail(attempt, error instanceof Error ? error.message : GENERIC_ERROR);
    }
  };

  return (
    <section
      id="free-audit"
      aria-labelledby="free-audit-title"
      className="relative scroll-mt-32 border border-stone-900/15 bg-stone-50 p-5 md:p-7 print:hidden"
    >
      <h2 id="free-audit-title" className="text-2xl font-bold leading-tight text-charcoal">Get a free audit</h2>
      {isSubmitted ? (
        <p ref={thanksRef} role="status" tabIndex={-1} className="mt-4 scroll-mt-40 text-lg leading-7 text-charcoal outline-hidden">
          Thank you. Hassan or Imran will email you within 24 hours.
        </p>
      ) : (
        <>
          <p className="mt-2 text-[15px] leading-6 text-stone-700">
            Send us your website and your goal. A founder checks up to three pages and emails you up to three things to fix, within 24 hours.
          </p>
          <form
            onSubmit={handleSubmit}
            onFocusCapture={formFunnel.onFocusCapture}
            onBlurCapture={formFunnel.onBlurCapture}
            onInvalidCapture={formFunnel.onInvalidCapture}
            aria-busy={isLoading}
            className="mt-4 space-y-3.5"
          >
            <div className="grid gap-3.5 sm:grid-cols-2">
              <label className={LABEL}>
                Name <span aria-hidden="true" className="text-cognac">*</span>
                <input required type="text" name="name" maxLength={100} autoComplete="name" className={FIELD} />
              </label>
              <label className={LABEL}>
                Email <span aria-hidden="true" className="text-cognac">*</span>
                <input required type="email" name="email" maxLength={254} autoComplete="email" className={FIELD} />
              </label>
              <label className={LABEL}>
                Business name <span aria-hidden="true" className="text-cognac">*</span>
                <input required type="text" name="businessName" maxLength={200} autoComplete="organization" className={FIELD} />
              </label>
              <label className={LABEL}>
                Website <span className="font-medium text-stone-600">(optional)</span>
                {/* type="text": a type="url" field refuses "example.com". The server adds https. */}
                <input type="text" inputMode="url" name="currentUrl" maxLength={2048} autoComplete="url" autoCapitalize="none" placeholder="example.com" className={FIELD} />
              </label>
            </div>
            <label className={LABEL}>
              What is your goal? <span aria-hidden="true" className="text-cognac">*</span>
              <input required type="text" name="goal" maxLength={300} autoComplete="off" placeholder="Example: more class bookings" className={FIELD} />
            </label>

            <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
              <label htmlFor={honeypotId}>Leave this field empty</label>
              <input id={honeypotId} name="website_url_confirm" tabIndex={-1} autoComplete="off" />
            </div>

            {submission.error ? <p role="alert" className="text-sm font-semibold text-red-700">{submission.error}</p> : null}

            <button
              type="submit"
              disabled={isLoading}
              className="press-feedback flex min-h-12 w-full items-center justify-center bg-charcoal px-6 py-3 font-bold text-white hover:bg-cognac disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? "Sending…" : "Get my free audit"}
            </button>
            <p className="text-center text-sm leading-6 text-stone-700">
              Free. No obligation. <a href="/privacy" className="font-medium underline underline-offset-2 hover:text-cognac">Privacy notice</a>
            </p>
          </form>
        </>
      )}
    </section>
  );
}
