import { buildLlmsFullTxt } from '@/data/ai-reference';

// Serves /llms-full.txt: /ai-info as plain Markdown, built from the same
// sections (src/data/ai-reference.ts). Added 28 Nov 2026 at the owner's request.
// Noindex for the same reason as /llms.txt: readable by anything that asks,
// but kept out of search results as a near-duplicate of /ai-info.

export const dynamic = 'force-static';

export function GET(): Response {
    return new Response(buildLlmsFullTxt(), {
        headers: {
            'content-type': 'text/plain; charset=utf-8',
            'cache-control': 'public, max-age=0, must-revalidate',
            'x-robots-tag': 'noindex',
        },
    });
}
