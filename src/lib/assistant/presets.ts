export const assistantWelcome = {
  heading: "Let's talk about",
  accent: "your website.",
  body: "Ideas, improvements or costs. Ask away.",
} as const;

// What happens to a visitor's messages. The chat window shows this and the assistant answers
// from it, so the two can't disagree. It must match section 2.4 of /privacy: change both together.
// 28 Dec 2026: the window still said the AI provider "doesn't keep" messages, which stopped being
// true on 13 Nov when the assistant moved to Anthropic's API.
export const chatPrivacy =
  "Answers come from an AI and can contain mistakes. Our server sends your messages to Anthropic's Claude AI, which keeps them for a limited time and doesn't use them to train its models. We keep questions and answers for 90 days, with emails and phone numbers removed, to improve our answers. Our team can also see the conversation in Slack and may join in. Please don't share sensitive details.";
