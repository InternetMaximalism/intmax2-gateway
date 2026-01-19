import { addMetric, config, getSecureRandomString, logger } from "@intmax2-gateway/shared";
import type { Context } from "hono";
import type { ContentfulStatusCode } from "hono/utils/http-status";

const { L1_RPC_URLS, L2_RPC_URLS } = config;

const PROXY_TARGETS: Record<string, string[]> = {
  ethereum: L1_RPC_URLS,
  scroll: L2_RPC_URLS,
};

export const proxy = async (c: Context) => {
  const network = c.req.query("network");

  if (!network || !PROXY_TARGETS[network]) {
    return c.json({ error: "Invalid network parameter" }, 400);
  }

  const requestId = getSecureRandomString();
  const startTime = Date.now();
  const body = await c.req.json();

  for (const url of PROXY_TARGETS[network]) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        const duration = Date.now() - startTime;
        addMetric(requestId, duration);
        return c.json(await response.json(), response.status as ContentfulStatusCode);
      }

      logger.warn(`RPC proxy failed for ${url}: ${response.status} ${response.statusText}`);
    } catch (error) {
      logger.error(`RPC proxy error for ${url}: ${(error as Error).message}`);
    }
  }

  const duration = Date.now() - startTime;
  addMetric(requestId, duration);

  return c.json({ error: "All RPC endpoints failed" }, 502);
};
