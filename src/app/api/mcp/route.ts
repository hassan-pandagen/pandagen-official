// Website Cost Check: a free, read-only MCP connector (Streamable HTTP, stateless, no login).
// A fresh server per request: nothing is kept between calls and no request content is stored.
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { createServer } from "@/lib/cost-check/server";

async function handle(request: Request): Promise<Response> {
    const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    await createServer().connect(transport);
    return transport.handleRequest(request);
}

export const POST = handle;
export const GET = handle;
export const DELETE = handle;
