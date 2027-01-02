import Box from "@/components/box";
import { text } from "@/data/i18n";
import { pageMetadata } from "@/data/site";
import { store } from "@/data/store";

// page is "privacy" or "terms".
export const legalMetadata = (lang, page) =>
  pageMetadata(lang, `/pages/${page}`, {
    title: `${text[lang].nav[page]} | Tama Supermarket`,
    description: text[lang].meta[`${page}Text`],
  });

export default function LegalView({ lang, page }) {
  const t = text[lang];
  return (
    <Box as="h1" title={t.nav[page]}>
      <div className="tm-legal">
        <p>{t[page].intro}</p>
        {t[page].sections.map(([heading, body]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            {Array.isArray(body) ? (
              <ul>{body.map((line) => <li key={line}>{line}</li>)}</ul>
            ) : (
              <p>{body}</p>
            )}
          </section>
        ))}
        <h2>{t.nav.contact}</h2>
        <p><a href={`mailto:${store.email}`}>{store.email}</a></p>
      </div>
    </Box>
  );
}
