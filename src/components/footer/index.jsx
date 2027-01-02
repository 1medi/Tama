import Link from "next/link";
import { localPath, text } from "@/data/i18n";
import { store } from "@/data/store";

export default function Footer({ lang }) {
  const t = text[lang];
  const home = localPath(lang, "/");
  const links = [
    [home, t.nav.home],
    [localPath(lang, "/pages/products"), t.nav.products],
    [`${home}#about`, t.nav.about],
    [`${home}#contact`, t.nav.contact],
    [`${home}#faq`, t.nav.faq],
    [localPath(lang, "/pages/privacy"), t.nav.privacy],
    [localPath(lang, "/pages/terms"), t.nav.terms],
  ];
  return (
    <footer className="tm-footer">
      <nav aria-label={t.nav.footer}>
        {links.map(([href, name]) => (
          <Link key={href} href={href} prefetch={false}>{name}</Link>
        ))}
      </nav>
      <p>© 2017 Tama Supermarket LTD. {t.rights} {store.address}</p>
    </footer>
  );
}
