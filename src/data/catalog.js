// "server-only" makes the build fail if a client component ever imports this
// file, so the raw inventory never ships to browsers.
import "server-only";
import rows from "./inventory.json";
import { departments } from "./store";

// Clover exports include wholesale costs. This repo and site must not.
if (rows.some((row) => "Cost" in row)) {
  throw new Error(
    'inventory.json contains the "Cost" column. Delete it before building or committing.'
  );
}

const SKIP_CATEGORIES = new Set(["Add A Bag", "Unscannable"]);

const normalize = (s) =>
  String(s ?? "").toLowerCase().replace(/[’‘`]/g, "'").trim();

function priceLabel(row) {
  const amount = Number(String(row["Price"] ?? "").replace(/[^0-9.]/g, ""));
  // Blank or $0.00 means sold by weight, or not priced in Clover yet.
  if (!(amount > 0)) return null;
  const unit = /^lb$/i.test(row["Price Unit"] ?? "") ? " / lb" : "";
  return `$${amount.toFixed(2)}${unit}`;
}

export const prettyCategory = (c) => c.replace(/\s*\\\s*/g, " / ");

const products = rows
  .filter((row) => {
    const isVariantHeader = row["Variant Attribute"] && !row["Price"];
    return (
      row["Name"]?.trim() &&
      !isVariantHeader &&
      row["Hidden?"] !== "Yes" &&
      !SKIP_CATEGORIES.has(row["Categories"]?.trim())
    );
  })
  .map((row) => ({
    name: row["Name"].trim().replace(/\s*\\\s*/g, " / "),
    category: row["Categories"]?.trim() ?? "",
    price: priceLabel(row),
    // Product codes are searchable but never rendered.
    search: normalize(
      [row["Name"], row["Categories"], row["SKU"], row["Product Code"]].join(" ")
    ),
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

export const productCount = products.length;

export const categories = Object.entries(
  products.reduce((counts, { category }) => {
    if (category) counts[category] = (counts[category] ?? 0) + 1;
    return counts;
  }, {})
)
  .map(([name, count]) => ({ name, count }))
  .sort((a, b) => b.count - a.count);

export function findProducts({ q = "", cat = "", dept = "" }) {
  const query = normalize(q);
  const deptCats = departments.find((d) => d.slug === dept)?.cats;
  return products.filter(
    (p) =>
      (!query || p.search.includes(query)) &&
      (!cat || p.category === cat) &&
      (!deptCats || deptCats.includes(p.category))
  );
}
