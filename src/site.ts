// One place for the site's public details. Swap these when the custom domain exists.

/** Support address. Used in the footer, on every page, and in the app (LegalLinks.supportEmail). */
export const CONTACT_EMAIL = "pillo.app.support@gmail.com";

/** Pages reached through the hash router: #/privacy, #/terms, #/support. */
export const ROUTES = ["privacy", "terms", "support"] as const;
export type Route = (typeof ROUTES)[number];

export const LAST_UPDATED = "4 December 2026";

/** Public files live under Vite's base path (/Pillo-Website/ on GitHub Pages). */
export const asset = (name: string) => `${import.meta.env.BASE_URL}${name}`;

export function routeFromHash(hash: string): Route | null {
  const match = /^#\/([a-z]+)\/?$/.exec(hash);
  if (!match) return null;
  return (ROUTES as readonly string[]).includes(match[1]) ? (match[1] as Route) : null;
}
