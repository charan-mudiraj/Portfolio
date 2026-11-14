import { siteUrl } from "../../lib/constants";
import { buildLlmsTxt } from "../../lib/llms";

// /llms.txt: plain-text version of the portfolio for AI assistants (see
// lib/llms.ts). Its links use the domain it was requested on, so it follows a
// custom domain without code changes. That makes it a (tiny) server route
// rather than a static file; the CDN caches it per domain.

// Only the Host header: Vercel routes requests by it, and it's part of the CDN
// cache key, unlike X-Forwarded-Host, which a client could set to poison it.
function requestOrigin(request: Request) {
  const host = request.headers.get("host") ?? "";
  if (!/^[a-z0-9.-]+(:\d+)?$/i.test(host)) return siteUrl;
  const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(host);
  return `${isLocal ? "http" : "https"}://${host}`;
}

export function GET(request: Request) {
  return new Response(buildLlmsTxt(requestOrigin(request)), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      // Cache at the CDN for an hour; a new deploy clears it anyway.
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
