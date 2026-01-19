import { addMetric, getSecureRandomString } from "@intmax2-gateway/shared";
import type { MiddlewareHandler } from "hono";

export const proxyMiddleware = (targetUrl: string): MiddlewareHandler => {
  return async (c, _) => {
    const url = new URL(c.req.url);
    const proxyUrl = new URL(url.pathname + url.search, targetUrl);

    const headers = new Headers(c.req.raw.headers);
    headers.delete("host");

    const proxyRequest = new Request(proxyUrl.toString(), {
      method: c.req.method,
      headers: headers,
      body: c.req.method !== "GET" && c.req.method !== "HEAD" ? c.req.raw.body : null,
    });

    const requestId = getSecureRandomString();
    const startTime = Date.now();

    const response = await fetch(proxyRequest);

    const duration = Date.now() - startTime;
    addMetric(requestId, duration);

    const responseHeaders = new Headers(response.headers);

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: responseHeaders,
    });
  };
};
