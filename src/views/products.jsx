import Link from "next/link";
import Box from "@/components/box";
import External from "@/components/external";
import { categories, findProducts, isCategory, prettyCategory } from "@/data/catalog";
import { fill, localPath, text } from "@/data/i18n";
import { pageMetadata } from "@/data/site";
import { departments, store } from "@/data/store";

const PER_PAGE = 48;
const first = (v) => (Array.isArray(v) ? v[0] : v) ?? "";

// Unknown departments and aisles are dropped, so a crafted link can't put
// its own words on the page.
async function readParams(searchParams) {
  const params = await searchParams;
  const rawCat = first(params.cat);
  // The dropdown sends departments as cat=dept:slug; links use dept=slug.
  const fromSelect = rawCat.startsWith("dept:");
  const slug = fromSelect ? rawCat.slice(5) : first(params.dept);
  return {
    q: first(params.q).trim().slice(0, 100),
    cat: !fromSelect && isCategory(rawCat) ? rawCat : "",
    dept: departments.some((d) => d.slug === slug) ? slug : "",
    page: Math.max(1, parseInt(first(params.page), 10) || 1),
  };
}

function buildPath({ q, cat, dept }, page) {
  const next = new URLSearchParams();
  if (q) next.set("q", q);
  if (cat) next.set("cat", cat);
  if (dept) next.set("dept", dept);
  if (page > 1) next.set("page", page);
  const qs = next.toString();
  return `/pages/products${qs ? `?${qs}` : ""}`;
}

const placeName = ({ cat, dept }, lang) =>
  cat ? prettyCategory(cat, lang) : text[lang].departments[dept];

export async function productsMetadata(lang, searchParams) {
  const params = await readParams(searchParams);
  const t = text[lang];
  const name = placeName(params, lang) ?? t.products.title;
  const page = params.page > 1 ? ` (${fill(t.products.page, { n: params.page })})` : "";
  return pageMetadata(lang, buildPath(params, params.page), {
    title: `${name}${page} | Tama Supermarket`,
    description: t.meta.productsText,
    // Search results are endless near-copies, so keep them out of Google.
    index: !params.q,
  });
}

export default async function ProductsView({ lang, searchParams }) {
  const params = await readParams(searchParams);
  const { q, cat, dept } = params;
  const t = text[lang];
  const p = t.products;
  const base = localPath(lang, "/pages/products");

  const results = findProducts(params);
  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const page = Math.min(pages, params.page);
  const shown = results.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const href = (n) => localPath(lang, buildPath(params, n));

  const place = placeName(params, lang);
  const title = q ? fill(place ? p.resultsIn : p.results, { q, place }) : place || p.title;
  const numbers = [...new Set([1, page - 2, page - 1, page, page + 1, page + 2, pages])].filter(
    (n) => n >= 1 && n <= pages
  );
  const aisles = categories
    .map((c) => ({ ...c, label: prettyCategory(c.name, lang) }))
    .sort((a, b) => a.label.localeCompare(b.label));
  const selected = cat || (dept && `dept:${dept}`);

  return (
    <div className="tm-cols">
      <div>
        <Box
          as="h1"
          tone="orange"
          title={title}
          more={
            (q || place) && (
              <Link href={base}>{p.showAll} <span aria-hidden="true">&raquo;</span></Link>
            )
          }
        >
          <form action={base} className="tm-filter" key={`${q}|${selected}`}>
            <input type="search" name="q" maxLength={100} defaultValue={q} aria-label={t.search.label} placeholder={place ? fill(p.placeholderIn, { place }) : p.placeholder} />
            <select name="cat" defaultValue={selected} aria-label={p.aisleLabel}>
              <option value="">{p.everything}</option>
              <optgroup label={p.departments}>
                {departments.map((d) => (
                  <option key={d.slug} value={`dept:${d.slug}`}>{t.departments[d.slug]}</option>
                ))}
              </optgroup>
              <optgroup label={p.aisles}>
                {aisles.map((c) => (
                  <option key={c.name} value={c.name}>{c.label}</option>
                ))}
              </optgroup>
            </select>
            <button className="tm-btn" type="submit">{p.go}</button>
          </form>

          <p className="tm-notice">
            <strong>{p.noteLead}</strong> {p.note}{" "}
            <External t={t} href={store.instagram}>{p.noteLink}</External>.
          </p>

          {shown.length ? (
            <>
              <p className="tm-count">
                {fill(p.showing, {
                  from: (page - 1) * PER_PAGE + 1,
                  to: (page - 1) * PER_PAGE + shown.length,
                  total: results.length.toLocaleString("en-CA"),
                })}
              </p>
              <ul className="tm-products">
                {shown.map((item) => (
                  <li key={item.name}>
                    <strong lang={lang === "tl" ? "en" : undefined}>{item.name}</strong>{" "}
                    {item.categories[0] && <small>{prettyCategory(item.categories[0], lang)}</small>}{" "}
                    <b className={item.price ? undefined : "is-ask"}>{item.price ?? p.ask}</b>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="tm-empty">
              {p.empty} <Link href={base}>{p.emptyLink}</Link>.
            </p>
          )}

          {pages > 1 && (
            <nav className="tm-pager" aria-label={p.pages}>
              {page > 1 && (
                <Link href={href(page - 1)} prefetch={false} rel="prev">
                  <span aria-hidden="true">&laquo;</span> {p.prev}
                </Link>
              )}
              {numbers.map((n, i) => (
                <span key={n}>
                  {i > 0 && n - numbers[i - 1] > 1 && <i aria-hidden="true">...</i>}
                  <Link
                    href={href(n)}
                    prefetch={false}
                    aria-label={fill(p.page, { n })}
                    aria-current={n === page ? "page" : undefined}
                  >
                    {n}
                  </Link>
                </span>
              ))}
              {page < pages && (
                <Link href={href(page + 1)} rel="next">
                  {p.next} <span aria-hidden="true">&raquo;</span>
                </Link>
              )}
            </nav>
          )}
        </Box>
      </div>

      <nav className="tm-side" aria-label={p.allAisles}>
        <Box title={p.allAisles}>
          <ul className="tm-aisles">
            {aisles.map((c) => (
              <li key={c.name}>
                <Link
                  href={`${base}?cat=${encodeURIComponent(c.name)}`}
                  prefetch={false}
                  aria-current={c.name === cat ? "page" : undefined}
                >
                  {c.label}
                </Link>
                <small>{c.count}</small>
              </li>
            ))}
          </ul>
        </Box>
      </nav>
    </div>
  );
}
