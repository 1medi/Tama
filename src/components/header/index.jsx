import Image from "next/image";
import Link from "next/link";
import OpenNow from "@/components/openNow";
import { departments, store } from "@/data/store";

const tabs = [
  { name: "Home", link: "/" },
  { name: "All Products", link: "/pages/products" },
  { name: "Hours & Map", link: "/#contact" },
  { name: "About", link: "/#about" },
  { name: "FAQ", link: "/#faq" },
];

export default function Header() {
  return (
    <header className="tm-header">
      <div className="tm-topline">
        <OpenNow />
        <span>
          <a href={store.phoneHref}>{store.phone}</a> |{" "}
          <a href={store.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </span>
      </div>

      <div className="tm-masthead">
        <Link href="/" className="tm-logo">
          <Image src="/tama.svg" alt="Tama Supermarket" width={178} height={70} priority />
        </Link>
        <form action="/pages/products" className="tm-search" role="search">
          <input type="search" name="q" aria-label="Search products" placeholder="Search products..." />
          <button type="submit" className="tm-btn">Search</button>
        </form>
      </div>

      <nav className="tm-tabs" aria-label="Main">
        {tabs.map((t) => (
          <Link key={t.name} href={t.link}>{t.name}</Link>
        ))}
      </nav>
      <nav className="tm-subnav" aria-label="Departments">
        {departments.map((d) => (
          <Link key={d.slug} href={`/pages/products?dept=${d.slug}`}>{d.title}</Link>
        ))}
      </nav>
    </header>
  );
}
