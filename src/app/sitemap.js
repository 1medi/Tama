import { languages, localPath } from "@/data/i18n";
import { siteUrl } from "@/data/site";
import { departments } from "@/data/store";

const paths = [
  "/",
  "/pages/products",
  ...departments.map((d) => `/pages/products?dept=${d.slug}`),
  "/pages/privacy",
  "/pages/terms",
];

export default function sitemap() {
  // Sitemaps need full addresses; stay empty until the domain is known.
  if (!siteUrl) return [];
  const url = (lang, path) => siteUrl + localPath(lang, path);
  return paths.flatMap((path) =>
    languages.map((lang) => ({
      url: url(lang, path),
      alternates: { languages: { "en-CA": url("en", path), tl: url("tl", path) } },
    }))
  );
}
