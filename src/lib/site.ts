/**
 * Site-wide SEO and branding config. Canonical URLs and sitemap use this.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://www.threadsail.io).
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.threadsail.io";

export const SITE_NAME = "Threadsail";
export const SITE_TITLE = "Threadsail — Connect to your services";
export const SITE_DESCRIPTION =
  "One place to connect to IEP Mobile, Aegis, and more. Access all your Threadsail apps. Efficiency and simplicity for teams.";
