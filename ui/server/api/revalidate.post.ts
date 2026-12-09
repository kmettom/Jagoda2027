import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * On-demand updates: Sanity calls this when a project is published, changed
 * or deleted (a webhook set up in sanity.io/manage → API → Webhooks).
 *
 * 1. Checks the request really comes from Sanity (signed with the shared secret).
 * 2. Asks Vercel to rebuild the project pages, so the edit is live in seconds
 *    without a redeploy. All project pages are refreshed, because each one
 *    lists the other projects at the bottom.
 *
 * Vercel rebuilds a cached page when it's requested with the
 * "x-prerender-revalidate" header set to the bypass token (nuxt.config.ts).
 */
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const { sanityWebhookSecret, revalidateToken } = config;
  if (!sanityWebhookSecret || !revalidateToken) {
    throw createError({
      statusCode: 500,
      statusMessage: "Revalidation is not configured",
    });
  }

  const rawBody = (await readRawBody(event, "utf8")) ?? "";
  const signature = getHeader(event, "sanity-webhook-signature") ?? "";
  if (!isValidSignature(rawBody, signature, sanityWebhookSecret)) {
    throw createError({ statusCode: 401, statusMessage: "Invalid signature" });
  }

  // Every project page that exists now, plus the one just changed (its old address)
  const { projectId, dataset, apiVersion } = config.public.sanity as {
    projectId: string;
    dataset: string;
    apiVersion: string;
  };
  const query = encodeURIComponent(
    `*[_type == "project" && defined(slug.current)].slug.current`,
  );
  const { result: slugs = [] } = await $fetch<{ result?: string[] }>(
    `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?query=${query}`,
  );
  const changed = (JSON.parse(rawBody || "{}") as { slug?: string }).slug;
  const paths = [
    ...new Set(
      [...slugs, changed].filter(Boolean).map((s) => `/projects/${s}`),
    ),
  ];

  const origin = getRequestURL(event).origin;
  const results = await Promise.all(
    paths.map(async (path) => {
      const res = await fetch(`${origin}${path}`, {
        method: "HEAD",
        headers: { "x-prerender-revalidate": revalidateToken },
      }).catch(() => null);
      return { path, status: res?.status ?? "failed" };
    }),
  );
  return { revalidated: results };
});

// Sanity signs webhooks as "t=<timestamp>,v1=<signature>", where the signature
// is an HMAC-SHA256 of "<timestamp>.<body>" (base64url). Older than 5 min = rejected.
function isValidSignature(body: string, header: string, secret: string) {
  const parts = Object.fromEntries(
    header.split(",").map((part) => part.trim().split("=") as [string, string]),
  );
  const timestamp = Number(parts.t);
  if (!timestamp || !parts.v1) return false;
  if (Math.abs(Date.now() - timestamp) > 5 * 60 * 1000) return false;
  const expected = createHmac("sha256", secret)
    .update(`${timestamp}.${body}`)
    .digest("base64url");
  const a = Buffer.from(expected);
  const b = Buffer.from(parts.v1);
  return a.length === b.length && timingSafeEqual(a, b);
}
