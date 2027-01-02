// "server-only" makes the build fail if a client component ever imports this
// file, so the raw inventory never ships to browsers.
import "server-only";
import rows from "./inventory.json";
import { departments } from "./store";
import { text } from "./i18n";

// Clover exports include wholesale costs. This repo and site must not.
if (rows.some((row) => "Cost" in row)) {
  throw new Error(
    'inventory.json contains the "Cost" column. Delete it before building or committing.'
  );
}

const SKIP_CATEGORIES = new Set(["Add A Bag", "Unscannable"]);

// Plain lowercase words: no accents, apostrophes or punctuation.
const normalize = (s) =>
  String(s ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f'’‘`]/g, "")
    .replace(/[^a-z0-9.%]+/g, " ")
    .trim();

const isPerLb = (row) => /^lb$/i.test(row["Price Unit"] ?? "");
const amountOf = (row) =>
  Number(String(row["Price"] ?? "").replace(/[^0-9.]/g, ""));

// One label for all rows sharing a name: "$6.99", or "$6.99 - $9.99" when
// they differ, since nothing in the data says which one is which.
function priceLabel(group) {
  // Blank or $0.00 means sold by weight, or not priced in Clover yet.
  const priced = group.filter((row) => amountOf(row) > 0);
  if (!priced.length) return null;
  // Don't mix per-lb and each prices in one range.
  const perLb = priced.filter(isPerLb);
  const amounts = (perLb.length ? perLb : priced).map(amountOf);
  const low = Math.min(...amounts).toFixed(2);
  const high = Math.max(...amounts).toFixed(2);
  const range = low === high ? `$${low}` : `$${low} - $${high}`;
  return perLb.length ? `${range} / lb` : range;
}

export const prettyCategory = (c, lang = "en") =>
  text[lang].categories[c] ?? c.replace(/\s*\\\s*/g, " / ");

const visibleRows = rows.filter((row) => {
  const isVariantHeader = row["Variant Attribute"] && !row["Price"];
  return (
    row["Name"]?.trim() &&
    !isVariantHeader &&
    row["Hidden?"] !== "Yes" &&
    !SKIP_CATEGORIES.has(row["Categories"]?.trim())
  );
});

// Names that differ only in case, spacing or punctuation are the same product.
// A different brand, size or flavour in the name keeps items separate.
const groups = new Map();
for (const row of visibleRows) {
  const key = normalize(row["Name"]);
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(row);
}

const products = [...groups.values()]
  .map((group) => ({
    name: group[0]["Name"].trim().replace(/\s*\\\s*/g, " / "),
    categories: [
      ...new Set(group.map((row) => row["Categories"]?.trim()).filter(Boolean)),
    ],
    price: priceLabel(group),
    // Product codes are searchable but never rendered.
    search: normalize(
      group
        .flatMap((row) => [
          row["Name"],
          row["Categories"],
          text.tl.categories[row["Categories"]?.trim()],
          row["SKU"],
          row["Product Code"],
        ])
        .join(" ")
    ),
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

export const productCount = products.length;

export const categories = Object.entries(
  products.reduce((counts, product) => {
    for (const c of product.categories) counts[c] = (counts[c] ?? 0) + 1;
    return counts;
  }, {})
)
  .map(([name, count]) => ({ name, count }))
  .sort((a, b) => b.count - a.count);

// Every word must match. Short words must start a word in the product, so
// "ham" doesn't find shampoo. A trailing "s" is ignored: "noodles" = "noodle".
function matcher(q) {
  const words = normalize(q)
    .split(" ")
    .filter(Boolean)
    .map((w) => (w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w))
    .map((w) => (w.length <= 3 ? ` ${w}` : w));
  // A search of only symbols has no words and should find nothing.
  if (q.trim() && !words.length) return () => false;
  return (p) => words.every((w) => ` ${p.search}`.includes(w));
}

export const isCategory = (name) => categories.some((c) => c.name === name);

export function findProducts({ q = "", cat = "", dept = "" }) {
  const matches = matcher(q);
  const deptCats = departments.find((d) => d.slug === dept)?.cats;
  return products.filter(
    (p) =>
      (!cat || p.categories.includes(cat)) &&
      (!deptCats || p.categories.some((c) => deptCats.includes(c))) &&
      matches(p)
  );
}
