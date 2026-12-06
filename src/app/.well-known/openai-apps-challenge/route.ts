// Serves /.well-known/openai-apps-challenge: OpenAI's domain check for the Website Cost Check
// plugin (6 Dec 2026). It must return the token alone, as plain text. The token is public by design.
export const dynamic = 'force-static';

const TOKEN = 'EyvoD7_Ehibjd8LSqvcTjx0hCZnbvsqUWxUVBwFqH1s';

export function GET(): Response {
    return new Response(TOKEN, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
