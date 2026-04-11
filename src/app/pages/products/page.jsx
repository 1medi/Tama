import Link from "next/link";
import Box from "@/components/box";
import { departments, store } from "@/data/store";
import { categories, findProducts, prettyCategory } from "@/data/catalog";

export const metadata = {
  title: "Products | Tama Supermarket",
  description: "Search Filipino and Asian groceries, produce, snacks and more at Tama Supermarket.",
};

const PER_PAGE = 48;
const first = (v) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const q = first(params.q).slice(0, 100);
  const cat = first(params.cat);
  const dept = first(params.dept);

  const results = findProducts({ q, cat, dept });
  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, parseInt(first(params.page), 10) || 1));
  const shown = results.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const href = (n) => {
    const next = new URLSearchParams();
    if (q) next.set("q", q);
    if (cat) next.set("cat", cat);
    if (dept) next.set("dept", dept);
    if (n > 1) next.set("page", n);
    const qs = next.toString();
    return `/pages/products${qs ? `?${qs}` : ""}`;
  };

  const place =
    departments.find((d) => d.slug === dept)?.title || (cat && prettyCategory(cat));
  const title = q
    ? `Results for "${q}"${place ? ` in ${place}` : ""}`
    : place || "All Products";

  const numbers = [...new Set([1, page - 2, page - 1, page, page + 1, page + 2, pages])]
    .filter((n) => n >= 1 && n <= pages);

  return (
    <div className="tm-cols">
      <div className="tm-col-main">
        <Box
          as="h1"
          tone="orange"
          title={title}
          more={(q || place) && <Link href="/pages/products">Show all &raquo;</Link>}
        >
          <form action="/pages/products" className="tm-filter">
            {dept && <input type="hidden" name="dept" value={dept} />}
            {cat && <input type="hidden" name="cat" value={cat} />}
            <input
              key={q}
              type="search"
              name="q"
              defaultValue={q}
              aria-label={place ? `Search in ${place}` : "Search all products"}
              placeholder={place ? `Search in ${place}...` : "Search all products..."}
            />
            <button className="tm-btn" type="submit">Go</button>
          </form>
          <p className="tm-notice">
            <strong>Please note:</strong> the inventory shown here may not be accurate or
            up to date, and prices may change without notice. To confirm an item or price,{" "}
            <a href={store.instagram} target="_blank" rel="noopener noreferrer">
              message us on Instagram
            </a>
            .
          </p>

          {shown.length ? (
            <>
              <p className="tm-count">
                Showing {(page - 1) * PER_PAGE + 1} to {(page - 1) * PER_PAGE + shown.length} of{" "}
                {results.length.toLocaleString("en-CA")}
              </p>
              <ul className="tm-products">
                {shown.map((p, i) => (
                  <li key={`${p.name}-${i}`}>
                    <strong>{p.name}</strong>
                    <small>{prettyCategory(p.category)}</small>
                    <b className={p.price ? "" : "is-ask"}>{p.price ?? "Price in store"}</b>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="tm-empty">
              Nothing matched. Try a shorter word, or{" "}
              <Link href="/pages/products">see all products</Link>.
            </p>
          )}

          {pages > 1 && (
            <nav className="tm-pager" aria-label="Pages">
              {page > 1 && <Link href={href(page - 1)}>&laquo; Prev</Link>}
              {numbers.map((n, i) => (
                <span key={n}>
                  {i > 0 && n - numbers[i - 1] > 1 && <i>...</i>}
                  {n === page ? <b aria-current="page">{n}</b> : <Link href={href(n)}>{n}</Link>}
                </span>
              ))}
              {page < pages && <Link href={href(page + 1)}>Next &raquo;</Link>}
            </nav>
          )}
        </Box>
      </div>

      <aside className="tm-col-side">
        <Box title="All Aisles">
          <ul className="tm-aisles">
            {[...categories]
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((c) => (
                <li key={c.name}>
                  <Link
                    href={`/pages/products?cat=${encodeURIComponent(c.name)}`}
                    aria-current={c.name === cat ? "true" : undefined}
                  >
                    {prettyCategory(c.name)}
                  </Link>
                  <small>{c.count}</small>
                </li>
              ))}
          </ul>
        </Box>
      </aside>
    </div>
  );
}
