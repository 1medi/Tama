import "server-only";
import { localPath, text } from "./i18n";

// Public address of the site, used for canonical links, the sitemap and link
// previews. Set SITE_URL (e.g. https://example.com) wherever the site is
// hosted. Vercel's production domain is picked up automatically.
const raw =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
export const siteUrl = raw ? raw.replace(/\/+$/, "") : null;

export function pageMetadata(lang, path, { title, description, index = true }) {
  const t = text[lang];
  return {
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    title,
    description,
    // Without a known domain these would point at localhost, so leave them out.
    alternates: siteUrl
      ? {
          canonical: localPath(lang, path),
          languages: {
            "en-CA": localPath("en", path),
            tl: localPath("tl", path),
            "x-default": localPath("en", path),
          },
        }
      : undefined,
    robots: index ? undefined : { index: false, follow: true },
    openGraph: {
      type: "website",
      siteName: "Tama Supermarket",
      title,
      description,
      locale: t.locale,
      url: siteUrl ? localPath(lang, path) : undefined,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: t.meta.imageAlt }],
    },
    twitter: { card: "summary_large_image" },
  };
}
