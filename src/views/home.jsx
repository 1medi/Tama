import Image from "next/image";
import Link from "next/link";
import Box from "@/components/box";
import External from "@/components/external";
import Featured from "@/components/featured";
import Map from "@/components/map";
import StoreHours from "@/components/storeHours";
import { categories, findProducts, prettyCategory, productCount } from "@/data/catalog";
import { fill, localPath, text } from "@/data/i18n";
import { pageMetadata, siteUrl } from "@/data/site";
import { brands, departments, formatHour, store } from "@/data/store";

export const homeMetadata = (lang) =>
  pageMetadata(lang, "/", {
    title: text[lang].meta.homeTitle,
    description: text[lang].meta.homeText,
  });

const clock = (h) => `${String(h).padStart(2, "0")}:00`;

// Tells search engines the address, phone and hours.
function structuredData(lang) {
  const week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const s = store.specialHours;
  const month = s && `${s.year}-${String(s.month).padStart(2, "0")}`;
  return {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    name: store.name,
    description: text[lang].meta.homeText,
    url: siteUrl ? siteUrl + localPath(lang, "/") : undefined,
    image: siteUrl ? `${siteUrl}/og.jpg` : undefined,
    telephone: "+1-604-559-9593",
    foundingDate: "2017",
    currenciesAccepted: "CAD",
    paymentAccepted: "Cash, Debit, Credit Card",
    address: {
      "@type": "PostalAddress",
      streetAddress: "698 Kingsway",
      addressLocality: "Vancouver",
      addressRegion: "BC",
      addressCountry: "CA",
    },
    hasMap: store.directions,
    sameAs: [store.instagram, store.facebook],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: week,
      opens: clock(store.hours.opens),
      closes: clock(store.hours.closes),
    },
    specialOpeningHoursSpecification: s
      ? {
          "@type": "OpeningHoursSpecification",
          opens: clock(s.opens),
          closes: clock(s.closes),
          validFrom: `${month}-01`,
          validThrough: `${month}-${new Date(Date.UTC(s.year, s.month, 0)).getUTCDate()}`,
        }
      : undefined,
  };
}

export default function HomeView({ lang }) {
  const t = text[lang];
  const h = t.home;
  const products = localPath(lang, "/pages/products");
  const special = store.specialHours;
  const specialValues = special && {
    month: special.label[lang],
    open: formatHour(special.opens),
    close: formatHour(special.closes),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData(lang)).replace(/</g, "\\u003c"),
        }}
      />
      <h1 className="sr-only">{h.h1}</h1>

      <Link href={`${products}?dept=produce`} className="tm-banner" prefetch={false}>
        <b>$1</b>
        <span>{h.bannerText} <em>{h.bannerLoud}</em></span>
        <i className="tm-btn">{h.bannerButton} <span aria-hidden="true">&raquo;</span></i>
      </Link>

      <div className="tm-cols">
        <div>
          <Box title={h.featured} tone="orange">
            <Featured slides={h.slides} pause={h.pause} play={h.play} />
          </Box>

          <Box
            id="products"
            title={h.pick}
            more={
              <Link href={products}>
                {fill(h.allProducts, { n: productCount.toLocaleString("en-CA") })}{" "}
                <span aria-hidden="true">&raquo;</span>
              </Link>
            }
          >
            <ul className="tm-thumbs">
              {departments.map((d) => (
                <li key={d.slug}>
                  <Link href={`${products}?dept=${d.slug}`} prefetch={false}>
                    <span className="tm-thumb">
                      <Image src={d.image} alt="" fill sizes="(max-width: 760px) 50vw, 150px" />
                      {d.burst && <span className="tm-burst">{d.burst}</span>}
                    </span>
                    <strong>{t.departments[d.slug]}</strong>{" "}
                    <small>{fill(h.items, { n: findProducts({ dept: d.slug }).length })}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </Box>

          <Box title={h.brands}>
            <ul className="tm-thumbs tm-brands">
              {brands.map((b) => (
                <li key={b.name}>
                  <Link href={`${products}?q=${encodeURIComponent(b.q)}`} prefetch={false}>
                    <span className="tm-thumb">
                      <Image src={b.image} alt="" fill sizes="(max-width: 760px) 50vw, 150px" />
                    </span>
                    <strong>{b.name}</strong>
                  </Link>
                </li>
              ))}
              <li>
                <Link href={products} prefetch={false}>
                  <span className="tm-thumb tm-thumb-all" aria-hidden="true">{h.all}</span>
                  <strong>{h.everything}</strong>
                </Link>
              </li>
            </ul>
          </Box>

          <Box id="faq" title={h.faq}>
            <dl className="tm-faq">
              {h.faqs.map((f) => (
                <div key={f.q}>
                  <dt>{f.q}</dt>
                  <dd>
                    {f.a}{" "}
                    {f.to === "products" && <Link href={products} prefetch={false}>{f.link}</Link>}
                    {f.to === "instagram" && <External t={t} href={store.instagram}>{f.link}</External>}
                  </dd>
                </div>
              ))}
            </dl>
          </Box>
        </div>

        <div>
          <Box id="contact" title={h.visit} tone="orange">
            <p className="tm-address">{store.address}</p>
            <External t={t} className="tm-btn tm-btn-big" href={store.directions}>{h.directions}</External>
            <Map button={h.showMap} title={h.mapTitle} />
            <p>
              {h.call}: <a href={store.phoneHref}>{store.phone}</a>
              <br />
              {h.email}: <a href={`mailto:${store.email}`}>{store.email}</a>
            </p>
          </Box>

          <Box title={h.hours}>
            <StoreHours
              days={h.days}
              noticeLabel={special ? fill(h.specialLabel, specialValues) : ""}
              noticeText={special ? fill(h.specialText, specialValues) : ""}
            />
          </Box>

          <Box title={h.top}>
            <ol className="tm-top">
              {categories.slice(0, 10).map((c, i) => (
                <li key={c.name}>
                  <b aria-hidden="true">{i + 1}</b>
                  <Link href={`${products}?cat=${encodeURIComponent(c.name)}`} prefetch={false}>
                    {prettyCategory(c.name, lang)}
                  </Link>
                  <small>{c.count}</small>
                </li>
              ))}
            </ol>
          </Box>

          <Box id="about" title={h.about}>
            <p><strong>{h.aboutLead}</strong> {h.aboutText}</p>
            <p>{h.aboutGoal}</p>
          </Box>

          <External t={t} className="tm-tile" href={store.instagram}>
            <strong>{h.newTitle}</strong>
            <span>{h.newText}</span>
            <i className="tm-btn">{h.follow}</i>
          </External>
        </div>
      </div>
    </>
  );
}
