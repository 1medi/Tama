"use client";

import { usePathname } from "next/navigation";

const pages = ["/", "/pages/products", "/pages/privacy", "/pages/terms"];

// Goes to the same page in the other language, keeping any search or filter.
export default function LangSwitch({ lang }) {
  const path = usePathname();
  const base = path.replace(/^\/tl(?=\/|$)/, "") || "/";
  const page = pages.includes(base) ? base : "/";
  const other = lang === "tl" ? "en" : "tl";
  const href = other === "tl" ? `/tl${page === "/" ? "" : page}` : page;

  return (
    <a
      href={href}
      hrefLang={other}
      lang={other}
      onClick={(e) => {
        e.currentTarget.search = window.location.search;
      }}
    >
      {other === "tl" ? "Tagalog" : "English"}
    </a>
  );
}
