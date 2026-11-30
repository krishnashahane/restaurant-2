/**
 * Public URL of the site, used for metadata, robots.txt and the sitemap.
 * Order of precedence: NEXT_PUBLIC_SITE_URL → Vercel production domain → localhost.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/+$/, "");
