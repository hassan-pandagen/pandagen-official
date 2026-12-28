/**
 * The company's public social profiles, shown as icons in the footer and on the contact page.
 *
 * Only list an account here once it is live and secured. A link to a hacked or abandoned
 * account is worse than none: the old Instagram account was compromised on 22 Oct 2026, so it
 * is deliberately not listed. The replacement account (@pandacodegen_) was added on 23 Oct 2026.
 * YouTube was added on 28 Dec 2026 (owner). Its link uses the channel ID, which stays the same if
 * the @PandaCodeGen handle is ever renamed.
 *
 * LinkedIn, X, Facebook and YouTube come from ORGANIZATION_PROFILES in company-facts.ts, which is what search
 * engines are told about the company, so the icons and the hidden profile list agree.
 */
export type SocialId = "linkedin" | "x" | "instagram" | "facebook" | "youtube";

export interface SocialLink {
  id: SocialId;
  label: string;
  href: string;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { id: "linkedin", label: "PandaCodeGen on LinkedIn", href: "https://www.linkedin.com/company/pandacodegen" },
  { id: "x", label: "PandaCodeGen on X", href: "https://x.com/PandaCodeGen" },
  { id: "instagram", label: "PandaCodeGen on Instagram", href: "https://www.instagram.com/pandacodegen_/" },
  { id: "facebook", label: "PandaCodeGen on Facebook", href: "https://www.facebook.com/PandaCodeGen" },
  { id: "youtube", label: "PandaCodeGen on YouTube", href: "https://www.youtube.com/channel/UC1y9XKVWNpLJMh28zGf5C8w" },
];

/** The same profiles as one line of text, for /ai-info, llms.txt and llms-full.txt. */
export const SOCIAL_LINKS_TEXT = SOCIAL_LINKS.map((s) => `${s.label.replace("PandaCodeGen on ", "")} (${s.href})`).join(", ");
