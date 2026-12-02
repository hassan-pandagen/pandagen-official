import { COMPANY, COMMERCIAL, PROJECT_PRACTICES, type Fact } from './company-facts';

function answer(facts: readonly Fact[], label: string): string {
    const item = facts.find((fact) => fact.label === label);
    if (!item) throw new Error(`buyer-questions: missing fact ${label}`);
    return item.value;
}

/** Public answers only. Do not add private client records or unapproved policies. */
export const BUYER_QUESTIONS = [
    { id: 'company-history', q: 'How long has PandaCodeGen been operating, and who signs the contract?', a: `${answer(COMPANY, 'Founded')} ${answer(COMPANY, 'Contract history')}` },
    { id: 'company-ownership', q: 'Who owns the company, and where does the team work?', a: `${answer(COMPANY, 'Legal ownership')} ${answer(COMPANY, 'Delivery location')}` },
    { id: 'project-team', q: 'Who will actually build my project?', a: answer(PROJECT_PRACTICES, 'People doing the work') },
    { id: 'ai-development', q: 'Do you use AI tools to write code?', a: answer(PROJECT_PRACTICES, 'AI-assisted development') },
    { id: 'ai-choice', q: 'Can I ask you not to use AI tools on my project?', a: answer(PROJECT_PRACTICES, 'Choice about AI tools') },
    { id: 'ai-information', q: 'What information goes into your AI tools?', a: answer(PROJECT_PRACTICES, 'Information and AI tools') },
    { id: 'project-security', q: 'How will we agree access and security for our project?', a: answer(PROJECT_PRACTICES, 'Access and security requirements') },
    { id: 'review-evidence', q: 'Can I see a security review of your work?', a: answer(PROJECT_PRACTICES, 'Security review evidence') },
    { id: 'handover', q: 'What if we change developers or someone on your team is unavailable?', a: answer(PROJECT_PRACTICES, 'Continuity and handover') },
    { id: 'hosting-transfer', q: 'Can the hosting move into my own account?', a: answer(PROJECT_PRACTICES, 'Hosting transfer') },
    { id: 'support', q: 'What support is included after launch?', a: answer(COMMERCIAL, 'Post-launch support') },
] as const;

export function buyerQuestion(id: typeof BUYER_QUESTIONS[number]['id']) {
    const item = BUYER_QUESTIONS.find((question) => question.id === id);
    if (!item) throw new Error(`buyer-questions: missing question ${id}`);
    return { q: item.q, a: item.a };
}
