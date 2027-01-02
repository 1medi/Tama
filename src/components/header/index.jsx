import Image from "next/image";
import Link from "next/link";
import External from "@/components/external";
import LangSwitch from "@/components/langSwitch";
import NavTabs from "@/components/navTabs";
import OpenNow from "@/components/openNow";
import ThemeToggle from "@/components/themeToggle";
import { localPath, text } from "@/data/i18n";
import { departments, store } from "@/data/store";

export default function Header({ lang }) {
  const t = text[lang];
  const home = localPath(lang, "/");
  const products = localPath(lang, "/pages/products");
  const tabs = [
    { name: t.nav.home, href: home },
    { name: t.nav.products, href: products },
    { name: t.nav.hours, href: `${home}#contact` },
    { name: t.nav.about, href: `${home}#about` },
    { name: t.nav.faq, href: `${home}#faq` },
  ];

  return (
    <header>
      <div className="tm-topline">
        <OpenNow t={t.status} />
        <div>
          <a href={store.phoneHref}>{store.phone}</a>
          <External t={t} href={store.instagram}>Instagram</External>
          <External t={t} href={store.facebook}>Facebook</External>
          <LangSwitch lang={lang} />
          <ThemeToggle night={t.night} day={t.day} />
        </div>
      </div>

      <div className="tm-masthead">
        <Link href={home} className="tm-logo">
          <Image src="/tama.svg" alt="Tama Supermarket" width={178} height={70} loading="eager" />
        </Link>
        <form action={products} className="tm-search" role="search">
          <input type="search" name="q" maxLength={100} aria-label={t.search.label} placeholder={t.search.placeholder} />
          <button type="submit" className="tm-btn">{t.search.button}</button>
        </form>
      </div>

      <NavTabs tabs={tabs} label={t.nav.main} />
      <nav className="tm-subnav" aria-label={t.nav.departments}>
        {departments.map((d) => (
          <Link key={d.slug} href={`${products}?dept=${d.slug}`} prefetch={false}>
            {t.departments[d.slug]}
          </Link>
        ))}
      </nav>
    </header>
  );
}
