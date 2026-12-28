"use client";

import { useRef } from "react";
import { Send } from "lucide-react";
import { CheckCircle2 } from "@/components/ui/EditorialIcons";
import CalModalButton from "@/components/ui/CalModalButton";
import { PHONE } from "@/data/company-facts";
import { trackGAEvent } from "@/components/GoogleAnalytics";
import { useLeadFormFunnel } from "@/hooks/useLeadFormFunnel";
import { useSubmission } from "@/hooks/useSubmission";
import { QuoteLeadError, submitQuoteLead } from "@/lib/forms/submitQuoteLead";
import { focusOnShow } from "@/lib/focusOnShow";
import type { LeadFormCopy } from "@/lib/i18n/dictionaries/types";

const englishCopy: LeadFormCopy = {
  eyebrow: "Direct to the founders",
  heading: "What would you like help with?",
  intro:
    "A new website, an online store, a change to an existing site, or a question. Your message goes directly to Hassan and Imran.",
  nameLabel: "Name",
  emailLabel: "Email",
  urlLabel: "Your website",
  urlHint: "optional",
  detailsLabel: "Your message",
  detailsPlaceholder:
    "What would you like to build, change or ask? A sentence is plenty.",
  submit: "Send your message",
  submitting: "Sending…",
  successHeading: "Thank you, we have it.",
  successBody: "Hassan or Imran will reply from info@pandacodegen.com, usually within one business day.",
  directHeading: "Prefer a call or email?",
  directBody: "Both reach the founders directly.",
  bookLabel: "Book a 15-minute call",
  errorFallback: `We could not send your request. Please email info@pandacodegen.com or call ${PHONE.display}.`,
  errorRateLimited: "Too many quote requests. Please try again later.",
  honeypotLabel: "Leave this field empty",
  replyNote:
    "A founder replies, usually within one business day. Every message gets an answer, whether or not it turns into a quote.",
};

/**
 * Inline hero lead capture. This slot previously mounted the audit widget, which
 * converted no leads and produced the page's entire layout shift when its fallback
 * swapped for the real component. Everything here renders on first paint with no
 * dynamic import and no skeleton, so the column cannot shift before interaction.
 *
 * Deliberately four fields. The enterprise buyers who evaluate us over several
 * emails and calls do not convert on a homepage form, so the form is not trying to
 * win them. It catches the reader who arrived from a blog post and is not ready to
 * write an email yet. The direct email and call links below it are the path for
 * everyone who is.
 */
const CONTACT_EMAIL = "info@pandacodegen.com";

export default function HeroLeadForm({
  copy = englishCopy,
  locale = "en",
}: {
  copy?: LeadFormCopy;
  locale?: string;
}) {
  const submission = useSubmission();
  const isSubmitted = submission.status === "sent";
  const isLoading = submission.status === "sending";
  const formLoadedAtRef = useRef(0);

  const formFunnel = useLeadFormFunnel({
    formId: "hero_inline",
    active: !isSubmitted,
  });

  // Set on first interaction rather than in an effect: the server render must not
  // depend on a clock, and the API only needs a plausible fill duration.
  const stampFormLoad = () => {
    if (formLoadedAtRef.current === 0) formLoadedAtRef.current = Date.now();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // A second click or Enter while the first request runs does nothing (14 Nov 2026).
    const attempt = submission.start();
    if (attempt === null) return;
    formFunnel.markSubmitAttempt();

    const formData = new FormData(event.currentTarget);
    if (formData.get("website_url_confirm")) {
      formFunnel.markIgnored();
      submission.succeed(attempt);
      return;
    }
    try {
      await submitQuoteLead(formData, {
        source: "hero_form",
        pixel: { content_name: "Homepage Hero Enquiry", content_category: "Contact Form" },
        ga: { form: "hero_inline", locale },
        fallbackError: copy.errorFallback,
        formLoadedAt: formLoadedAtRef.current,
        locale,
      });
      formFunnel.markSubmitted();
      submission.succeed(attempt);
    } catch (submissionError) {
      const rateLimited = submissionError instanceof QuoteLeadError && submissionError.status === 429;
      formFunnel.markSubmitError(rateLimited ? "rate_limited" : "network_or_server");
      // Server errors are English only, so French and German pages show their own copy.
      // A 429 is the one refusal the visitor can act on, and the generic fallback sends
      // them to email instead of telling them to retry, so it gets its own line (22 Nov 2026).
      submission.fail(
        attempt,
        rateLimited
          ? copy.errorRateLimited
          : locale === "en" && submissionError instanceof Error
            ? submissionError.message
            : copy.errorFallback
      );
    }
  };

  return (
    <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-[0_16px_48px_-24px_rgba(28,25,23,0.2)]">
      <div className="px-6 pt-6 md:px-7 md:pt-7">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-cognac">{copy.eyebrow}</span>
      </div>

      {/* min-height holds the card steady when the success panel replaces the form */}
      <div className="min-h-[27rem] px-6 pb-6 pt-3 md:px-7 md:pb-7">
        {isSubmitted ? (
          <div role="status" aria-live="polite" className="flex h-full min-h-[24rem] flex-col items-center justify-center text-center">
            <CheckCircle2 className="h-12 w-12 text-cognac" aria-hidden="true" />
            <p ref={focusOnShow} tabIndex={-1} className="mt-5 text-xl font-bold text-charcoal outline-hidden">{copy.successHeading}</p>
            <p className="mt-2 max-w-xs text-sm leading-6 text-stone-600">{copy.successBody}</p>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-bold leading-tight text-charcoal md:text-2xl">{copy.heading}</h2>
            <p className="mt-3 text-sm leading-6 text-stone-600">{copy.intro}</p>

            <form
              onSubmit={handleSubmit}
              onFocusCapture={(event) => {
                stampFormLoad();
                formFunnel.onFocusCapture(event);
              }}
              onBlurCapture={formFunnel.onBlurCapture}
              onInvalidCapture={formFunnel.onInvalidCapture}
              className="mt-6 space-y-4"
              aria-busy={isLoading}
              noValidate={false}
            >

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-charcoal">
                  {copy.nameLabel} <span aria-hidden="true" className="text-cognac">*</span>
                  <input
                    required
                    type="text"
                    name="name"
                    maxLength={100}
                    autoComplete="name"
                    className="mt-1.5 w-full rounded-xl border border-stone-500 bg-white px-3 py-2.5 text-base font-normal normal-case tracking-normal text-charcoal outline-hidden transition-colors focus:border-cognac focus:ring-1 focus:ring-cognac"
                  />
                </label>
                <label className="block text-sm font-semibold text-charcoal">
                  {copy.emailLabel} <span aria-hidden="true" className="text-cognac">*</span>
                  <input
                    required
                    type="email"
                    name="email"
                    maxLength={254}
                    autoComplete="email"
                    className="mt-1.5 w-full rounded-xl border border-stone-500 bg-white px-3 py-2.5 text-base font-normal normal-case tracking-normal text-charcoal outline-hidden transition-colors focus:border-cognac focus:ring-1 focus:ring-cognac"
                  />
                </label>
              </div>

              <label className="block text-sm font-semibold text-charcoal">
                {`${copy.detailsLabel} `}
                <span className="font-normal text-stone-500">({copy.urlHint})</span>
                <textarea
                  name="details"
                  maxLength={5000}
                  rows={3}
                  placeholder={copy.detailsPlaceholder}
                  className="mt-1.5 w-full resize-y rounded-xl border border-stone-500 bg-white px-3 py-2.5 text-base font-normal text-charcoal outline-hidden transition-colors focus:border-cognac focus:ring-1 focus:ring-cognac"
                />
              </label>

              <label className="block text-sm font-semibold text-charcoal">
                {`${copy.urlLabel} `}
                <span className="font-medium normal-case text-stone-500">({copy.urlHint})</span>
                {/*
                  type="text", not type="url". The browser refuses to submit a
                  type="url" field unless it carries a scheme, so "www.acme.com"
                  produced "Please enter a URL" on a field labelled optional.
                  inputMode keeps the URL keyboard on mobile; the server
                  normalises a bare host to https before validating.
                */}
                <input
                  type="text"
                  inputMode="url"
                  name="currentUrl"
                  maxLength={2048}
                  autoComplete="url"
                  placeholder="example.com"
                  className="mt-1.5 w-full rounded-xl border border-stone-500 bg-white px-3 py-2.5 text-base font-normal normal-case tracking-normal text-charcoal outline-hidden transition-colors focus:border-cognac focus:ring-1 focus:ring-cognac"
                />
              </label>

              <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
                <label htmlFor="hero-website-confirm">{copy.honeypotLabel}</label>
                <input id="hero-website-confirm" name="website_url_confirm" tabIndex={-1} autoComplete="off" />
              </div>

              {submission.error ? (
                <p role="alert" className="text-sm font-semibold text-red-700">
                  {submission.error}
                </p>
              ) : null}

              <button
                type="submit"
                aria-disabled={isLoading}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-charcoal px-6 font-bold text-white transition-colors hover:bg-cognac aria-disabled:cursor-not-allowed aria-disabled:opacity-70"
              >
                {isLoading ? copy.submitting : copy.submit}
                {isLoading ? null : <Send className="h-4 w-4" aria-hidden="true" />}
              </button>

              {copy.replyNote ? (
                <p className="mt-3 text-center text-xs leading-5 text-stone-600">{copy.replyNote}</p>
              ) : null}
            </form>
          </>
        )}
      </div>

      {/* The consultative path. Buyers who run a multi-week evaluation want a human,
          not a form, and burying that behind a contact page adds friction for exactly
          the enquiries worth the most. */}
      <div className="border-t border-stone-200 bg-stone-50/60 px-6 py-5 md:px-7">
        <p className="text-sm font-semibold text-charcoal">{copy.directHeading}</p>
        <p className="mt-1.5 text-sm leading-6 text-stone-600">{copy.directBody}</p>
        <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            onClick={() => {
              trackGAEvent("cta_click", { cta: "email_founders", location: "hero_lead_form" });
            }}
            className="text-sm font-bold text-cognac underline-offset-4 hover:text-charcoal hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
          <a
            href={`tel:${PHONE.e164}`}
            onClick={() => {
              trackGAEvent("cta_click", { cta: "call_founders", location: "hero_lead_form" });
            }}
            className="text-sm font-bold text-cognac underline-offset-4 hover:text-charcoal hover:underline"
          >
            {PHONE.display}
          </a>
          <CalModalButton
            fallbackHref="https://cal.com/pandagen/discovery"
            className="text-sm font-bold text-cognac underline-offset-4 hover:text-charcoal hover:underline"
          >
            {copy.bookLabel}
          </CalModalButton>
        </div>
      </div>
    </div>
  );
}
