"use client";

import { useSubmission } from "@/hooks/useSubmission";
import { focusOnShow } from "@/lib/focusOnShow";

const FALLBACK = "We could not record that just now. Please email info@pandacodegen.com.";

export default function DoNotShareForm() {
  const submission = useSubmission();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    const attempt = submission.start();
    if (attempt === null) return;
    try {
      const response = await fetch("/api/do-not-share", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        submission.succeed(attempt);
        return;
      }
      const body = (await response.json().catch(() => null)) as { error?: string } | null;
      submission.fail(attempt, body?.error ?? FALLBACK);
    } catch {
      submission.fail(attempt, FALLBACK);
    }
  }

  if (submission.status === "sent") {
    return (
      <p ref={focusOnShow} tabIndex={-1} role="status" className="rounded-xl border border-stone-300 bg-white p-5 text-charcoal outline-hidden">
        Done. We will not share information linked to that email address with advertising platforms, including for
        any enquiry it sends us in future.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <label htmlFor="dns-email" className="block text-sm font-semibold text-charcoal">
        The email address you used with us
      </label>
      <input
        id="dns-email"
        name="email"
        type="email"
        autoComplete="email"
        required
        maxLength={254}
        className="w-full rounded-xl border border-stone-500 bg-white px-4 py-3 text-charcoal"
      />
      <button
        type="submit"
        aria-disabled={submission.status === "sending"}
        className="rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white aria-disabled:opacity-60"
      >
        {submission.status === "sending" ? "Sending…" : "Do not share my information"}
      </button>
      {submission.status === "error" && (
        <p role="alert" className="text-sm text-red-700">
          {submission.error}
        </p>
      )}
    </form>
  );
}
