import Image from "next/image";
import Link from "next/link";
import Box from "@/components/box";
import Featured from "@/components/featured";
import StoreHours from "@/components/storeHours";
import { brands, departments, store } from "@/data/store";
import { categories, findProducts, prettyCategory, productCount } from "@/data/catalog";

export default function Home() {
  return (
    <>
      <h1 className="sr-only">Tama Supermarket, Filipino and Asian groceries in Vancouver</h1>

      <Link href="/pages/products?dept=produce" className="tm-banner">
        <b>$1</b>
        <span>Veggies &amp; Fruit <em>EVERY DAY!</em></span>
        <i className="tm-btn">See Produce &raquo;</i>
      </Link>

      <div className="tm-cols">
        <div className="tm-col-main">
          <Box title="Featured" tone="orange">
            <Featured />
          </Box>

          <Box
            id="products"
            title="Pick a Department"
            more={<Link href="/pages/products">All {productCount.toLocaleString("en-CA")} products &raquo;</Link>}
          >
            <ul className="tm-thumbs">
              {departments.map((d) => (
                <li key={d.slug}>
                  <Link href={`/pages/products?dept=${d.slug}`}>
                    <span className="tm-thumb">
                      <Image src={d.image} alt="" fill sizes="(max-width: 760px) 50vw, 160px" />
                      {d.burst && <span className="tm-burst">{d.burst}</span>}
                    </span>
                    <strong>{d.title}</strong>
                    <small>{findProducts({ dept: d.slug }).length} items</small>
                  </Link>
                </li>
              ))}
            </ul>
          </Box>

          <Box title="Brands We Carry">
            <ul className="tm-thumbs tm-brands">
              {brands.map((b) => (
                <li key={b.name}>
                  <Link href={`/pages/products?q=${encodeURIComponent(b.q)}`}>
                    <span className="tm-thumb">
                      <Image src={b.image} alt="" fill sizes="160px" />
                    </span>
                    <strong>{b.name}</strong>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/pages/products">
                  <span className="tm-thumb tm-thumb-all">ALL</span>
                  <strong>Everything!</strong>
                </Link>
              </li>
            </ul>
          </Box>

          <Box id="faq" title="FAQ">
            <dl className="tm-faq">
              <dt>Do you carry Filipino products?</dt>
              <dd>
                Yes. We stock Filipino pantry items, snacks, sauces, noodles, frozen
                goods, and more. <Link href="/pages/products">Browse products</Link>
              </dd>
              <dt>Can I suggest a product?</dt>
              <dd>
                Yes. Send us a message and we&apos;ll do our best to bring it in.{" "}
                <a href={store.instagram} target="_blank" rel="noopener noreferrer">
                  Message us on Instagram
                </a>
              </dd>
              <dt>What payment methods do you accept?</dt>
              <dd>
                Cash, debit, and major credit cards. There is a 2.4% service fee on all
                major <strong>credit</strong> cards. Debit cards are exempt.
              </dd>
              <dt>Is parking available?</dt>
              <dd>
                Park behind the building, or on the street out front except between{" "}
                <strong>4 PM and 7 PM</strong>.
              </dd>
            </dl>
          </Box>
        </div>

        <aside className="tm-col-side">
          <Box id="contact" title="Visit Us" tone="orange">
            <p className="tm-address">{store.address}</p>
            <a className="tm-btn tm-btn-big" href={store.directions} target="_blank" rel="noopener noreferrer">
              Get Directions
            </a>
            <iframe
              src="https://www.google.com/maps?q=698+Kingsway+Vancouver+BC&output=embed"
              className="tm-map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map showing Tama Supermarket at 698 Kingsway, Vancouver, BC"
            />
            <p>
              Call: <a href={store.phoneHref}>{store.phone}</a>
              <br />
              Email: <a href={`mailto:${store.email}`}>{store.email}</a>
            </p>
          </Box>

          <Box title="Store Hours">
            <StoreHours />
          </Box>

          <Box title="Top 10 Biggest Aisles">
            <ol className="tm-top">
              {categories.slice(0, 10).map((c, i) => (
                <li key={c.name}>
                  <b>{i + 1}</b>
                  <Link href={`/pages/products?cat=${encodeURIComponent(c.name)}`}>
                    {prettyCategory(c.name)}
                  </Link>
                  <small>{c.count}</small>
                </li>
              ))}
            </ol>
          </Box>

          <Box id="about" title="About Tama">
            <p>
              <strong>A simple neighborhood grocery store.</strong> Named from our last
              names, Tabon and Martinez, Tama Supermarket is a local grocery store
              serving customers looking for Filipino and Asian goods, fresh produce,
              pantry staples, and everyday necessities since 2017.
            </p>
            <p>
              Our goal is to make grocery shopping easy and affordable for our community.
            </p>
          </Box>

          <a className="tm-tile" href={store.instagram} target="_blank" rel="noopener noreferrer">
            <strong>New arrivals?</strong>
            <span>See them first on Instagram</span>
            <i className="tm-btn">Follow Us</i>
          </a>
        </aside>
      </div>
    </>
  );
}
